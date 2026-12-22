import { useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { SKILLS_DATA } from '../../data/data';
import { useLanguage } from '../../context/LanguageContext';
import SplitText from '../ui/SplitText';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Interactive editorial "Index & Spec-Sheet" (strictly NOT an icon grid).
 * Features a full-bleed language marquee plus expandable discipline rows
 * supporting desktop hover preview and explicit click/tap toggle.
 */
export default function Skills() {
  const { lang, t } = useLanguage();
  const [activeCode, setActiveCode] = useState('01');

  const toggleRow = (code) => {
    setActiveCode((prev) => (prev === code ? '' : code));
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 border-t border-[#EDEAE3]/14"
      style={{ paddingBlock: 'var(--section-py)' }}
    >
      <div className="section-px mx-auto max-w-[1440px]">
        {/* Section header rail */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#EDEAE3]/14 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-label text-xs tracking-[0.18em] text-[#FFB347]">
              {SKILLS_DATA.sectionIndex}
            </span>
            <span className="h-[1px] w-8 bg-[#EDEAE3]/26" aria-hidden="true" />
            <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#B8B4AA]">
              {t(SKILLS_DATA.sectionLabel)}
            </p>
          </div>
          <span className="hidden font-mono-label text-xs uppercase tracking-[0.14em] text-[#9E9A90] sm:inline">
            {SKILLS_DATA.groups.length} DISCIPLINES ·{' '}
            {SKILLS_DATA.groups.reduce((sum, g) => sum + g.items.length, 0)} TECHNOLOGIES
          </span>
        </div>

        <div className="mb-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SplitText
              id="skills-heading"
              as="h2"
              text={t(SKILLS_DATA.heading)}
              className={
                lang === 'bn'
                  ? 'font-bangla text-[clamp(2rem,4.5vw,3.6rem)] font-semibold leading-[1.15] text-[#EDEAE3]'
                  : 'font-editorial text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.04] tracking-[-0.015em] text-[#EDEAE3]'
              }
            />
          </div>
          <p className="text-base leading-relaxed text-[#B8B4AA] lg:col-span-5">
            {t(SKILLS_DATA.subcopy)}
          </p>
        </div>
      </div>

      {/* Full-bleed razor-bordered language & library marquee */}
      <div
        role="region"
        aria-label="Core languages and frameworks ticker"
        className="marquee-track mb-12 overflow-hidden border-y border-[#EDEAE3]/14 bg-[#0F0F13] py-5 sm:mb-14"
      >
        <div className="animate-marquee flex w-max items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
              {SKILLS_DATA.marqueeItems.map((item, idx) => (
                <div key={`${dup}-${item}`} className="flex items-center">
                  <span
                    className={`px-6 text-[clamp(1.25rem,2.4vw,1.95rem)] leading-none tracking-[-0.02em] ${
                      idx % 2 === 0
                        ? 'font-display font-bold text-[#EDEAE3]'
                        : 'font-editorial italic text-[#B8B4AA]'
                    }`}
                  >
                    {item}
                  </span>
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#FFB347]" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Spec-Sheet Index Rows */}
      <div className="section-px mx-auto max-w-[1440px]">
        <div className="border-t border-[#EDEAE3]/16">
          {SKILLS_DATA.groups.map((group) => {
            const isOpen = activeCode === group.code;
            return (
              <div
                key={group.code}
                onMouseEnter={() => {
                  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                    setActiveCode(group.code);
                  }
                }}
                className={`border-b border-[#EDEAE3]/14 transition-colors duration-300 ${
                  isOpen ? 'bg-[#111115]/90' : 'bg-transparent hover:bg-[#111115]/45'
                }`}
              >
                <h3 className="m-0 font-normal">
                  <button
                    type="button"
                    onClick={() => toggleRow(group.code)}
                    aria-expanded={isOpen}
                    aria-controls={`skill-panel-${group.code}`}
                    className="grid w-full grid-cols-12 items-center gap-4 px-2 py-6 text-left sm:px-4 sm:py-7"
                  >
                    {/* Row index */}
                    <span className="col-span-2 font-mono-label text-xs tracking-[0.16em] text-[#FFB347] sm:col-span-1">
                      {group.code}
                    </span>

                    {/* Discipline heading */}
                    <span className="col-span-8 font-editorial text-[clamp(1.75rem,3.4vw,3rem)] leading-none text-[#EDEAE3] sm:col-span-4">
                      <span
                        className={
                          isOpen
                            ? lang === 'bn'
                              ? 'text-[#FFB347]'
                              : 'italic text-[#FFB347]'
                            : ''
                        }
                      >
                        {t(group.category)}
                      </span>
                    </span>

                    {/* Inline stack preview (md+) */}
                    <span className="hidden flex-wrap gap-2.5 sm:col-span-6 sm:flex">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#EDEAE3]/16 bg-[#16161C] px-2.5 py-1 font-mono-label text-xs uppercase tracking-[0.1em] text-[#EDEAE3]"
                        >
                          {tech}
                        </span>
                      ))}
                    </span>

                    {/* Expand icon */}
                    <span className="col-span-2 flex justify-end sm:col-span-1">
                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 items-center justify-center border transition-colors duration-200 ${
                          isOpen
                            ? 'border-[#FFB347] bg-[#FFB347] text-[#0A0A0C]'
                            : 'border-[#EDEAE3]/22 text-[#EDEAE3]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </span>
                  </button>
                </h3>

                {/* Mobile inline pills shown cleanly when collapsed */}
                {!isOpen && (
                  <div className="flex flex-wrap gap-2 px-2 pb-5 sm:hidden">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#EDEAE3]/16 bg-[#16161C] px-2.5 py-1 font-mono-label text-xs uppercase tracking-[0.08em] text-[#B8B4AA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {/* Expandable spec-sheet detail drawer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      id={`skill-panel-${group.code}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-8 border-t border-[#EDEAE3]/12 px-2 pb-8 pt-6 sm:px-4 lg:grid-cols-12">
                        <div className="lg:col-span-4 lg:col-start-2">
                          <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#9E9A90]">
                            SCOPE &amp; PRACTICE
                          </p>
                          <p className="mt-3 text-base leading-relaxed text-[#EDEAE3]">
                            {t(group.summary)}
                          </p>
                        </div>

                        <div className="lg:col-span-7">
                          <p className="mb-3 font-mono-label text-xs uppercase tracking-[0.16em] text-[#9E9A90]">
                            APPLIED SPECIFICATION
                          </p>
                          <dl className="divide-y divide-[#EDEAE3]/12 border-y border-[#EDEAE3]/12">
                            {group.usageNotes.map((entry) => (
                              <div
                                key={entry.term}
                                className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-12 sm:gap-4"
                              >
                                <dt className="font-mono-label text-xs font-medium text-[#FFB347] sm:col-span-4">
                                  {entry.term}
                                </dt>
                                <dd className="text-base leading-relaxed text-[#B8B4AA] sm:col-span-8">
                                  {entry.note}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
