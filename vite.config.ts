import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Ruta base per a GitHub Pages (https://arnauruizr-jpg.github.io/oriol-portfolio/).
// Si es fa servir un domini propi, canviar-la per '/' (vegeu README).
export const BASE = process.env.SITE_BASE ?? '/oriol-portfolio/';

export default defineConfig({
  base: BASE,
  plugins: [react()],
  build: { target: 'es2020', cssCodeSplit: true },
});
