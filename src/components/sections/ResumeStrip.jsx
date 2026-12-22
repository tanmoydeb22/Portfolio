import { Download, Eye } from 'lucide-react';
import { RESUME_DATA, SITE_META } from '../../data/data';
import { useLanguage } from '../../context/LanguageContext';
import MagneticButton from '../ui/MagneticButton';

export default function ResumeStrip({ onOpenResume }) {
  const { lang, t } = useLanguage();

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="section-pad relative z-10 border-t border-[#EDEAE3]/14 bg-[#0F0F13]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="relative overflow-hidden border border-[#EDEAE3]/18 bg-[#121217] p-7 sm:p-10 lg:p-12">
          {/* Warm amber vertical architectural bar */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1 bg-[#FFB347]"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 font-mono-label text-xs uppercase tracking-[0.16em]">
                <span className="text-[#FFB347]">{RESUME_DATA.sectionIndex}</span>
                <span className="text-[#EDEAE3]/30">/</span>
                <span className="text-[#B8B4AA]">{t(RESUME_DATA.sectionLabel)}</span>
                <span className="hidden text-[#EDEAE3]/30 sm:inline">·</span>
                <span className="hidden text-[#9E9A90] sm:inline">
                  {RESUME_DATA.fileMeta}
                </span>
              </div>

              <h2
                id="resume-heading"
                className={
                  lang === 'bn'
                    ? 'mt-4 font-bangla text-[clamp(1.85rem,4vw,3.1rem)] font-semibold leading-[1.15] text-[#EDEAE3]'
                    : 'mt-4 font-editorial text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.04] text-[#EDEAE3]'
                }
              >
                {t(RESUME_DATA.heading)}
              </h2>

              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#B8B4AA]">
                {t(RESUME_DATA.subcopy)}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:col-span-5 lg:justify-end">
              <MagneticButton
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 border border-[#EDEAE3]/26 bg-[#0A0A0C] px-6 py-3.5 font-mono-label text-xs uppercase tracking-[0.14em] text-[#EDEAE3] transition-colors duration-200 hover:border-[#FFB347] hover:text-[#FFB347] sm:w-auto"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>{t(RESUME_DATA.viewLabel)}</span>
              </MagneticButton>

              <MagneticButton
                as="a"
                href={SITE_META.resumePath}
                download={SITE_META.resumeFileName}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#FFB347] px-6 py-3.5 font-mono-label text-xs font-medium uppercase tracking-[0.14em] text-[#0A0A0C] transition-colors duration-200 hover:bg-[#FFC46B] sm:w-auto"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t(RESUME_DATA.downloadLabel)}</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
