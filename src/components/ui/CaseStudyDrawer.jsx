import { useEffect, useRef } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Layers, Lock, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const EASE = [0.16, 1, 0.3, 1];

export default function CaseStudyDrawer({ project, onClose }) {
  const { t } = useLanguage();
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const prevFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.();
    };
  }, [project, onClose]);

  const hasLiveUrl = Boolean(project?.liveUrl);
  const isRepo = project?.githubLinkType === 'repo';
  const chromeLabel = hasLiveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : t(project?.statusLabel) || 'Case Study · Local Preview';

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-[80] flex justify-end"
        >
          {/* Backdrop */}
          <m.button
            type="button"
            tabIndex={-1}
            aria-label="Close case study backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed inset-0 bg-[#050507]/84 backdrop-blur-sm"
          />

          {/* Editorial slide-over panel */}
          <m.div
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: EASE }}
            data-lenis-prevent
            className="relative z-10 flex h-full w-full max-w-3xl flex-col overflow-y-auto border-l border-[#EDEAE3]/18 bg-[#0D0D10] text-[#EDEAE3]"
          >
            {/* Sticky drawer header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#EDEAE3]/14 bg-[#0D0D10]/95 px-6 py-4 backdrop-blur-md sm:px-10">
              <div className="flex items-center gap-3 font-mono-label text-xs uppercase tracking-[0.16em]">
                <span className="text-[#FFB347]">CASE {project.index}</span>
                <span className="text-[#EDEAE3]/30">/</span>
                <span className="text-[#B8B4AA]">{project.category}</span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-9 w-9 items-center justify-center border border-[#EDEAE3]/20 text-[#EDEAE3] transition-colors hover:border-[#FFB347] hover:text-[#FFB347]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Content body */}
            <div className="space-y-9 px-6 py-8 sm:px-10 sm:py-10">
              <div>
                <h2
                  id="case-study-title"
                  className="font-editorial text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.04] text-[#EDEAE3]"
                >
                  {project.title}
                </h2>
                <p className="mt-3 font-mono-label text-xs uppercase tracking-[0.14em] text-[#B8B4AA]">
                  {project.role} · {project.year}
                </p>
              </div>

              {/* Consistent browser-frame mockup */}
              <div className="overflow-hidden rounded-[6px] border border-[#EDEAE3]/18 bg-[#141419]">
                <div className="flex items-center justify-between gap-3 border-b border-[#EDEAE3]/12 bg-[#17171E] px-4 py-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#EDEAE3]/22" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#EDEAE3]/22" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFB347]/80" />
                  </div>
                  <div className="flex min-w-0 max-w-[70%] items-center gap-1.5 truncate rounded-[3px] border border-[#EDEAE3]/10 bg-[#0D0D11] px-3 py-0.5 font-mono-label text-xs text-[#B8B4AA]">
                    {hasLiveUrl ? (
                      <Lock className="h-3 w-3 shrink-0 text-[#FFB347]" aria-hidden="true" />
                    ) : (
                      <Layers className="h-3 w-3 shrink-0 text-[#FFB347]" aria-hidden="true" />
                    )}
                    <span className="truncate">{chromeLabel}</span>
                  </div>
                  <span className="w-8" aria-hidden="true" />
                </div>
                <div
                  style={{
                    aspectRatio:
                      project.imageWidth && project.imageHeight
                        ? `${project.imageWidth} / ${project.imageHeight}`
                        : '16 / 9',
                  }}
                  className="relative w-full bg-[#141419]"
                >
                  <img
                    src={project.image}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="block h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Summary lead */}
              <p className="border-l-2 border-[#FFB347] pl-5 font-editorial italic text-2xl leading-snug text-[#EDEAE3]">
                {t(project.problem)}
              </p>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 gap-8 border-t border-[#EDEAE3]/14 pt-8 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#FFB347]">
                    01 · Problem Context
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#B8B4AA]">
                    {project.caseStudy.problemDetail}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#FFB347]">
                    02 · Solution Built
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#B8B4AA]">
                    {project.caseStudy.solution}
                  </p>
                </div>
              </div>

              {/* Stack & Architecture */}
              <div className="border-t border-[#EDEAE3]/14 pt-8">
                <h3 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#FFB347]">
                  03 · Stack &amp; System Architecture
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#EDEAE3]/16 bg-[#141419] px-3 py-1 font-mono-label text-xs uppercase tracking-[0.12em] text-[#EDEAE3]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <ul className="mt-6 space-y-3 border-t border-[#EDEAE3]/12 pt-5">
                  {project.caseStudy.architecture.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-base leading-relaxed text-[#B8B4AA]"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFB347]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Engineering learnings */}
              <div className="border border-[#EDEAE3]/14 bg-[#121217] p-6">
                <h3 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#FFB347]">
                  04 · Key Engineering Learnings
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#EDEAE3]">
                  {project.caseStudy.learnings}
                </p>
              </div>

              {/* Footer links */}
              <div className="flex flex-wrap items-center gap-3 border-t border-[#EDEAE3]/14 pb-4 pt-6">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      isRepo
                        ? `Open ${project.title} GitHub repository (opens in new tab)`
                        : `Open Tanmoy's GitHub profile (opens in new tab)`
                    }
                    className="inline-flex items-center gap-2 bg-[#FFB347] px-5 py-3 font-mono-label text-xs font-medium uppercase tracking-[0.14em] text-[#0A0A0C] transition-colors hover:bg-[#FFC46B]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>{isRepo ? 'View GitHub Repo' : 'View GitHub Profile'}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live deployment (opens in new tab)`}
                    className="inline-flex items-center gap-2 border border-[#EDEAE3]/24 px-5 py-3 font-mono-label text-xs uppercase tracking-[0.14em] text-[#EDEAE3] transition-colors hover:border-[#FFB347] hover:text-[#FFB347]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Open Live Deployment</span>
                  </a>
                )}
              </div>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
