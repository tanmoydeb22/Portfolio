import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { SITE_META } from '../../data/data';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Brief (~0.85s) magazine-cover intro curtain leading into Hero text-mask reveal.
 * Automatically skipped if prefers-reduced-motion is enabled.
 */
export default function IntroLoader({ reducedMotion, onComplete }) {
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0);
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      onComplete?.();
      return;
    }

    const start = performance.now();
    const duration = 760;
    let rafId = null;

    const step = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth exponential ease-out counter
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          aria-label="Loading portfolio"
          role="status"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.85, ease: EASE },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0A0A0C] px-6 py-8 md:px-12 md:py-10"
        >
          <div className="flex items-center justify-between border-b border-[#EDEAE3]/12 pb-4">
            <span className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#B8B4AA]">
              {SITE_META.brandWordmark} — FOLIO
            </span>
            <span className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#9E9A90]">
              GSTU · BANGLADESH
            </span>
          </div>

          <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
            <div className="overflow-hidden">
              <m.p
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.6, ease: EASE }}
                className="font-editorial italic text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] text-[#EDEAE3]"
              >
                Dark editorial,{' '}
                <span className="text-[#FFB347]">built to ship.</span>
              </m.p>
            </div>

            <span className="font-mono-label text-[clamp(2rem,5vw,4rem)] font-normal leading-none tracking-tight text-[#EDEAE3] tabular-nums">
              {String(progress).padStart(3, '0')}
            </span>
          </div>

          <div className="h-[1px] w-full bg-[#EDEAE3]/12">
            <div
              className="h-full bg-[#FFB347] transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
