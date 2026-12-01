// Pre-renders the SVG illustrations (src/art, src/bake/entry.tsx) to WebP images in public/assets.
// Run manually after changing any artwork:   npm run bake [-- name1 name2]
// Requires Chromium (Playwright) and sharp. The generated images are committed to the repository.
import { build } from 'vite';
import { createRequire } from 'node:module';
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const only = process.argv.slice(2);
const out = '.bake-tmp';

await build({
  logLevel: 'error',
  build: { ssr: 'src/bake/entry.tsx', outDir: out, emptyOutDir: true, rollupOptions: { output: { entryFileNames: 'entry.mjs' } } },
  ssr: { noExternal: true },
});
const { LAYERS } = await import(pathToFileURL(join(process.cwd(), out, 'entry.mjs')).href);

const browser = await chromium.launch();
for (const L of LAYERS) {
  if (only.length && !only.includes(L.name)) continue;
  const W = Math.round(L.w * L.scale), H = Math.round(L.h * L.scale);
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const svg = L.svg().replace('<svg ', `<svg width="${W}" height="${H}" `);
  await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block}</style>${svg}`);
  await page.waitForTimeout(150);
  const png = await page.screenshot({ omitBackground: !!L.transparent, type: 'png' });
  await page.close();
  const file = join('public/assets', L.dir, `${L.name}.webp`);
  await mkdir(join('public/assets', L.dir), { recursive: true });
  const info = await sharp(png).webp({ quality: L.quality ?? 82, alphaQuality: 90, effort: 5 }).toFile(file);
  console.log(`${file}  ${W}x${H}  ${(info.size / 1024).toFixed(0)} KB`);
}
await browser.close();
await rm(out, { recursive: true, force: true });
