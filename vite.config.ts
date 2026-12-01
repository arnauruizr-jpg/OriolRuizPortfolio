import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Ruta base per a GitHub Pages (https://arnauruizr-jpg.github.io/OriolRuizPortfolio/).
// Si es fa servir un domini propi, canviar-la per '/' (vegeu README).
export const BASE = process.env.SITE_BASE ?? '/OriolRuizPortfolio/';

export default defineConfig({
  base: BASE,
  plugins: [react()],
  build: { target: 'es2020', cssCodeSplit: false },
});
