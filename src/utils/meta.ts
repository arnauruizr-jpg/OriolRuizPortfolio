import { CONTENT, LANGS, SITE_URL } from '../content';
import type { Lang, RouteId } from '../content';
import { pageTitle, routePath } from './routes';

/** Actualitza títol, descripció, idioma, canònica i hreflang en navegar. */
export function applyMeta(lang: Lang, route: RouteId) {
  const c = CONTENT[lang];
  document.documentElement.lang = lang;
  document.title = pageTitle(lang, route);
  const set = (sel: string, attr: string, val: string) => document.querySelector(sel)?.setAttribute(attr, val);
  set('meta[name="description"]', 'content', c.meta.description);
  set('meta[property="og:title"]', 'content', document.title);
  set('meta[property="og:description"]', 'content', c.meta.description);
  set('meta[property="og:locale"]', 'content', lang === 'ca' ? 'ca_ES' : 'es_ES');
  set('meta[property="og:url"]', 'content', SITE_URL + routePath(lang, route));
  set('link[rel="canonical"]', 'href', SITE_URL + routePath(lang, route));
  for (const l of LANGS) set(`link[rel="alternate"][hreflang="${l}"]`, 'href', SITE_URL + routePath(l, route));
}
