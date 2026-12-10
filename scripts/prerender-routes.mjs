// Genera un index.html per a cada ruta i idioma (GitHub Pages serveix carpeta/index.html):
// títol, descripció, canònica, hreflang i Open Graph propis + contingut pre-renderitzat.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = 'dist';
const ssr = await import(pathToFileURL(join(process.cwd(), 'dist-ssr/entry-server.js')).href);
const { render, allRoutes, routePath, pageTitle, BASE, CONTENT, LANGS, SITE_URL, EXPERIENCES } = ssr;
let template = await readFile(join(dist, 'index.html'), 'utf8');
// Precàrrega de les tipografies principals (subconjunt llatí) per evitar salts de text
{
  const { readdir } = await import('node:fs/promises');
  const fonts = (await readdir(join(dist, 'assets'))).filter((f) => /^(dm-serif-display-latin-400-normal|lora-latin-wght-normal|nunito-sans-latin-wght-normal)-.*\.woff2$/.test(f));
  const links = fonts.map((f) => `<link rel="preload" href="${BASE}assets/${f}" as="font" type="font/woff2" crossorigin />`).join('\n    ');
  template = template.replace('</head>', `    ${links}\n  </head>`);
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const setMeta = (html, re, value) => html.replace(re, (m, a, b) => `${a}${esc(value)}${b}`);

function personLd(lang) {
  const c = CONTENT[lang];
  const current = c.experiences.masia;
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Oriol Ruiz',
    jobTitle: current.role,
    worksFor: { '@type': 'Organization', name: current.organization },
    description: c.meta.description,
    knowsLanguage: ['ca', 'es'],
    knowsAbout: Object.values(c.competencies),
    url: SITE_URL + `${lang}/`,
  };
}

function page(html, lang, route, body) {
  const c = CONTENT[lang];
  const url = SITE_URL + routePath(lang, route);
  let out = html.replace('<html lang="ca">', `<html lang="${lang}">`);
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${esc(pageTitle(lang, route))}</title>`);
  out = setMeta(out, /(<meta name="description" content=")[^"]*(")/, c.meta.description);
  out = setMeta(out, /(<meta property="og:title" content=")[^"]*(")/, pageTitle(lang, route));
  out = setMeta(out, /(<meta property="og:description" content=")[^"]*(")/, c.meta.description);
  out = setMeta(out, /(<meta property="og:url" content=")[^"]*(")/, url);
  out = setMeta(out, /(<meta property="og:locale" content=")[^"]*(")/, lang === 'ca' ? 'ca_ES' : 'es_ES');
  out = setMeta(out, /(<meta property="og:locale:alternate" content=")[^"]*(")/, lang === 'ca' ? 'es_ES' : 'ca_ES');
  out = setMeta(out, /(<meta property="og:image:alt" content=")[^"]*(")/, c.meta.ogAlt);
  out = setMeta(out, /(<link rel="canonical" href=")[^"]*(")/, url);
  for (const l of LANGS) out = setMeta(out, new RegExp(`(<link rel="alternate" hreflang="${l}" href=")[^"]*(")`), SITE_URL + routePath(l, route));
  out = setMeta(out, /(<link rel="alternate" hreflang="x-default" href=")[^"]*(")/, SITE_URL + routePath('ca', route));
  out = out.replace('<!--structured-data-->', `<script type="application/ld+json">${JSON.stringify(personLd(lang))}</script>`);
  out = out.replace('<!--app-html-->', body);
  return out;
}

const urls = [];
for (const lang of LANGS) {
  for (const route of allRoutes()) {
    const rel = routePath(lang, route);
    const body = await render(BASE + rel);
    const file = join(dist, rel, 'index.html');
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, page(template, lang, route, body));
    urls.push(SITE_URL + rel);
  }
}
// Arrel: exterior en català (el client redirigeix a l'idioma preferit)
const rootBody = await render(BASE + 'ca/');
await writeFile(join(dist, 'index.html'), page(template, 'ca', { room: 'exterior' }, rootBody));
// 404: el client mostra el rebedor amb un avís
await writeFile(join(dist, '404.html'), page(template, 'ca', { room: 'casa' }, '').replace(/<link rel="canonical"[^>]*>/, ''));

const today = new Date().toISOString().slice(0, 10);
await writeFile(join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`);
await rm('dist-ssr', { recursive: true, force: true });
console.log(`Prerendered ${urls.length} routes (+ arrel i 404) · ${EXPERIENCES.length} expedients`);
