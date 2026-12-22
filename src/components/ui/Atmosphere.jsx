import { useEffect, useRef } from 'react';

/**
 * Layered editorial stage atmosphere:
 * 1. Faint warm tungsten light pool gently tracking cursor on fine-pointer desktops
 * 2. Slow ambient light shift responding to active section
 * 3. Architectural 1px hairline grid lines
 * 4. Fine analog film grain overlay
 */
export default function Atmosphere({ activeSection, reducedMotion, isFinePointer }) {
  const lightRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || !isFinePointer) return;
    let rafId = null;
    const target = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.35 };
    const current = { ...target };

    const handleMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      if (lightRef.current) {
        lightRef.current.style.transform = `translate3d(${current.x - 320}px, ${current.y - 320}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, isFinePointer]);

  // Subtle ambient warm pool coordinates shifting calmly per section
  const ambientPos = {
    hero: 'left-[50%] top-[18%] opacity-[0.14]',
    about: 'left-[22%] top-[32%] opacity-[0.10]',
    skills: 'left-[78%] top-[28%] opacity-[0.09]',
    projects: 'left-[50%] top-[44%] opacity-[0.08]',
    journey: 'left-[68%] top-[38%] opacity-[0.10]',
    resume: 'left-[30%] top-[50%] opacity-[0.11]',
    contact: 'left-[50%] top-[62%] opacity-[0.14]',
  }[activeSection] ?? 'left-[50%] top-[20%] opacity-[0.11]';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Section-linked warm tungsten studio ambient pool */}
      <div
        className={`absolute h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-[1400ms] ease-out ${ambientPos}`}
        style={{
          background:
            'radial-gradient(circle, rgba(255, 179, 71, 0.34) 0%, rgba(255, 179, 71, 0.08) 42%, transparent 72%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Cursor-following warm key-light glow (desktop only) */}
      {isFinePointer && !reducedMotion && (
        <div
          ref={lightRef}
          className="absolute left-0 top-0 h-[640px] w-[640px] rounded-full will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 179, 71, 0.085) 0%, rgba(237, 234, 227, 0.025) 38%, transparent 70%)',
          }}
        />
      )}

      {/* Subtle analog grain */}
      <div className="grain-overlay absolute inset-0" />
    </div>
  );
}
