import { useCallback, useEffect, useState } from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { LanguageProvider } from './context/LanguageContext';
import { useDeviceCapability } from './hooks/useDeviceCapability';

import Atmosphere from './components/ui/Atmosphere';
import CustomCursor from './components/ui/CustomCursor';
import IntroLoader from './components/ui/IntroLoader';
import Navbar from './components/ui/Navbar';
import CaseStudyDrawer from './components/ui/CaseStudyDrawer';
import ResumeModal from './components/ui/ResumeModal';
import Toast from './components/ui/Toast';

import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Journey from './components/sections/Journey';
import ResumeStrip from './components/sections/ResumeStrip';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'hero',
  'about',
  'skills',
  'projects',
  'journey',
  'resume',
  'contact',
];

function PortfolioShell() {
  const { reducedMotion, isMobile, isFinePointer, canRender3D } = useDeviceCapability();
  const [heroReady, setHeroReady] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Sync Lenis smooth scroll on desktop fine-pointers; keep 100% native touch momentum on mobile
  useEffect(() => {
    if (reducedMotion) return;

    let lenis = null;
    let raf = null;

    if (isFinePointer) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      lenis.on('scroll', ScrollTrigger.update);

      raf = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    // Keep GSAP ScrollTrigger pin coordinates synced whenever fonts load or accordions change height
    let refreshTimer = null;
    const scheduleRefresh = () => {
      if (refreshTimer) window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 140);
    };

    document.fonts?.ready?.then(scheduleRefresh);
    window.addEventListener('load', scheduleRefresh);

    const mainEl = document.getElementById('main-content');
    const ro =
      typeof ResizeObserver !== 'undefined' && mainEl
        ? new ResizeObserver(scheduleRefresh)
        : null;
    if (ro && mainEl) ro.observe(mainEl);

    return () => {
      if (refreshTimer) window.clearTimeout(refreshTimer);
      window.removeEventListener('load', scheduleRefresh);
      ro?.disconnect();
      if (raf) gsap.ticker.remove(raf);
      lenis?.destroy();
    };
  }, [reducedMotion, isFinePointer]);

  // Track active section for navbar state and subtle atmospheric ambient pool shift
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const notify = useCallback((message) => {
    const id = Date.now();
    setToast({ id, message });
    window.setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 3600);
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only fixed left-4 top-4 z-[120] bg-[#FFB347] px-4 py-2 font-mono-label text-xs font-medium uppercase tracking-[0.16em] text-[#0A0A0C] focus:not-sr-only focus:outline-2 focus:outline-offset-2 focus:outline-[#EDEAE3]"
        >
          Skip to content
        </a>

        <IntroLoader
          reducedMotion={reducedMotion}
          onComplete={handleLoaderComplete}
        />

        <Atmosphere
          activeSection={activeSection}
          reducedMotion={reducedMotion}
          isFinePointer={isFinePointer}
        />

        <CustomCursor enabled={isFinePointer && !reducedMotion} />

        <Navbar
          activeSection={activeSection}
          reducedMotion={reducedMotion}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main id="main-content" className="relative z-10">
          <Hero
            canRender3D={canRender3D}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            ready={heroReady || reducedMotion}
            onOpenResume={() => setResumeOpen(true)}
          />
          <About reducedMotion={reducedMotion} />
          <Skills />
          <Projects onSelectProject={setSelectedProject} />
          <Journey reducedMotion={reducedMotion} />
          <ResumeStrip onOpenResume={() => setResumeOpen(true)} />
          <Contact onNotify={notify} />
        </main>

        <Footer reducedMotion={reducedMotion} />

        <CaseStudyDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />

        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </LazyMotion>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}
