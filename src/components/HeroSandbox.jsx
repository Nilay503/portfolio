import { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import { ChevronDown, RotateCcw, Sparkles } from 'lucide-react';

const BLOCK_STYLES = [
  { color: '#00f2ff', fill: 'rgba(0, 242, 255, 0.08)' },
  { color: '#ff00e5', fill: 'rgba(255, 0, 229, 0.08)' },
  { color: '#39ff14', fill: 'rgba(57, 255, 20, 0.08)' },
  { color: '#a855f7', fill: 'rgba(168, 85, 247, 0.08)' },
  { color: '#00f2ff', fill: 'rgba(0, 242, 255, 0.08)' },
];

function getBlockLayout(w, h) {
  const isMobile = w < 768;
  const blockW = isMobile ? 114 : 170;
  const blockH = isMobile ? 54 : 80;
  const minGap = isMobile ? 18 : 32;
  const maxCols = Math.max(1, Math.floor((w - 56) / (blockW + minGap)));
  const cols = Math.min(BLOCK_STYLES.length, isMobile ? Math.min(3, maxCols) : maxCols);
  const spacing = blockW + minGap;

  const positions = BLOCK_STYLES.map((_, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    const itemsInRow = Math.min(cols, BLOCK_STYLES.length - row * cols);
    const totalRowWidth = spacing * (itemsInRow - 1);
    return {
      x: w / 2 - totalRowWidth / 2 + col * spacing,
      y: Math.max(isMobile ? 225 : 250, h * 0.44) + row * (blockH + 20),
    };
  });

  return { blockW, blockH, positions };
}

export default function HeroSandbox({ onNavigate }) {
  const sectionRef = useRef(null);
  const canvasHostRef = useRef(null);
  const blocksRef = useRef([]);
  const containerSizeRef = useRef({ w: 0, h: 0 });
  const [cursorMode, setCursorMode] = useState('default'); // default | grab | grabbing

  useEffect(() => {
    const section = sectionRef.current;
    const canvasHost = canvasHostRef.current;
    if (!section || !canvasHost) return;

    const {
      Engine,
      Render,
      Runner,
      Bodies,
      Composite,
      Mouse,
      MouseConstraint,
      Events,
      Body,
      Query,
    } = Matter;

    const W = section.clientWidth || window.innerWidth;
    const H = section.clientHeight || window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    containerSizeRef.current = { w: W, h: H };

    const engine = Engine.create({ gravity: { y: 1.15 } });

    const render = Render.create({
      element: canvasHost,
      engine,
      options: {
        width: W,
        height: H,
        wireframes: false,
        background: 'transparent',
        pixelRatio,
      },
    });

    const getFloorY = (h, w) => h - (w < 768 ? 108 : 88);

    const walls = [
      Bodies.rectangle(W / 2, getFloorY(H, W) + 25, 10000, 50, {
        isStatic: true,
        render: { visible: false },
      }),
      Bodies.rectangle(-25, H / 2, 50, 10000, { isStatic: true, render: { visible: false } }),
      Bodies.rectangle(W + 25, H / 2, 50, 10000, { isStatic: true, render: { visible: false } }),
      Bodies.rectangle(W / 2, -250, 10000, 50, { isStatic: true, render: { visible: false } }),
    ];
    Composite.add(engine.world, walls);

    const { blockW, blockH, positions } = getBlockLayout(W, H);

    const blocks = BLOCK_STYLES.map((style, index) => {
      const { x: startX, y: startY } = positions[index];

      const body = Bodies.rectangle(startX, startY, blockW, blockH, {
        restitution: 0.62,
        friction: 0.18,
        frictionAir: 0.012,
        density: 0.002,
        chamfer: { radius: 8 },
        render: {
          fillStyle: style.fill,
          strokeStyle: style.color,
          lineWidth: 2,
        },
      });
      body.neonColor = style.color;
      return body;
    });

    blocksRef.current = blocks;
    Composite.add(engine.world, blocks);

    const mouse = Mouse.create(render.canvas);
    // Matter.js uses parseInt(data-pixel-ratio), which truncates fractional Windows scaling (1.25, 1.5).
    // Setting mouse.pixelRatio to the exact float keeps cursor picking 100% aligned.
    mouse.pixelRatio = pixelRatio;

    // Allow smooth page scrolling on both desktop wheel and mobile touch over empty canvas space
    if (mouse.mousewheel) {
      mouse.element.removeEventListener('wheel', mouse.mousewheel);
      mouse.element.removeEventListener('mousewheel', mouse.mousewheel);
      mouse.element.removeEventListener('DOMMouseScroll', mouse.mousewheel);
    }
    mouse.element.removeEventListener('touchmove', mouse.mousemove);
    mouse.element.removeEventListener('touchstart', mouse.mousedown);
    mouse.element.removeEventListener('touchend', mouse.mouseup);

    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.45,
        angularStiffness: 0.25,
        render: { visible: false },
      },
    });
    Composite.add(engine.world, mouseConstraint);
    render.mouse = mouse;

    // Smart mobile touch handling: only capture touch when touching a block; otherwise allow page scroll
    let touchDragging = false;
    const getTouchPoint = (touchEvent) => {
      const touch = touchEvent.changedTouches?.[0] || touchEvent.touches?.[0];
      if (!touch) return null;
      const rect = render.canvas.getBoundingClientRect();
      return {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      };
    };

    const handleCanvasTouchStart = (e) => {
      const pt = getTouchPoint(e);
      if (!pt) return;
      const hitBlock = Query.point(blocks, pt).length > 0;
      if (hitBlock) {
        touchDragging = true;
        mouse.mousedown(e);
      }
    };

    const handleCanvasTouchMove = (e) => {
      if (!touchDragging) return;
      mouse.mousemove(e);
    };

    const handleCanvasTouchEnd = (e) => {
      if (!touchDragging) return;
      touchDragging = false;
      mouse.mouseup(e);
    };

    render.canvas.addEventListener('touchstart', handleCanvasTouchStart, { passive: false });
    render.canvas.addEventListener('touchmove', handleCanvasTouchMove, { passive: false });
    render.canvas.addEventListener('touchend', handleCanvasTouchEnd, { passive: false });
    render.canvas.addEventListener('touchcancel', handleCanvasTouchEnd, { passive: false });

    // Track mousemove/mouseup on window when cursor moves outside canvas so fast tosses never get stuck
    const handleWindowMouseMove = (e) => {
      if (e.target !== render.canvas) {
        mouse.mousemove(e);
      }
      if (mouseConstraint.body) {
        setCursorMode('grabbing');
        return;
      }
      const hovered = Query.point(blocks, mouse.position).length > 0;
      setCursorMode(hovered ? 'grab' : 'default');
    };

    const handleWindowMouseUp = (e) => {
      if (e.target !== render.canvas) {
        mouse.mouseup(e);
      }
      const hovered = Query.point(blocks, mouse.position).length > 0;
      setCursorMode(hovered ? 'grab' : 'default');
    };

    window.addEventListener('mousemove', handleWindowMouseMove, { passive: true });
    window.addEventListener('mouseup', handleWindowMouseUp, { passive: true });

    Events.on(mouseConstraint, 'startdrag', () => {
      setCursorMode('grabbing');
    });

    Events.on(mouseConstraint, 'enddrag', () => {
      const hovered = Query.point(blocks, mouse.position).length > 0;
      setCursorMode(hovered ? 'grab' : 'default');
    });

    // Subtle neon outer glow & inner corner accent rendered directly on canvas (no names/labels)
    Events.on(render, 'afterRender', () => {
      const ctx = render.context;
      ctx.save();
      // Render.world already applies pixelRatio transform; setTransform ensures 1:1 world coords
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      blocks.forEach((b) => {
        const isHeld = mouseConstraint.body === b;
        ctx.save();
        ctx.translate(b.position.x, b.position.y);
        ctx.rotate(b.angle);

        ctx.shadowColor = b.neonColor;
        ctx.shadowBlur = isHeld ? 24 : 12;
        ctx.strokeStyle = b.neonColor;
        ctx.lineWidth = isHeld ? 2.5 : 1.5;

        const w = blockW - 14;
        const h = blockH - 14;
        ctx.globalAlpha = isHeld ? 0.65 : 0.28;
        ctx.strokeRect(-w / 2, -h / 2, w, h);

        ctx.restore();
      });

      ctx.restore();
    });

    Render.run(render);
    const runner = Runner.create();
    Runner.run(runner, engine);

    const syncSize = () => {
      if (!sectionRef.current) return;
      const nextW = sectionRef.current.clientWidth || window.innerWidth;
      const nextH = sectionRef.current.clientHeight || window.innerHeight;
      containerSizeRef.current = { w: nextW, h: nextH };

      render.options.width = nextW;
      render.options.height = nextH;
      Render.setSize(render, nextW, nextH);
      mouse.pixelRatio = render.options.pixelRatio;

      const floorY = getFloorY(nextH, nextW);
      Body.setPosition(walls[0], { x: nextW / 2, y: floorY + 25 });
      Body.setPosition(walls[1], { x: -25, y: nextH / 2 });
      Body.setPosition(walls[2], { x: nextW + 25, y: nextH / 2 });

      // Keep blocks inside bounds when mobile viewport height/width changes
      blocks.forEach((b) => {
        const clampedX = Math.min(Math.max(b.position.x, blockW / 2 + 8), nextW - blockW / 2 - 8);
        const clampedY = Math.min(b.position.y, floorY - blockH / 2 - 4);
        if (clampedX !== b.position.x || clampedY !== b.position.y) {
          Body.setPosition(b, { x: clampedX, y: clampedY });
        }
      });
    };

    const resizeObserver = new ResizeObserver(syncSize);
    resizeObserver.observe(section);

    return () => {
      render.canvas.removeEventListener('touchstart', handleCanvasTouchStart);
      render.canvas.removeEventListener('touchmove', handleCanvasTouchMove);
      render.canvas.removeEventListener('touchend', handleCanvasTouchEnd);
      render.canvas.removeEventListener('touchcancel', handleCanvasTouchEnd);
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('mouseup', handleWindowMouseUp);
      resizeObserver.disconnect();
      Render.stop(render);
      Runner.stop(runner);
      Composite.clear(engine.world, false);
      Engine.clear(engine);
      if (render.canvas && render.canvas.parentNode) {
        render.canvas.parentNode.removeChild(render.canvas);
      }
    };
  }, []);

  const handleResetBlocks = () => {
    const { w, h } = containerSizeRef.current;
    const { positions } = getBlockLayout(w, h);

    blocksRef.current.forEach((b, index) => {
      Matter.Body.setPosition(b, positions[index]);
      Matter.Body.setVelocity(b, { x: (Math.random() - 0.5) * 4, y: -2 });
      Matter.Body.setAngle(b, (Math.random() - 0.5) * 0.25);
      Matter.Body.setAngularVelocity(b, 0);
    });
  };

  const handleTossBlocks = () => {
    blocksRef.current.forEach((b) => {
      Matter.Sleeping.set(b, false);
      Matter.Body.setVelocity(b, {
        x: (Math.random() - 0.5) * 10,
        y: -(14 + Math.random() * 6),
      });
      Matter.Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.14);
    });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden pt-20 pb-7 sm:pt-24 sm:pb-8"
    >
      {/* Matter.js Canvas Layer */}
      <div
        ref={canvasHostRef}
        data-block-cursor={cursorMode}
        className={`absolute inset-0 z-[1] select-none [&_canvas]:block ${
          cursorMode === 'grabbing'
            ? 'cursor-grabbing'
            : cursorMode === 'grab'
              ? 'cursor-grab'
              : ''
        }`}
      />

      {/* Hero Header */}
      <header className="pointer-events-none relative z-[5] mx-auto mt-6 w-[92%] max-w-4xl text-center sm:mt-12">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#39ff14]/20 bg-[#39ff14]/[0.06] px-3.5 py-1 text-[0.6rem] tracking-[3px]">
          <span className="status-dot" />
          <span className="text-[#39ff14]">SYSTEM ONLINE</span>
        </div>

        <h1 className="text-4xl font-extrabold leading-[1.06] tracking-[-2px] text-slate-200 sm:text-6xl md:text-7xl md:tracking-[-3px]">
          BRINGING <span className="text-[#ff00e5]">IDEAS</span> TO{' '}
          <span className="glitch" data-text="LIFE">
            LIFE
          </span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl font-sans text-xs uppercase tracking-[2.5px] text-slate-400 sm:text-sm sm:tracking-[3px]">
          Turning Complex Problems Into Elegant Solutions &nbsp;|&nbsp;{' '}
          <span className="text-[#ff00e5]">Always Learning</span> &amp;{' '}
          <span className="text-[#00f2ff]">Always Building</span>
        </p>

        <p className="mt-4 text-[0.68rem] tracking-[2px] text-slate-500">
          <span className="text-[#39ff14]/75">// </span>
          Grab &amp; toss the neon blocks below
        </p>
      </header>

      {/* Bottom Sandbox Controls + Scroll Prompt */}
      <div className="relative z-10 mt-auto flex flex-col items-center gap-4 px-4">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={handleTossBlocks}
            className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#00f2ff]/25 bg-[#050508]/80 px-3.5 py-1.5 text-[0.65rem] uppercase tracking-[2px] text-[#00f2ff] backdrop-blur transition-all hover:border-[#00f2ff] hover:bg-[#00f2ff]/10"
          >
            <Sparkles className="h-3 w-3" />
            Toss Blocks
          </button>
          <button
            type="button"
            onClick={handleResetBlocks}
            className="inline-flex items-center gap-1.5 rounded-[3px] border border-white/15 bg-[#050508]/80 px-3.5 py-1.5 text-[0.65rem] uppercase tracking-[2px] text-slate-400 backdrop-blur transition-all hover:border-[#ff00e5]/50 hover:text-[#ff00e5]"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="group inline-flex flex-col items-center gap-1 text-[0.62rem] uppercase tracking-[3px] text-slate-400 transition-colors hover:text-[#00f2ff]"
        >
          <span>Scroll to Explore</span>
          <ChevronDown className="h-4 w-4 animate-bounce text-[#00f2ff]" />
        </button>
      </div>
    </section>
  );
}
