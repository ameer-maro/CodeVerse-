import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('/node_modules/')) return;
          if (id.includes('/node_modules/three/')) return 'three-core';
          if (id.includes('/node_modules/@react-three/fiber/')) return 'three-fiber';
          if (id.includes('/node_modules/@react-three/drei/')) return 'three-drei';
          if (id.includes('/node_modules/@react-three/postprocessing/') || id.includes('/node_modules/postprocessing/')) return 'three-effects';
          if (id.includes('/node_modules/gsap/')) return 'gsap';
          if (id.includes('/node_modules/lenis/')) return 'lenis';
          if (id.includes('/node_modules/react/') || id.includes('/node_modules/react-dom/')) return 'react-core';
        },
      },
    },
  },
});
