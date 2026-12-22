import { useEffect, useState } from 'react';

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Evaluates device capabilities:
 * - Lazy-loaded lightweight 3D diamond (32-triangle crystal) runs smoothly on modern
 *   phones & desktops with WebGL.
 * - Falls back automatically to the static SVG render on prefers-reduced-motion,
 *   very low-end hardware (<=2 cores / <=2GB RAM), or missing WebGL.
 */
export function useDeviceCapability() {
  const [state, setState] = useState(() => {
    if (typeof window === 'undefined') {
      return {
        reducedMotion: false,
        isMobile: false,
        isFinePointer: false,
        canRender3D: false,
      };
    }
    return {
      reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      isMobile: window.matchMedia('(max-width: 767px)').matches,
      isFinePointer: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
      canRender3D: false,
    };
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    const evaluate = () => {
      const reducedMotion = motionQuery.matches;
      const isMobile = mobileQuery.matches;
      const isFinePointer = pointerQuery.matches;
      const lowCores =
        typeof navigator.hardwareConcurrency === 'number' &&
        navigator.hardwareConcurrency <= 2;
      const lowMemory =
        typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2;
      const webgl = detectWebGL();

      setState({
        reducedMotion,
        isMobile,
        isFinePointer,
        canRender3D: webgl && !reducedMotion && !lowCores && !lowMemory,
      });
    };

    evaluate();
    motionQuery.addEventListener('change', evaluate);
    mobileQuery.addEventListener('change', evaluate);
    pointerQuery.addEventListener('change', evaluate);

    return () => {
      motionQuery.removeEventListener('change', evaluate);
      mobileQuery.removeEventListener('change', evaluate);
      pointerQuery.removeEventListener('change', evaluate);
    };
  }, []);

  return state;
}
