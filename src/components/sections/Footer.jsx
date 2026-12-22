import { ArrowUp } from 'lucide-react';
import { SITE_META } from '../../data/data';
import { useLanguage } from '../../context/LanguageContext';
import { useLocalTime } from '../../hooks/useLocalTime';
import MagneticButton from '../ui/MagneticButton';

export default function Footer({ reducedMotion = false }) {
  const { t } = useLanguage();
  const time = useLocalTime();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="section-px relative z-10 overflow-x-clip border-t border-[#EDEAE3]/16 bg-[#08080A] pb-8 pt-12">
      <div className="mx-auto max-w-[1440px]">
        {/* Top utility ledger */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#EDEAE3]/14 pb-8 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#FFB347]">
              {SITE_META.fullName}
            </p>
            <p className="text-base text-[#B8B4AA]">
              {SITE_META.departmentShort} · {SITE_META.university}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#B8B4AA] tabular-nums">
              <span className="text-[#9E9A90]">DHAKA · </span>
              <span className="text-[#EDEAE3]">{time}</span>
              <span className="text-[#9E9A90]"> {SITE_META.timezoneLabel}</span>
            </div>

            <MagneticButton
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#EDEAE3]/22 px-4 py-2.5 font-mono-label text-xs uppercase tracking-[0.14em] text-[#EDEAE3] transition-colors duration-200 hover:border-[#FFB347] hover:bg-[#FFB347] hover:text-[#0A0A0C]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>

        {/* Monumental edge-to-edge editorial wordmark — safe horizontal padding prevents Y-clip */}
        <div className="py-6 sm:py-8">
          <p
            aria-hidden="true"
            className="select-none px-[0.04em] text-center font-display text-[clamp(3.3rem,16.8vw,16.8rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.035em] text-[#EDEAE3]"
          >
            {SITE_META.brandWordmark}
            <span className="text-[#FFB347]">.</span>
          </p>
        </div>

        {/* Bottom colophon */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EDEAE3]/12 pt-5 font-mono-label text-xs uppercase tracking-[0.14em] text-[#9E9A90]">
          <span>
            © {new Date().getFullYear()} {SITE_META.shortName} · Bangladesh
          </span>
          <span className="text-[#B8B4AA]">{t(SITE_META.availability)}</span>
        </div>
      </div>
    </footer>
  );
}
