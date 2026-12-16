import { useEffect, useRef } from 'react';

const GLYPHS = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ<>/{}[]#$%*+=-';
const STREAM_COLORS = [
  '0, 242, 255',   // cyan
  '57, 255, 20',   // green
  '255, 0, 229',   // pink
  '168, 85, 247',  // purple
];

export default function CyberBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: width * 0.5, y: height * 0.35, active: false };
    let scrollY = window.scrollY;
    let targetScrollY = window.scrollY;
    let scrollBoost = 0;
    const pulses = [];

    const isSmallScreen = () => width < 640;
    let fontSize = isSmallScreen() ? 12 : 14;
    let colGap = isSmallScreen() ? 22 : 28;
    let streams = [];

    const buildStreams = () => {
      fontSize = isSmallScreen() ? 12 : 14;
      colGap = isSmallScreen() ? 22 : 28;
      const colCount = Math.ceil(width / colGap);
      streams = Array.from({ length: colCount }, (_, idx) => {
        const active = Math.random() < (isSmallScreen() ? 0.5 : 0.6);
        return {
          x: idx * colGap + 6,
          y: Math.random() * height,
          speed: 0.85 + Math.random() * 1.7,
          length: (isSmallScreen() ? 7 : 9) + Math.floor(Math.random() * 13),
          color: STREAM_COLORS[idx % STREAM_COLORS.length],
          active,
          seedOffset: Math.floor(Math.random() * GLYPHS.length),
          tick: 0,
        };
      });
    };

    const resize = () => {
      const prevWidth = width;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Only rebuild streams when width changes so mobile URL-bar scroll doesn't reset streams
      if (streams.length === 0 || Math.abs(width - prevWidth) > 20) {
        buildStreams();
      }
    };

    resize();

    const emitPulse = (x, y) => {
      if (reducedMotion) return;
      pulses.push({
        x,
        y,
        radius: 8,
        maxRadius: isSmallScreen() ? 190 : 280,
        alpha: 0.5,
        color: STREAM_COLORS[Math.floor(Math.random() * STREAM_COLORS.length)],
      });
    };

    const handleMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    const handleMouseDown = (e) => {
      emitPulse(e.clientX, e.clientY);
    };

    const handleTouchStart = (e) => {
      if (e.touches && e.touches[0]) {
        pointer.x = e.touches[0].clientX;
        pointer.y = e.touches[0].clientY;
        pointer.active = true;
        emitPulse(pointer.x, pointer.y);
      }
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        pointer.x = e.touches[0].clientX;
        pointer.y = e.touches[0].clientY;
        pointer.active = true;
      }
    };

    const handleTouchEnd = () => {
      pointer.active = false;
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    let rafId = null;
    let lastBurst = 0;

    const drawFrame = (time) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(drawFrame);
        return;
      }

      const prevScroll = scrollY;
      scrollY += (targetScrollY - scrollY) * 0.12;
      const scrollDelta = Math.abs(scrollY - prevScroll);
      scrollBoost = Math.min(4.5, scrollBoost * 0.9 + scrollDelta * 0.14);

      // Periodic subtle ambient cyber pulse so background stays dynamic even when idle
      if (!reducedMotion && time - lastBurst > 3600) {
        lastBurst = time;
        pulses.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 6,
          maxRadius: isSmallScreen() ? 150 : 220,
          alpha: 0.28,
          color: STREAM_COLORS[Math.floor(Math.random() * STREAM_COLORS.length)],
        });
      }

      ctx.clearRect(0, 0, width, height);

      // Soft pointer illumination aura (works for both mouse & touch)
      if (pointer.active) {
        const spot = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          isSmallScreen() ? 170 : 240
        );
        spot.addColorStop(0, 'rgba(0, 242, 255, 0.1)');
        spot.addColorStop(0.55, 'rgba(168, 85, 247, 0.04)');
        spot.addColorStop(1, 'rgba(3, 5, 10, 0)');
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, width, height);
      }

      // Draw expanding sonar shockwaves & collect active wave bands for glyph flare
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        p.radius += 4.6;
        p.alpha *= 0.945;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${p.color}, ${p.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        if (p.radius >= p.maxRadius || p.alpha <= 0.02) {
          pulses.splice(i, 1);
        }
      }

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      ctx.textBaseline = 'top';

      for (let i = 0; i < streams.length; i += 1) {
        const st = streams[i];
        if (!st.active) continue;

        if (!reducedMotion) {
          st.y += st.speed + scrollBoost * 0.65;
          st.tick += 1 + Math.floor(scrollBoost * 0.5);
          if (st.y - st.length * (fontSize + 4) > height) {
            st.y = -20;
            st.speed = 0.85 + Math.random() * 1.7;
            st.seedOffset = Math.floor(Math.random() * GLYPHS.length);
          }
        }

        for (let k = 0; k < st.length; k += 1) {
          const gy = st.y - k * (fontSize + 4);
          if (gy < -fontSize || gy > height + fontSize) continue;

          const charIndex = (st.seedOffset + k + Math.floor(st.tick / 12)) % GLYPHS.length;
          const ch = GLYPHS[charIndex];

          const fade = 1 - k / st.length;
          let alpha = k === 0 ? 0.38 : fade * 0.15;
          let isWaveLit = false;

          if (pointer.active) {
            const dist = Math.hypot(st.x - pointer.x, gy - pointer.y);
            const auraR = isSmallScreen() ? 120 : 155;
            if (dist < auraR) {
              alpha = Math.min(0.68, alpha + (1 - dist / auraR) * 0.3);
            }
          }

          for (let pIdx = 0; pIdx < pulses.length; pIdx += 1) {
            const p = pulses[pIdx];
            const dist = Math.hypot(st.x - p.x, gy - p.y);
            if (Math.abs(dist - p.radius) < 28) {
              alpha = Math.min(0.75, alpha + p.alpha * 0.85);
              isWaveLit = true;
            }
          }

          ctx.fillStyle =
            k === 0 || isWaveLit
              ? `rgba(226, 232, 240, ${Math.min(0.85, alpha * 1.15).toFixed(3)})`
              : `rgba(${st.color}, ${alpha.toFixed(3)})`;
          ctx.fillText(ch, st.x, gy);
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('orientationchange', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Deep Cyber Obsidian Atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(0, 242, 255, 0.085) 0%, transparent 55%), radial-gradient(ellipse 70% 50% at 85% 85%, rgba(255, 0, 229, 0.065) 0%, transparent 60%), radial-gradient(ellipse 65% 50% at 15% 75%, rgba(57, 255, 20, 0.05) 0%, transparent 60%), linear-gradient(180deg, #03050a 0%, #070b17 50%, #030408 100%)',
        }}
      />

      {/* Dynamic Neon Cyber Matrix Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />

      {/* Soft Edge Vignette */}
      <div className="cyber-vignette" />
    </div>
  );
}
