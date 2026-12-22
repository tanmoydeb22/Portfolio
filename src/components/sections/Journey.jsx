import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JOURNEY_DATA } from '../../data/data';
import { useLanguage } from '../../context/LanguageContext';
import SplitText from '../ui/SplitText';

gsap.registerPlugin(ScrollTrigger);

/**
 * Horizontal scroll timeline pinned via GSAP ScrollTrigger on desktop (>=1024px)
 * with clean vertical editorial spine on mobile/tablet and reduced-motion.
 */
export default function Journey({ reducedMotion }) {
  const { lang, t } = useLanguage();
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (reducedMotion || !wrapperRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;

      // Exact horizontal travel distance + brief end-of-track dwell so 2026 rests fully visible before unpin
      const getScrollAmount = () => {
        const containerWidth = track.parentElement?.clientWidth ?? window.innerWidth;
        return Math.max(0, track.scrollWidth - containerWidth + 24);
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: () => `+=${Math.max(getScrollAmount() * 1.4, 960)}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const travelProgress = Math.min(self.progress / 0.85, 1);
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(travelProgress, 0.04)})`;
            }
            const idx = Math.min(
              JOURNEY_DATA.milestones.length - 1,
              Math.round(travelProgress * (JOURNEY_DATA.milestones.length - 1))
            );
            setActiveIdx(idx);
          },
        },
      });

      tl.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        duration: 0.85,
      }).to({}, { duration: 0.15 });

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      id="journey"
      ref={wrapperRef}
      aria-labelledby="journey-heading"
      className="relative z-10 overflow-hidden border-t border-[#EDEAE3]/14 bg-[#0A0A0C]"
    >
      <div
        className={`section-px flex flex-col justify-between py-[var(--section-py)] ${
          reducedMotion ? '' : 'lg:min-h-[100svh] lg:pb-12 lg:pt-24'
        }`}
      >
        {/* Top header rail */}
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#EDEAE3]/14 pb-4">
            <div className="flex items-center gap-3">
              <span className="font-mono-label text-xs tracking-[0.18em] text-[#FFB347]">
                {JOURNEY_DATA.sectionIndex}
              </span>
              <span className="h-[1px] w-8 bg-[#EDEAE3]/26" aria-hidden="true" />
              <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#B8B4AA]">
                {t(JOURNEY_DATA.sectionLabel)}
              </p>
            </div>
            {!reducedMotion && (
              <span className="hidden font-mono-label text-xs uppercase tracking-[0.14em] text-[#9E9A90] lg:inline">
                {t(JOURNEY_DATA.hint)} →
              </span>
            )}
          </div>

          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <SplitText
              id="journey-heading"
              as="h2"
              text={t(JOURNEY_DATA.heading)}
              className={
                lang === 'bn'
                  ? 'font-bangla text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.15] text-[#EDEAE3]'
                  : 'font-editorial text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.04] tracking-[-0.015em] text-[#EDEAE3]'
              }
            />

            {/* Year index markers + milestone counter (desktop horizontal mode) */}
            {!reducedMotion && (
              <div className="hidden items-center gap-5 font-mono-label text-xs lg:flex">
                <span className="border border-[#EDEAE3]/18 px-2.5 py-1 text-xs tracking-[0.16em] text-[#FFB347] tabular-nums">
                  0{activeIdx + 1} / 0{JOURNEY_DATA.milestones.length}
                </span>
                <div className="flex items-center gap-4">
                  {JOURNEY_DATA.milestones.map((m, i) => (
                    <span
                      key={m.id || m.year}
                      className={`transition-colors duration-200 ${
                        i === activeIdx ? 'text-[#FFB347]' : 'text-[#9E9A90]'
                      }`}
                    >
                      {m.year}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Horizontal track on desktop (pinned ScrollTrigger) / clean vertical spine on < lg or reduced-motion */}
        <div className="mx-auto mt-10 w-full max-w-[1440px] overflow-visible lg:my-auto lg:mt-8">
          <div
            ref={trackRef}
            className={`relative flex flex-col gap-5 border-l border-[#EDEAE3]/16 pl-5 sm:gap-6 sm:pl-6 ${
              reducedMotion
                ? ''
                : 'lg:w-max lg:flex-row lg:gap-8 lg:border-l-0 lg:pl-0 lg:pr-8 lg:pt-8'
            }`}
          >
            {/* Continuous horizontal architectural timeline rail across cards on desktop */}
            {!reducedMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-2 hidden h-[1px] bg-[#EDEAE3]/16 lg:block"
              />
            )}

            {JOURNEY_DATA.milestones.map((item, idx) => (
              <article
                key={item.id || item.year}
                data-milestone-year={item.year}
                className={`relative flex flex-col justify-between border bg-[#111115] p-5 transition-colors duration-300 sm:p-7 ${
                  reducedMotion
                    ? 'border-[#EDEAE3]/14'
                    : `lg:min-h-[340px] lg:w-[420px] lg:shrink-0 ${
                        idx === activeIdx
                          ? 'border-[#FFB347]/45'
                          : 'border-[#EDEAE3]/14'
                      }`
                }`}
              >
                {/* Desktop timeline node marker */}
                {!reducedMotion && (
                  <span
                    aria-hidden="true"
                    className={`absolute -top-[30px] left-7 hidden h-3 w-3 rounded-full border-2 border-[#0A0A0C] transition-colors duration-300 lg:block ${
                      idx <= activeIdx ? 'bg-[#FFB347]' : 'bg-[#EDEAE3]/35'
                    }`}
                  />
                )}
                {/* Vertical spine dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-7 h-2.5 w-2.5 rounded-full border border-[#0A0A0C] bg-[#FFB347] sm:-left-[29px] sm:top-8 ${
                    reducedMotion ? '' : 'lg:hidden'
                  }`}
                />

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EDEAE3]/12 pb-4">
                    <span className="font-editorial italic text-5xl leading-none text-[#FFB347] sm:text-6xl">
                      {item.year}
                    </span>
                    <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#9E9A90]">
                      0{idx + 1} · {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[#EDEAE3] sm:text-2xl">
                    {t(item.title)}
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-[#B8B4AA]">
                    {t(item.description)}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-[#EDEAE3]/12 pt-4">
                  {item.stack.map((chip) => (
                    <span
                      key={chip}
                      className="font-mono-label text-xs uppercase tracking-[0.1em] text-[#EDEAE3]/90"
                    >
                      · {chip}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Desktop horizontal progress rail */}
        {!reducedMotion && (
          <div className="mx-auto mt-8 hidden w-full max-w-[1440px] lg:block" aria-hidden="true">
            <div className="h-[2px] w-full bg-[#EDEAE3]/14">
              <div
                ref={progressBarRef}
                className="h-full origin-left bg-[#FFB347]"
                style={{ transform: 'scaleX(0.04)' }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
