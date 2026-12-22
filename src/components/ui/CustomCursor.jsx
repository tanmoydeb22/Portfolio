import { useEffect, useRef, useState } from 'react';

/**
 * Editorial inertial cursor (active strictly on desktop fine pointers).
 * Reads `data-cursor="View" | "Copy" | "Open" | "Drag"` on hovered targets
 * to expand into an amber-rimmed label badge.
 */
export default function CustomCursor({ enabled }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [label, setLabel] = useState('');
  const [isPointer, setIsPointer] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    document.body.classList.add('has-custom-cursor');

    const target = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let rafId = null;

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      const el = e.target instanceof Element ? e.target : null;
      const cursorTarget = el?.closest('[data-cursor]');
      if (cursorTarget) {
        setLabel(cursorTarget.getAttribute('data-cursor') || '');
        setIsPointer(true);
      } else {
        setLabel('');
        const interactive = el?.closest('a, button, input, textarea, [role="button"]');
        setIsPointer(Boolean(interactive));
      }
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      ring.x += (target.x - ring.x) * 0.16;
      ring.y += (target.y - ring.y) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const hasLabel = Boolean(label);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[90] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Crisp center point */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 -ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-[#FFB347] transition-opacity duration-200 will-change-transform ${
          hasLabel ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Inertial outer ring / View badge */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`flex items-center justify-center rounded-full transition-[width,height,background-color,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            hasLabel
              ? 'h-[76px] w-[76px] border border-[#FFB347] bg-[#FFB347] text-[#0A0A0C] shadow-[0_0_32px_rgba(255,179,71,0.28)]'
              : isPointer
              ? 'h-[44px] w-[44px] border border-[#FFB347]/80 bg-[#FFB347]/10'
              : 'h-[32px] w-[32px] border border-[#EDEAE3]/35 bg-transparent'
          }`}
        >
          {hasLabel && (
            <span className="font-mono-label text-xs font-medium uppercase tracking-[0.14em]">
              {label}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
