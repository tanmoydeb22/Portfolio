import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { m } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download, Move, RotateCw, RotateCcw } from 'lucide-react';
import { HERO_COPY, SITE_META } from '../../data/data';
import { useLanguage } from '../../context/LanguageContext';
import MagneticButton from '../ui/MagneticButton';

// 3D bundle is strictly lazy-loaded as a dynamic desktop-only chunk
const HeroCanvas = lazy(() => import('../three/HeroCanvas'));

const EASE = [0.16, 1, 0.3, 1];

/**
 * Interactive draggable SVG diamond for mobile / low-end / reduced-motion devices
 * so touch users can also select and move the diamond smoothly across the stage.
 */
function StaticDiamondInteractive({ selected, onSelectChange, resetSignal }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragOrigin = useRef({ px: 0, py: 0, sx: 0, sy: 0 });

  useEffect(() => {
    if (resetSignal) setPos({ x: 0, y: 0 });
  }, [resetSignal]);

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDragging(true);
    onSelectChange?.(true);
    dragOrigin.current = { px: e.clientX, py: e.clientY, sx: pos.x, sy: pos.y };
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    const nx = dragOrigin.current.sx + (e.clientX - dragOrigin.current.px);
    const ny = dragOrigin.current.sy + (e.clientY - dragOrigin.current.py);
    setPos({
      x: Math.max(-110, Math.min(110, nx)),
      y: Math.max(-90, Math.min(90, ny)),
    });
  };

  const handlePointerUp = () => setDragging(false);

  const handleKeyDown = (e) => {
    const step = 14;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onSelectChange?.(true);
      setPos((p) => ({ ...p, x: Math.max(-110, p.x - step) }));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      onSelectChange?.(true);
      setPos((p) => ({ ...p, x: Math.min(110, p.x + step) }));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      onSelectChange?.(true);
      setPos((p) => ({ ...p, y: Math.max(-90, p.y - step) }));
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      onSelectChange?.(true);
      setPos((p) => ({ ...p, y: Math.min(90, p.y + step) }));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectChange?.(!selected);
    } else if (e.key === 'Escape') {
      setPos({ x: 0, y: 0 });
      onSelectChange?.(false);
    }
  };

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        onDoubleClick={() => setPos({ x: 0, y: 0 })}
        role="button"
        tabIndex={0}
        aria-pressed={selected}
        aria-label="Interactive obsidian diamond — drag or use arrow keys to move, press R to reset"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${dragging ? 1.05 : 1})`,
          transition: dragging ? 'none' : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative flex cursor-grab touch-none items-center justify-center active:cursor-grabbing"
      >
        <div
          className="pointer-events-none absolute h-[240px] w-[240px] rounded-full sm:h-[320px] sm:w-[320px]"
          style={{
            background:
              'radial-gradient(circle, rgba(255,179,71,0.24) 0%, rgba(255,179,71,0.06) 45%, transparent 74%)',
            filter: 'blur(26px)',
          }}
        />
        <svg
          viewBox="0 0 360 360"
          className="relative h-[215px] w-[215px] sm:h-[310px] sm:w-[310px] md:h-[370px] md:w-[370px]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="obsidianFaceA" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4A3822" />
              <stop offset="48%" stopColor="#1A191F" />
              <stop offset="100%" stopColor="#0C0C0F" />
            </linearGradient>
            <linearGradient id="obsidianFaceB" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFB347" stopOpacity="0.52" />
              <stop offset="35%" stopColor="#232127" />
              <stop offset="100%" stopColor="#0B0B0E" />
            </linearGradient>
          </defs>
          <ellipse
            cx="180"
            cy="182"
            rx="114"
            ry="38"
            transform="rotate(-18 180 182)"
            fill="none"
            stroke="#FFB347"
            strokeOpacity={selected ? '0.85' : '0.52'}
            strokeWidth={selected ? '1.5' : '1'}
          />
          <polygon
            points="180,46 270,118 248,248 180,308 110,246 88,120"
            fill="none"
            stroke="#EDEAE3"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <polygon
            points="180,58 248,142 180,192 114,142"
            fill="url(#obsidianFaceB)"
            fillOpacity="0.34"
            stroke="#FFB347"
            strokeOpacity={selected ? '0.85' : '0.62'}
            strokeWidth="1.2"
          />
          <polygon
            points="180,192 248,142 222,256 180,302"
            fill="url(#obsidianFaceA)"
            fillOpacity="0.32"
            stroke="#FFB347"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <polygon
            points="180,192 114,142 138,256 180,302"
            fill="#1D1711"
            fillOpacity="0.30"
            stroke="#EDEAE3"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          {[
            [180, 32, true],
            [292, 108, false],
            [264, 256, true],
            [180, 322, false],
            [92, 252, true],
            [68, 112, false],
            [248, 142, true],
          ].map(([cx, cy, amber], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={amber ? 3.5 : 2.2}
              fill={amber ? '#FFB347' : '#EDEAE3'}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

export default function Hero({ canRender3D, isMobile, reducedMotion = false, ready, onOpenResume }) {
  const { lang, t } = useLanguage();
  const sectionRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);

  const [diamondMode, setDiamondMode] = useState('move'); // 'move' | 'rotate'
  const [diamondSelected, setDiamondSelected] = useState(false);
  const [diamondHovered, setDiamondHovered] = useState(false);
  const [diamondDragging, setDiamondDragging] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'r' || e.key === 'R') {
        if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
          return;
        }
        setResetSignal((n) => n + 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    if (!canRender3D) {
      return () => {
        window.removeEventListener('keydown', onKeyDown);
      };
    }

    const onPointerMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top / Math.max(rect.height, 1), 0), 1);
      scrollProgressRef.current = progress;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [canRender3D]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Introduction"
      className="section-px relative z-10 flex min-h-[100svh] flex-col justify-between overflow-x-clip pb-7 pt-20 sm:pb-10 sm:pt-24 lg:pt-28"
    >
      {/* Top editorial metadata strip — crisp single row on mobile, full detail on sm+ */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 border-b border-[#EDEAE3]/14 pb-3 sm:pb-4">
        <div className="overflow-hidden">
          <m.p
            initial={{ y: '100%' }}
            animate={ready ? { y: '0%' } : { y: '100%' }}
            transition={{ duration: 0.65, delay: 0.05, ease: EASE }}
            className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#FFB347] sm:tracking-[0.16em]"
          >
            <span className="sm:hidden">DATA SCIENCE &amp; MERN</span>
            <span className="hidden sm:inline">{t(HERO_COPY.eyebrow)}</span>
          </m.p>
        </div>

        <div className="overflow-hidden">
          <m.p
            initial={{ y: '100%' }}
            animate={ready ? { y: '0%' } : { y: '100%' }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
            className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#B8B4AA]"
          >
            <span className="sm:hidden">CSE · GSTU</span>
            <span className="hidden sm:inline">{t(SITE_META.department)}</span>
          </m.p>
        </div>
      </div>

      {/* Center Stage: Tight mobile poster composition + expansive desktop magazine cover */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center py-4 sm:py-8">
        {/* Warm tungsten studio glow centered behind diamond */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[44%] h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:top-1/2 sm:h-[460px] sm:w-[460px]"
          style={{
            background:
              'radial-gradient(circle, rgba(255,179,71,0.22) 0%, rgba(255,179,71,0.05) 48%, transparent 72%)',
            filter: 'blur(34px)',
          }}
        />

        {/* Interactive Stage Container — tall enough for full real 3D crystal on mobile & desktop */}
        <div className="relative flex min-h-[290px] w-full items-center justify-center py-6 sm:min-h-[300px] sm:py-8 xl:min-h-[360px] xl:py-12">
          {/* LAYER 1: Centered solid monumental TANMOY — bold near edge-to-edge on phones AND desktop */}
          <h1 className="pointer-events-none relative z-10 select-none text-center font-display text-[clamp(4.15rem,20.5vw,5.6rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.035em] text-[#EDEAE3] sm:text-[clamp(5.6rem,18.8vw,10.5rem)] lg:text-[clamp(8.5rem,min(20.5vw,29vh),20.5rem)]">
            <span className="sr-only">
              Tanmoy — Data Science Student &amp; MERN Stack Developer at GSTU, Bangladesh
            </span>
            <span aria-hidden="true" className="hero-line-mask block">
              <m.span
                className="inline-block pr-[0.04em]"
                initial={{ y: '105%' }}
                animate={ready ? { y: '0%' } : { y: '105%' }}
                transition={{ duration: 0.92, delay: 0.1, ease: EASE }}
              >
                {SITE_META.brandWordmark}
              </m.span>
            </span>
          </h1>

          {/* LAYER 2 (REAL 3D INTERACTIVE DIAMOND ON BOTH PHONE & DESKTOP): Grab, move, or spin 360° */}
          <m.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
            transition={{ duration: 1.0, delay: 0.18, ease: EASE }}
            data-cursor={
              diamondDragging
                ? diamondMode === 'move'
                  ? 'Moving'
                  : 'Spinning'
                : diamondHovered
                ? diamondMode === 'move'
                  ? 'Drag'
                  : 'Spin'
                : undefined
            }
            className="absolute -inset-x-3 inset-y-0 z-20 flex items-center justify-center sm:-inset-x-4 sm:-inset-y-14 sm:min-h-[400px] xl:-inset-y-20 xl:min-h-[480px]"
          >
            {canRender3D ? (
              <Suspense
                fallback={
                  <StaticDiamondInteractive
                    selected={diamondSelected}
                    onSelectChange={setDiamondSelected}
                    resetSignal={resetSignal}
                  />
                }
              >
                <HeroCanvas
                  pointerRef={pointerRef}
                  scrollProgressRef={scrollProgressRef}
                  isMobile={isMobile}
                  mode={diamondMode}
                  selected={diamondSelected}
                  onSelectChange={setDiamondSelected}
                  onDragStateChange={setDiamondDragging}
                  onHoverChange={setDiamondHovered}
                  resetSignal={resetSignal}
                  fallback={
                    <StaticDiamondInteractive
                      selected={diamondSelected}
                      onSelectChange={setDiamondSelected}
                      resetSignal={resetSignal}
                    />
                  }
                />
              </Suspense>
            ) : (
              <StaticDiamondInteractive
                selected={diamondSelected}
                onSelectChange={setDiamondSelected}
                resetSignal={resetSignal}
              />
            )}
          </m.div>
        </div>

        {/* Centered editorial serif-italic sub-headline */}
        <div className="relative z-30 mt-1 overflow-hidden text-center sm:mt-3">
          <m.p
            initial={{ y: '108%', opacity: 0 }}
            animate={ready ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
            transition={{ duration: 0.82, delay: 0.3, ease: EASE }}
            className={
              lang === 'bn'
                ? 'font-bangla text-[clamp(1.45rem,5vw,2.9rem)] font-semibold leading-[1.2] text-[#EDEAE3]'
                : 'font-editorial text-[clamp(1.9rem,6.5vw,3.45rem)] leading-[1.06] tracking-[-0.01em] text-[#EDEAE3]'
            }
          >
            <span>{t(HERO_COPY.interlockPrefix)} </span>
            <em
              className={
                lang === 'bn' ? 'not-italic text-[#FFB347]' : 'italic text-[#FFB347]'
              }
            >
              {t(HERO_COPY.interlockItalic)}
            </em>
          </m.p>
        </div>

        {/* Whisper-clean matte editorial diamond controls — subtle amber dot instead of competing yellow block */}
        <m.div
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.65, delay: 0.42, ease: EASE }}
          className="relative z-30 mt-4 flex items-center justify-center sm:mt-5"
        >
          <div
            role="group"
            aria-label="Diamond interaction controls"
            className="inline-flex items-center border border-[#EDEAE3]/16 bg-[#101014]/85"
          >
            <button
              type="button"
              onClick={() => setDiamondMode('move')}
              aria-pressed={diamondMode === 'move'}
              className={`inline-flex min-h-[38px] items-center gap-1.5 px-3.5 py-1.5 font-mono-label text-xs uppercase tracking-[0.12em] transition-colors duration-200 ${
                diamondMode === 'move'
                  ? 'bg-[#EDEAE3]/[0.08] text-[#FFB347]'
                  : 'text-[#9E9A90] hover:text-[#EDEAE3]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  diamondMode === 'move' ? 'bg-[#FFB347]' : 'bg-transparent'
                }`}
              />
              <Move className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Move</span>
            </button>

            {canRender3D && (
              <button
                type="button"
                onClick={() => setDiamondMode('rotate')}
                aria-pressed={diamondMode === 'rotate'}
                className={`inline-flex min-h-[38px] items-center gap-1.5 border-l border-[#EDEAE3]/14 px-3.5 py-1.5 font-mono-label text-xs uppercase tracking-[0.12em] transition-colors duration-200 ${
                  diamondMode === 'rotate'
                    ? 'bg-[#EDEAE3]/[0.08] text-[#FFB347]'
                    : 'text-[#9E9A90] hover:text-[#EDEAE3]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${
                    diamondMode === 'rotate' ? 'bg-[#FFB347]' : 'bg-transparent'
                  }`}
                />
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Rotate</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setResetSignal((n) => n + 1)}
              aria-label="Reset diamond position"
              className="inline-flex min-h-[38px] items-center gap-1.5 border-l border-[#EDEAE3]/14 px-3.5 py-1.5 font-mono-label text-xs uppercase tracking-[0.12em] text-[#9E9A90] transition-colors duration-200 hover:text-[#EDEAE3]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </m.div>
      </div>

      {/* Bottom editorial utility rail — crisp spacing, single dominant amber CTA */}
      <m.div
        initial={{ opacity: 0, y: 18 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 0.72, delay: 0.48, ease: EASE }}
        className="relative z-30 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-end gap-4 border-t border-[#EDEAE3]/14 pt-4 sm:gap-5 sm:pt-5 lg:grid-cols-12"
      >
        <div className="lg:col-span-5">
          <p className="max-w-xl text-base leading-relaxed text-[#B8B4AA]">
            {t(HERO_COPY.positioning)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3 lg:col-span-5 lg:flex-nowrap lg:justify-center">
          <MagneticButton
            type="button"
            onClick={() => scrollToSection('projects')}
            className="col-span-2 inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 bg-[#FFB347] px-5 py-3 font-mono-label text-xs font-medium uppercase tracking-[0.14em] text-[#0A0A0C] transition-colors duration-200 hover:bg-[#FFC46B]"
          >
            <span>{t(HERO_COPY.ctas.work)}</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>

          <MagneticButton
            type="button"
            onClick={onOpenResume}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 border border-[#EDEAE3]/26 bg-[#111115] px-3.5 py-3 font-mono-label text-xs uppercase tracking-[0.12em] text-[#EDEAE3] transition-colors duration-200 hover:border-[#FFB347] hover:text-[#FFB347] sm:px-5 sm:tracking-[0.14em]"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(HERO_COPY.ctas.cv)}</span>
          </MagneticButton>

          <MagneticButton
            type="button"
            onClick={() => scrollToSection('contact')}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 border border-[#EDEAE3]/18 px-3.5 py-3 font-mono-label text-xs uppercase tracking-[0.12em] text-[#B8B4AA] transition-colors duration-200 hover:border-[#EDEAE3]/45 hover:text-[#EDEAE3] sm:px-4 sm:tracking-[0.14em]"
          >
            <span>{t(HERO_COPY.ctas.contact)}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </MagneticButton>
        </div>

        <div className="hidden items-center justify-end gap-2 font-mono-label text-xs uppercase tracking-[0.14em] text-[#9E9A90] lg:col-span-2 lg:flex">
          <span className="whitespace-nowrap">{t(HERO_COPY.scrollCue)}</span>
          <span className="h-4 w-[1px] shrink-0 bg-[#FFB347]" />
        </div>
      </m.div>
    </section>
  );
}
