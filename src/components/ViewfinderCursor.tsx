import { useEffect, useRef, useState } from 'react';

export function ViewfinderCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const wideViewport = window.innerWidth >= 1024;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || !wideViewport || reduced) {
      return;
    }

    setEnabled(true);
    document.body.classList.add('has-viewfinder-cursor');

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        setLabel(cursorTarget.dataset.cursor || 'VIEW');
      } else if (target?.closest('a, button')) {
        setLabel('CLICK');
      } else {
        setLabel(null);
      }

      // Magnetic pull on [data-magnetic="true"] controls
      const magnetic = target?.closest('[data-magnetic="true"]') as HTMLElement | null;
      if (magnetic) {
        const rect = magnetic.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
        magnetic.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const magnetic = target?.closest('[data-magnetic="true"]') as HTMLElement | null;
      if (magnetic) {
        magnetic.style.transform = '';
      }
    };

    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseout', onOut, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-viewfinder-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseout', onOut);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const expanded = Boolean(label);

  return (
    <>
      {/* Outer Viewfinder Brackets */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[110] -mt-7 -ml-7 flex h-14 w-14 items-center justify-center transition-[width,height,margin] duration-200"
        style={{
          width: expanded ? 72 : 44,
          height: expanded ? 72 : 44,
          marginLeft: expanded ? -36 : -22,
          marginTop: expanded ? -36 : -22,
        }}
      >
        <div
          className={`relative flex h-full w-full items-center justify-center rounded-full border transition-all duration-200 ${
            expanded
              ? 'border-[#BD2734] bg-[#BD2734]/90 text-white shadow-lg'
              : 'border-[#BD2734]/70 bg-transparent'
          } ${isPressed ? 'scale-90' : 'scale-100'}`}
        >
          {expanded && (
            <span className="text-[10px] font-semibold tracking-[0.16em] text-white uppercase">
              {label}
            </span>
          )}
        </div>
      </div>

      {/* Center Reticle Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[111] -mt-1 -ml-1 h-2 w-2 rounded-full bg-[#BD2734] transition-opacity duration-150 ${
          expanded ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </>
  );
}
