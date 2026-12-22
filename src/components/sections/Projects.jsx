import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Layers, Lock } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/data';
import { useLanguage } from '../../context/LanguageContext';
import SplitText from '../ui/SplitText';

/**
 * Unified dark editorial browser-frame mockup displaying enlarged edge-to-edge
 * application screenshots with subtle pointer parallax and "View" hover cursor.
 */
function BrowserFrameMockup({ project, onSelect, fullBleed = false }) {
  const { t } = useLanguage();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const hasLiveUrl = Boolean(project.liveUrl);
  const chromeLabel = hasLiveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : t(project.statusLabel) || 'Case Study · Local Preview';

  const ratio =
    project.imageWidth && project.imageHeight
      ? project.imageWidth / project.imageHeight
      : 16 / 9;

  // Match browser frame width directly to screenshot aspect ratio AND viewport height
  // so borders hug all four edges tightly while keeping card details visible on laptops.
  const frameStyle = fullBleed
    ? {
        maxWidth: `calc(clamp(190px, calc(100svh - 26rem), 410px) * ${ratio.toFixed(4)})`,
      }
    : undefined;

  const handlePointerMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * -6, y: ny * -4 });
  };

  const handlePointerLeave = () => setParallax({ x: 0, y: 0 });

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-cursor="View"
      aria-label={`Open ${project.title} case study`}
      style={frameStyle}
      className="group/frame mx-auto block w-full overflow-hidden rounded-[6px] border border-[#EDEAE3]/18 bg-[#141419] text-left shadow-[0_24px_64px_rgba(0,0,0,0.6)] transition-colors duration-300 hover:border-[#FFB347]/55 focus-visible:outline-2 focus-visible:outline-[#FFB347]"
    >
      {/* Realistic minimal browser chrome bar with integrated Inspect cue (never obscures UI) */}
      <div className="flex items-center justify-between gap-2 border-b border-[#EDEAE3]/12 bg-[#17171E] px-3 py-2 sm:gap-3 sm:px-4 sm:py-2.5">
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#EDEAE3]/22" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#EDEAE3]/22" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFB347]/80" />
        </div>

        {/* Live hostname when deployed, or honest status/case-study label when not live */}
        <div className="flex min-w-0 max-w-[54%] items-center gap-1.5 truncate rounded-[3px] border border-[#EDEAE3]/10 bg-[#0D0D11] px-2.5 py-1 font-mono-label text-xs text-[#B8B4AA] sm:max-w-[60%] sm:px-3">
          {hasLiveUrl ? (
            <Lock className="h-3 w-3 shrink-0 text-[#FFB347]" aria-hidden="true" />
          ) : (
            <Layers className="h-3 w-3 shrink-0 text-[#FFB347]" aria-hidden="true" />
          )}
          <span className="truncate">{chromeLabel}</span>
        </div>

        <span className="shrink-0 font-mono-label text-xs uppercase tracking-[0.1em] text-[#B8B4AA] transition-colors duration-200 group-hover/frame:text-[#FFB347] sm:tracking-[0.12em]">
          Inspect ↗
        </span>
      </div>

      {/* Exact aspect-ratio viewport hugging all 4 edges of the screenshot (zero side gaps, CLS = 0) */}
      <div
        style={{
          aspectRatio:
            project.imageWidth && project.imageHeight
              ? `${project.imageWidth} / ${project.imageHeight}`
              : '16 / 9',
        }}
        className="relative w-full overflow-hidden bg-[#141419]"
      >
        <img
          src={project.image}
          width={project.imageWidth}
          height={project.imageHeight}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          style={{
            transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(${
              parallax.x !== 0 || parallax.y !== 0 ? 1.015 : 1.0
            })`,
            transition: 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="block h-full w-full object-cover will-change-transform"
        />
      </div>
    </button>
  );
}

function ProjectActions({ project, onSelect }) {
  const isRepo = project.githubLinkType === 'repo';

  return (
    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="inline-flex min-h-[44px] items-center gap-2 bg-[#EDEAE3] px-4 py-2.5 font-mono-label text-xs font-medium uppercase tracking-[0.14em] text-[#0A0A0C] transition-colors duration-200 hover:bg-[#FFB347]"
      >
        <span>Case Study</span>
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </button>

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            isRepo
              ? `Open ${project.title} GitHub repository (opens in new tab)`
              : `Open Tanmoy's GitHub profile for ${project.title} (opens in new tab)`
          }
          className="inline-flex min-h-[44px] items-center gap-2 border border-[#EDEAE3]/22 px-4 py-2.5 font-mono-label text-xs uppercase tracking-[0.14em] text-[#EDEAE3] transition-colors duration-200 hover:border-[#FFB347] hover:text-[#FFB347]"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          <span>{isRepo ? 'GitHub Repo' : 'GitHub Profile'}</span>
        </a>
      )}

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live deployment (opens in new tab)`}
          className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#FFB347]/55 px-4 py-2.5 font-mono-label text-xs uppercase tracking-[0.14em] text-[#FFB347] transition-colors duration-200 hover:bg-[#FFB347] hover:text-[#0A0A0C]"
        >
          <span>Live</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project, index, onSelect }) {
  const { t } = useLanguage();
  // Progressive pinned sticky offset on desktop creates genuine stacked editorial panels
  const stickyTop = 76 + index * 14;
  const layout = project.layout || 'media-right';

  const metaBar = (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDEAE3]/12 px-5 py-3.5 sm:px-8">
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#FFB347]">
          CASE {project.index} / {String(PROJECTS_DATA.items.length).padStart(2, '0')}
        </span>
        <span className="hidden h-3.5 w-[1px] bg-[#EDEAE3]/20 sm:inline-block" />
        <span className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#B8B4AA]">
          {project.category}
        </span>
      </div>
      <span className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#9E9A90]">
        {project.year} · {project.role}
      </span>
    </div>
  );

  const tagsList = (
    <div className="flex flex-wrap gap-2">
      {project.tags.map((tag) => (
        <span
          key={tag}
          className="border border-[#EDEAE3]/14 bg-[#16161C] px-2.5 py-1 font-mono-label text-xs uppercase tracking-[0.1em] text-[#EDEAE3]"
        >
          {tag}
        </span>
      ))}
    </div>
  );

  return (
    <article
      style={{ '--sticky-top': `${stickyTop}px`, zIndex: 10 + index }}
      className="group relative border border-[#EDEAE3]/16 bg-[#101014] shadow-[0_-24px_64px_rgba(0,0,0,0.78)] transition-colors duration-300 hover:border-[#EDEAE3]/28 lg:sticky lg:top-[var(--sticky-top)]"
    >
      {metaBar}

      {/* VARIANT A: FULL-BLEED CINEMA SHOWCASE (Project 03 — CareBridge) */}
      {layout === 'full-bleed' && (
        <div className="space-y-5 p-5 sm:p-7 lg:p-8">
          <BrowserFrameMockup
            project={project}
            onSelect={onSelect}
            fullBleed
          />

          <div className="grid grid-cols-1 gap-5 border-t border-[#EDEAE3]/12 pt-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-4">
              <div className="flex items-baseline gap-4">
                <span
                  aria-hidden="true"
                  className="font-editorial italic text-[clamp(3rem,5vw,4.6rem)] leading-[0.85] text-[#9E9A90] transition-colors duration-300 group-hover:text-[#FFB347]"
                >
                  {project.index}
                </span>
                <h3 className="font-display text-[clamp(1.7rem,2.6vw,2.4rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#EDEAE3]">
                  {project.title}
                </h3>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <p className="text-base leading-[1.68] text-[#B8B4AA]">
                {t(project.problem)}
              </p>
              {tagsList}
            </div>

            <div className="lg:col-span-3 lg:flex lg:justify-end">
              <ProjectActions project={project} onSelect={onSelect} />
            </div>
          </div>
        </div>
      )}

      {/* VARIANT B: SPLIT HEADER TOP + FULL-BLEED BROWSER FINALE (Project 05 — TutorKhujo) */}
      {layout === 'full-bleed-split' && (
        <div className="space-y-5 p-5 sm:p-7 lg:p-8">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <div className="flex items-baseline gap-4">
                <span
                  aria-hidden="true"
                  className="font-editorial italic text-[clamp(3rem,5vw,4.4rem)] leading-[0.85] text-[#9E9A90] transition-colors duration-300 group-hover:text-[#FFB347]"
                >
                  {project.index}
                </span>
                <h3 className="font-display text-[clamp(1.7rem,2.6vw,2.35rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#EDEAE3]">
                  {project.title}
                </h3>
              </div>
              <p className="mt-3 max-w-2xl text-base leading-[1.65] text-[#B8B4AA]">
                {t(project.problem)}
              </p>
            </div>

            <div className="flex flex-col gap-3.5 lg:col-span-6 lg:items-end">
              {tagsList}
              <ProjectActions project={project} onSelect={onSelect} />
            </div>
          </div>

          <BrowserFrameMockup
            project={project}
            onSelect={onSelect}
            fullBleed
          />
        </div>
      )}

      {/* VARIANT C & D: ASYMMETRIC SPLIT (browser mockup first on mobile for immediate visual impact!) */}
      {(layout === 'media-right' || layout === 'media-left') && (
        <div className="grid grid-cols-1 gap-6 p-5 sm:gap-8 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-9">
          {/* Copy column (4 cols) */}
          <div
            className={`order-2 flex flex-col justify-between lg:col-span-4 ${
              layout === 'media-left' ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            <div>
              <span
                aria-hidden="true"
                className="block font-editorial italic text-[clamp(3.2rem,5.4vw,5rem)] leading-[0.85] text-[#9E9A90] transition-colors duration-300 group-hover:text-[#FFB347]"
              >
                {project.index}
              </span>
              <h3 className="mt-3 font-display text-[clamp(1.65rem,2.6vw,2.35rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#EDEAE3]">
                {project.title}
              </h3>

              <p className="mt-4 text-base leading-[1.68] text-[#B8B4AA]">
                {t(project.problem)}
              </p>

              <div className="mt-5">{tagsList}</div>
            </div>

            <div className="mt-7 border-t border-[#EDEAE3]/12 pt-5">
              <ProjectActions project={project} onSelect={onSelect} />
            </div>
          </div>

          {/* Enlarged Browser Mockup column (8 cols) — displayed FIRST on mobile */}
          <div
            className={`order-1 lg:col-span-8 ${
              layout === 'media-left' ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            <BrowserFrameMockup
              project={project}
              onSelect={onSelect}
            />
          </div>
        </div>
      )}
    </article>
  );
}

export default function Projects({ onSelectProject }) {
  const { lang, t } = useLanguage();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-pad relative z-10 border-t border-[#EDEAE3]/14"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section header rail */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#EDEAE3]/14 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-label text-xs tracking-[0.18em] text-[#FFB347]">
              {PROJECTS_DATA.sectionIndex}
            </span>
            <span className="h-[1px] w-8 bg-[#EDEAE3]/26" aria-hidden="true" />
            <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#B8B4AA]">
              {t(PROJECTS_DATA.sectionLabel)}
            </p>
          </div>
          <span className="hidden font-mono-label text-xs uppercase tracking-[0.14em] text-[#9E9A90] sm:inline">
            01 — {String(PROJECTS_DATA.items.length).padStart(2, '0')} · CLICK ANY BUILD FOR CASE STUDY
          </span>
        </div>

        <div className="mb-12 max-w-4xl sm:mb-14">
          <SplitText
            id="projects-heading"
            as="h2"
            text={t(PROJECTS_DATA.heading)}
            className={
              lang === 'bn'
                ? 'font-bangla text-[clamp(2rem,4.6vw,3.8rem)] font-semibold leading-[1.15] text-[#EDEAE3]'
                : 'font-editorial text-[clamp(2.35rem,5.2vw,4.5rem)] leading-[1.02] tracking-[-0.02em] text-[#EDEAE3]'
            }
          />
        </div>

        {/* Sticky stacked editorial deck with distinct layouts per project */}
        <div className="space-y-8 lg:space-y-12">
          {PROJECTS_DATA.items.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
