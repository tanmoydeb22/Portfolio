import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { ABOUT_DATA, CONTACT_DATA, PROJECTS_DATA, SITE_META, SKILLS_DATA } from '../../data/data';

const EASE = [0.16, 1, 0.3, 1];

export default function ResumeModal({ open, onClose }) {
  const closeButtonRef = useRef(null);
  // Mobile browsers often struggle with inline PDF iframes — default cleanly to Quick Read on <768px
  const [viewMode, setViewMode] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'summary' : 'pdf'
  );

  useEffect(() => {
    if (open && typeof window !== 'undefined') {
      setViewMode(window.innerWidth < 768 ? 'summary' : 'pdf');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-6 md:p-10"
        >
          {/* Backdrop */}
          <m.button
            type="button"
            tabIndex={-1}
            aria-label="Close resume preview"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 bg-[#050507]/86 backdrop-blur-sm"
          />

          {/* Modal container */}
          <m.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.45, ease: EASE }}
            data-lenis-prevent
            className="relative z-10 flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden border border-[#EDEAE3]/20 bg-[#0E0E12] shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Header toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDEAE3]/14 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-[#FFB347]" aria-hidden="true" />
                <div>
                  <h2
                    id="resume-modal-title"
                    className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#EDEAE3]"
                  >
                    {SITE_META.resumeFileName}
                  </h2>
                  <p className="font-mono-label text-xs uppercase tracking-[0.12em] text-[#9E9A90]">
                    {SITE_META.fullName} · {SITE_META.universityShort} CSE
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <div
                  role="group"
                  aria-label="Resume view mode"
                  className="flex border border-[#EDEAE3]/18"
                >
                  <button
                    type="button"
                    aria-pressed={viewMode === 'pdf'}
                    onClick={() => setViewMode('pdf')}
                    className={`px-3 py-1.5 font-mono-label text-xs uppercase tracking-[0.12em] transition-colors ${
                      viewMode === 'pdf'
                        ? 'bg-[#EDEAE3] text-[#0A0A0C]'
                        : 'text-[#B8B4AA] hover:text-[#EDEAE3]'
                    }`}
                  >
                    PDF Viewer
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewMode === 'summary'}
                    onClick={() => setViewMode('summary')}
                    className={`px-3 py-1.5 font-mono-label text-xs uppercase tracking-[0.12em] transition-colors ${
                      viewMode === 'summary'
                        ? 'bg-[#EDEAE3] text-[#0A0A0C]'
                        : 'text-[#B8B4AA] hover:text-[#EDEAE3]'
                    }`}
                  >
                    Quick Read
                  </button>
                </div>

                <a
                  href={SITE_META.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open resume PDF in a new tab"
                  className="hidden items-center gap-1.5 border border-[#EDEAE3]/20 px-3 py-1.5 font-mono-label text-xs uppercase tracking-[0.12em] text-[#EDEAE3] transition-colors hover:border-[#FFB347] hover:text-[#FFB347] sm:inline-flex"
                >
                  <span>New Tab</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={SITE_META.resumePath}
                  download={SITE_META.resumeFileName}
                  className="inline-flex items-center gap-1.5 bg-[#FFB347] px-3.5 py-1.5 font-mono-label text-xs font-medium uppercase tracking-[0.14em] text-[#0A0A0C] transition-colors hover:bg-[#FFC46B]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download</span>
                </a>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="flex h-9 w-9 items-center justify-center border border-[#EDEAE3]/20 text-[#EDEAE3] transition-colors hover:border-[#FFB347] hover:text-[#FFB347]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Body: Embedded PDF iframe or Structured Quick Read */}
            <div className="flex-1 overflow-y-auto bg-[#15151A]">
              {viewMode === 'pdf' ? (
                <iframe
                  src={`${SITE_META.resumePath}#toolbar=1&navpanes=0&scrollbar=1&view=FitH`}
                  title="Tanmoy Resume PDF Preview"
                  className="h-full min-h-[540px] w-full border-0 bg-[#1B1B20]"
                />
              ) : (
                <div className="mx-auto max-w-3xl space-y-8 bg-[#0E0E12] p-6 sm:p-10">
                  <div className="border-b border-[#EDEAE3]/14 pb-5">
                    <h3 className="font-editorial text-4xl text-[#EDEAE3]">
                      {SITE_META.fullName}
                    </h3>
                    <p className="mt-1 font-mono-label text-xs uppercase tracking-[0.14em] text-[#FFB347]">
                      Data Science &amp; Machine Learning · {SITE_META.departmentShort} ·{' '}
                      {SITE_META.universityShort}
                    </p>
                    <p className="mt-2 font-mono-label text-xs text-[#B8B4AA]">
                      {CONTACT_DATA.email} · {SITE_META.location}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#FFB347]">
                      Education
                    </h4>
                    <ul className="mt-3 space-y-3">
                      {ABOUT_DATA.education.map((edu) => (
                        <li key={edu.id} className="border-l border-[#EDEAE3]/16 pl-4">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="text-base font-medium text-[#EDEAE3]">
                              {edu.degree.en}
                            </p>
                            <span className="font-mono-label text-xs text-[#9E9A90]">
                              {edu.period}
                            </span>
                          </div>
                          <p className="text-base text-[#B8B4AA]">
                            {edu.institution.en} · {edu.track.en}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#FFB347]">
                      Technical Skills
                    </h4>
                    <div className="mt-3 space-y-2 text-base">
                      {SKILLS_DATA.groups.map((g) => (
                        <p key={g.code} className="text-[#B8B4AA]">
                          <strong className="text-[#EDEAE3]">{g.category.en}:</strong>{' '}
                          {g.items.join(', ')}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#FFB347]">
                      Projects
                    </h4>
                    <ul className="mt-3 space-y-4">
                      {PROJECTS_DATA.items.map((p) => (
                        <li key={p.id} className="border-l border-[#EDEAE3]/18 pl-4">
                          <p className="text-base font-medium text-[#EDEAE3]">
                            {p.title}{' '}
                            <span className="font-mono-label text-xs text-[#9E9A90]">
                              — {p.category}
                            </span>
                          </p>
                          <p className="mt-1 text-base text-[#B8B4AA]">{p.problem.en}</p>
                          <p className="mt-1.5 font-mono-label text-xs text-[#FFB347]">
                            {p.tags.join(' · ')}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
