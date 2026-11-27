import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Library build: dist/index.js (ES module) and dist/styles.css (fonts, tokens, base and
 * component styles in one file). Kept apart from vite.config.ts so Storybook is unaffected.
 */
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: true,
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'styles',
    },
    rolldownOptions: {
      // Peers come from the app, so it keeps a single copy of each.
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^@tabler\/icons-react($|\/)/],
    },
  },
});
