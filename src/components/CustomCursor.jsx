import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isHover, setIsHover] = useState(false);
  const cursorRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!media.matches) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let rafId;

    const handleMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (cursorRef.current) {
        cursorRef.current.style.left = `${mx}px`;
        cursorRef.current.style.top = `${my}px`;
      }
      const interactiveEl = e.target.closest(
        'a, button, input, textarea, [data-interactive="true"], [data-block-cursor="grab"], [data-block-cursor="grabbing"]'
      );
      setIsHover(Boolean(interactiveEl));
    };

    const handleOver = (e) => {
      if (
        e.target.closest('a, button, input, textarea, [data-interactive="true"]') ||
        e.target.closest('[data-block-cursor="grab"], [data-block-cursor="grabbing"]')
      ) {
        setIsHover(true);
      }
    };

    const handleOut = (e) => {
      if (
        e.target.closest('a, button, input, textarea, [data-interactive="true"]') ||
        e.target.closest('[data-block-cursor="grab"], [data-block-cursor="grabbing"]')
      ) {
        setIsHover(false);
      }
    };

    const tick = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.left = `${rx}px`;
        ringRef.current.style.top = `${ry}px`;
      }
      rafId = requestAnimationFrame(tick);
    };

    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseover', handleOver);
    document.addEventListener('mouseout', handleOut);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div id="cursor" ref={cursorRef} className={isHover ? 'is-hover' : ''} />
      <div id="cursor-ring" ref={ringRef} className={isHover ? 'is-hover' : ''} />
    </>
  );
}
