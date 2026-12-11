import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'pointer' | 'media' | 'native'>('default');
  const [cursorText, setCursorText] = useState<string>('');

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || prefersReduced) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-enabled');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let dotX = mouseX;
    let dotY = mouseY;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, iframe')) {
        setCursorMode('native');
        setCursorText('');
        return;
      }

      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        const label = cursorEl.getAttribute('data-cursor') || '';
        setCursorMode('media');
        setCursorText(label);
      } else if (target?.closest('a, button, [role="button"]')) {
        setCursorMode('pointer');
        setCursorText('');
      } else {
        setCursorMode('default');
        setCursorText('');
      }
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);

    const loop = () => {
      dotX += (mouseX - dotX) * 0.72;
      dotY += (mouseY - dotY) * 0.72;
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        const scale = isPressed ? 0.86 : 1;
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    rafId = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove('custom-cursor-enabled');
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      cancelAnimationFrame(rafId);
    };
  }, [isPressed]);

  if (!enabled) return null;

  const hidden = !isVisible || cursorMode === 'native';

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[95] hidden md:block transition-opacity duration-150 ${
        hidden ? 'opacity-0' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      {/* Crisp inner dot — no transform transition so it tracks at 60/120fps */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 rounded-full bg-[#211812] ring-1 ring-[#FFFAF2]/80 transition-[width,height,opacity] duration-150 ${
          cursorMode === 'media' ? 'h-0 w-0 opacity-0' : 'h-2 w-2 opacity-100'
        }`}
      />

      {/* Smooth outer ring — transition ONLY size/colors, never transform */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ease-out ${
          cursorMode === 'media'
            ? 'h-16 w-16 border-[#C89B66] bg-[#211812]/88 shadow-lg backdrop-blur-sm'
            : cursorMode === 'pointer'
              ? 'h-11 w-11 border-[#70452D] bg-[#C89B66]/18'
              : 'h-7 w-7 border-[#211812]/45 bg-[#FFFAF2]/15'
        }`}
      >
        {cursorMode === 'media' && cursorText && (
          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#FFFAF2]">
            {cursorText}
          </span>
        )}
      </div>
    </div>
  );
};
