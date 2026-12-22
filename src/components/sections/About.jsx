import { useEffect, useRef, useState } from 'react';
import { m, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Camera } from 'lucide-react';
import { ABOUT_DATA, SITE_META } from '../../data/data';
import { useLanguage } from '../../context/LanguageContext';
import SplitText from '../ui/SplitText';

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.16, 1, 0.3, 1];

/**
 * Clean architectural portrait placeholder until Tanmoy drops in his real photo
 * at public/images/portrait.jpg and sets SITE_META.portraitPath in src/data/data.js.
 */
function PortraitPlaceholder() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#111115] p-6 sm:p-8">
      {/* Subtle architectural crosshair & corner registration marks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-dashed border-[#EDEAE3]/16"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-4 h-3 w-3 border-l-2 border-t-2 border-[#FFB347]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r-2 border-t-2 border-[#FFB347]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b-2 border-l-2 border-[#FFB347]"
      />

      {/* Top technical spec header */}
      <div className="relative z-10 flex items-center justify-between font-mono-label text-xs uppercase tracking-[0.14em] text-[#9E9A90]">
        <span>PORTRAIT SLOT</span>
        <span className="text-[#FFB347]">3 : 4</span>
      </div>

      {/* Center minimalist geometric framing silhouette */}
      <div className="relative z-10 my-auto flex flex-col items-center text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#EDEAE3]/20 bg-[#17171D] text-[#FFB347]">
          <Camera className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
        </div>

        <p className="mt-6 font-display text-xl font-semibold text-[#EDEAE3]">
          {SITE_META.fullName}
        </p>
        <p className="mt-2 max-w-[26ch] text-base leading-relaxed text-[#B8B4AA]">
          Reserved for your portrait photograph.
        </p>

        <div className="mt-5 border border-[#EDEAE3]/16 bg-[#0A0A0C] px-3.5 py-2 font-mono-label text-xs text-[#FFB347]">
          public/images/portrait.jpg
        </div>
      </div>

      {/* Bottom framing guide — padded clear of diagonal chamfer cut */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#EDEAE3]/12 pr-8 pt-3 font-mono-label text-xs uppercase tracking-[0.12em] text-[#9E9A90]">
        <span>GSTU · CSE</span>
        <span>DHAKA</span>
      </div>
    </div>
  );
}

export default function About({ reducedMotion }) {
  const { lang, t } = useLanguage();
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const imgRef = useRef(null);
  const contentInView = useInView(contentRef, { once: true, amount: 0.05 });
  const [revealed, setRevealed] = useState(Boolean(reducedMotion));

  useEffect(() => {
    if (contentInView || reducedMotion) setRevealed(true);
  }, [contentInView, reducedMotion]);

  useEffect(() => {
    if (revealed || !contentRef.current) return;
    const check = () => {
      if (!contentRef.current) return;
      if (contentRef.current.getBoundingClientRect().top < window.innerHeight * 0.98) {
        setRevealed(true);
      }
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, [revealed]);

  useEffect(() => {
    if (reducedMotion || !imgRef.current || !sectionRef.current || !SITE_META.portraitPath) {
      return;
    }
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!isDesktop) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { yPercent: -5, scale: 1.06 },
        {
          yPercent: 5,
          scale: 1.01,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const bioParagraphs = ABOUT_DATA.bio[lang] ?? ABOUT_DATA.bio.en;
  const hasRealPhoto = Boolean(SITE_META.portraitPath);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="section-pad relative z-10 border-t border-[#EDEAE3]/14"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Editorial numbered section rail */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#EDEAE3]/14 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-label text-xs tracking-[0.18em] text-[#FFB347]">
              {ABOUT_DATA.sectionIndex}
            </span>
            <span className="h-[1px] w-8 bg-[#EDEAE3]/26" />
            <h2
              id="about-heading"
              className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#B8B4AA]"
            >
              {t(ABOUT_DATA.sectionLabel)}
            </h2>
          </div>
          <span className="hidden font-mono-label text-xs uppercase tracking-[0.14em] text-[#9E9A90] sm:inline">
            {SITE_META.location}
          </span>
        </div>

        {/* Oversized editorial serif pull-quote */}
        <div className="mb-12 max-w-5xl sm:mb-16">
          <SplitText
            as="blockquote"
            text={`“${t(ABOUT_DATA.pullQuote)}”`}
            className={
              lang === 'bn'
                ? 'font-bangla text-[clamp(1.75rem,4vw,3.3rem)] font-semibold leading-[1.25] text-[#EDEAE3]'
                : 'font-editorial italic text-[clamp(2rem,4.6vw,4.1rem)] leading-[1.08] tracking-[-0.015em] text-[#EDEAE3]'
            }
          />
        </div>

        {/* Asymmetric editorial split layout: clean portrait slot + bio & 3 honest facts */}
        <div
          ref={contentRef}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left 5 columns: Architectural chamfered portrait slot */}
          <div className="lg:col-span-5">
            <m.figure
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.75, ease: EASE }}
              className="relative mx-auto max-w-[340px] sm:max-w-[400px] lg:mx-0 lg:max-w-none"
            >
              <div className="portrait-mask relative aspect-[4/4] w-full overflow-hidden border border-[#EDEAE3]/16 bg-[#111115] sm:aspect-[3/4]">
                {hasRealPhoto ? (
                  <>
                    <img
                      ref={imgRef}
                      src={SITE_META.portraitPath}
                      width={900}
                      height={1113}
                      alt={SITE_META.portraitAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-[50%_18%] will-change-transform"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(10,10,12,0.06) 0%, rgba(10,10,12,0.02) 56%, rgba(10,10,12,0.38) 100%)',
                      }}
                    />
                  </>
                ) : (
                  <PortraitPlaceholder />
                )}
              </div>

              {/* Architectural caption ledger beneath frame */}
              <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#EDEAE3]/14 pt-3 font-mono-label text-xs uppercase tracking-[0.14em] text-[#9E9A90]">
                <span>{SITE_META.fullName}</span>
                <span className="text-[#FFB347]">{SITE_META.coordinates}</span>
              </figcaption>
            </m.figure>
          </div>

          {/* Right 7 columns: Bio paragraphs (>=16px) + 3 grounded, honest facts */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="space-y-5">
              {bioParagraphs.map((paragraph, index) => (
                <m.p
                  key={index}
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{ duration: 0.65, delay: index * 0.08, ease: EASE }}
                  className={
                    index === 0
                      ? 'text-lg leading-[1.68] text-[#EDEAE3] sm:text-xl'
                      : 'text-base leading-[1.72] text-[#B8B4AA]'
                  }
                >
                  {paragraph}
                </m.p>
              ))}
            </div>

            {/* 3 Honest Facts — hairline editorial table, zero inflated stats */}
            <div className="mt-10 border-t border-[#EDEAE3]/16 pt-2 sm:mt-12">
              {ABOUT_DATA.honestFacts.map((fact, idx) => (
                <m.div
                  key={fact.index}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                  transition={{ duration: 0.6, delay: 0.16 + idx * 0.08, ease: EASE }}
                  className="grid grid-cols-1 gap-2 border-b border-[#EDEAE3]/14 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <div className="flex items-center gap-3 sm:col-span-4">
                    <span className="font-mono-label text-xs text-[#FFB347]">
                      [{fact.index}]
                    </span>
                    <span className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#9E9A90]">
                      {t(fact.label)}
                    </span>
                  </div>
                  <div className="sm:col-span-8">
                    <p className="font-display text-lg font-semibold text-[#EDEAE3]">
                      {t(fact.value)}
                    </p>
                    <p className="mt-1.5 text-base leading-relaxed text-[#B8B4AA]">
                      {t(fact.detail)}
                    </p>
                  </div>
                </m.div>
              ))}
            </div>

            {/* Structured Academic Record (B.Sc. CSE · HSC 2022 · SSC 2020) */}
            <div className="mt-10">
              <h3 className="mb-3 font-mono-label text-xs uppercase tracking-[0.16em] text-[#FFB347]">
                {lang === 'bn' ? 'শিক্ষাগত যোগ্যতা' : 'ACADEMIC RECORD'}
              </h3>
              <div className="divide-y divide-[#EDEAE3]/12 border-y border-[#EDEAE3]/14">
                {ABOUT_DATA.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <span className="font-mono-label text-xs uppercase tracking-[0.12em] text-[#9E9A90] sm:col-span-3">
                      {edu.period}
                    </span>
                    <div className="sm:col-span-9">
                      <p className="font-display text-base font-semibold text-[#EDEAE3] sm:text-lg">
                        {t(edu.degree)}
                      </p>
                      <p className="mt-0.5 text-base text-[#B8B4AA]">
                        {t(edu.institution)}{' '}
                        <span className="font-mono-label text-xs text-[#FFB347]">
                          · {t(edu.track)}
                        </span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
