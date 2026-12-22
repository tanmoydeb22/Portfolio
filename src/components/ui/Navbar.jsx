import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../../data/data';
import { useLanguage } from '../../context/LanguageContext';
import { useLocalTime } from '../../hooks/useLocalTime';

const EASE = [0.16, 1, 0.3, 1];

export default function Navbar({ activeSection, reducedMotion = false, onOpenResume }) {
  const { lang, toggleLang, t } = useLanguage();
  const time = useLocalTime();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? 'border-b border-[#EDEAE3]/14 bg-[#0A0A0C]/92 py-3.5 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent py-4'
        }`}
      >
        <div className="section-px mx-auto flex max-w-[1440px] items-center justify-between">
          {/* Left: Wordmark + live local time */}
          <div className="flex items-center gap-5">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('hero');
              }}
              className="group flex items-baseline gap-1.5"
              aria-label="Tanmoy home"
            >
              <span className="font-display text-base font-bold uppercase tracking-[0.18em] text-[#EDEAE3]">
                {SITE_META.brandWordmark}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFB347] transition-transform duration-200 group-hover:scale-125" />
            </a>

            <div className="hidden items-center gap-2 border-l border-[#EDEAE3]/14 pl-5 xl:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFB347]" />
              <span className="font-mono-label text-xs uppercase tracking-[0.12em] text-[#B8B4AA] tabular-nums">
                DHAKA · {time} {SITE_META.timezoneLabel}
              </span>
            </div>
          </div>

          {/* Center: Section Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {NAV_LINKS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`group flex items-baseline gap-1.5 text-xs uppercase tracking-[0.14em] transition-colors duration-200 ${
                    isActive ? 'text-[#FFB347]' : 'text-[#B8B4AA] hover:text-[#EDEAE3]'
                  }`}
                >
                  <span className="font-mono-label text-xs text-[#9E9A90]">
                    0{idx + 1}
                  </span>
                  <span className={lang === 'bn' ? 'font-bangla' : ''}>
                    {t(item.label)}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Right: Availability + EN/বাংলা toggle + Resume trigger + Mobile menu */}
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 border border-[#EDEAE3]/16 px-2.5 py-1 font-mono-label text-xs uppercase tracking-[0.12em] text-[#EDEAE3] xl:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFB347]" />
              <span className={lang === 'bn' ? 'font-bangla' : ''}>
                {t(SITE_META.availability)}
              </span>
            </span>

            {/* Clean EN / বাংলা language switch */}
            <button
              type="button"
              onClick={toggleLang}
              aria-pressed={lang === 'bn'}
              aria-label={
                lang === 'en'
                  ? 'Switch language to Bangla'
                  : 'Switch language to English'
              }
              className="flex min-h-[40px] items-center border border-[#EDEAE3]/20 px-3 py-1 font-mono-label text-xs tracking-[0.08em] text-[#EDEAE3] transition-colors duration-200 hover:border-[#FFB347] sm:min-h-0"
            >
              <span className={lang === 'en' ? 'text-[#FFB347]' : 'text-[#9E9A90]'}>
                EN
              </span>
              <span className="mx-1.5 text-[#EDEAE3]/30" aria-hidden="true">/</span>
              <span
                className={`font-bangla ${
                  lang === 'bn' ? 'text-[#FFB347]' : 'text-[#9E9A90]'
                }`}
              >
                বাংলা
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              aria-label="Preview or download resume PDF"
              className="hidden border border-[#FFB347]/60 bg-[#FFB347]/10 px-3 py-1 font-mono-label text-xs uppercase tracking-[0.14em] text-[#FFB347] transition-colors duration-200 hover:bg-[#FFB347] hover:text-[#0A0A0C] sm:inline-flex"
            >
              CV
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#EDEAE3]/20 text-[#EDEAE3] transition-colors hover:border-[#FFB347] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen editorial menu */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.55, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0A0A0C] px-6 pb-10 pt-24 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col border-t border-[#EDEAE3]/14">
              {NAV_LINKS.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className="flex items-baseline justify-between border-b border-[#EDEAE3]/14 py-5 text-[#EDEAE3] transition-colors hover:text-[#FFB347]"
                >
                  <span
                    className={
                      lang === 'bn'
                        ? 'font-bangla text-3xl font-semibold'
                        : 'font-editorial text-4xl italic'
                    }
                  >
                    {t(item.label)}
                  </span>
                  <span className="font-mono-label text-xs tracking-[0.16em] text-[#9E9A90]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="space-y-4">
              <div className="flex items-center justify-between font-mono-label text-xs uppercase tracking-[0.14em] text-[#B8B4AA]">
                <span>{t(SITE_META.availability)}</span>
                <span className="tabular-nums">DHAKA · {time} {SITE_META.timezoneLabel}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="w-full bg-[#FFB347] py-3.5 font-mono-label text-xs font-medium uppercase tracking-[0.16em] text-[#0A0A0C]"
              >
                View / Download CV
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
