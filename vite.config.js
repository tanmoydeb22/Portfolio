import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    // Prevent Vite from emitting eager <link rel="modulepreload"> for lazy 3D chunks
    // so mobile and low-end devices never download Three.js (~271KB gzip).
    modulePreload: {
      resolveDependencies(_filename, deps) {
        return deps.filter(
          (dep) => !dep.includes('three-vendor') && !dep.includes('HeroCanvas')
        );
      },
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('gsap')) {
              return 'gsap-vendor';
            }
            if (id.includes('framer-motion') || id.includes('motion-')) {
              return 'motion-vendor';
            }
            if (id.includes('lenis')) {
              return 'lenis-vendor';
            }
            if (id.includes('react-dom') || id.includes('/react/')) {
              return 'react-vendor';
            }
          }
        },
      },
    },
  },
});
