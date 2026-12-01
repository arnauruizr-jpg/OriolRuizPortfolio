import { CONTENT, DEFAULT_LANG, EXPERIENCES, HAS_CONTACT, LANGS } from '../content';
import type { ExperienceId, Lang, RouteId } from '../content';

/** Base pública (p. ex. '/oriol-portfolio/'). */
export const BASE: string = (import.meta.env?.BASE_URL as string | undefined) ?? '/';

export interface Location { lang: Lang; route: RouteId }

const trim = (s: string) => s.replace(/^\/+|\/+$/g, '');

/** Converteix una ruta (sense la base) en { lang, route }. Retorna null si no existeix. */
export function parsePath(pathname: string): Location | null {
  let p = pathname;
  if (p.startsWith(BASE)) p = p.slice(BASE.length);
  const parts = trim(decodeURIComponent(p)).split('/').filter(Boolean);
  const lang = parts[0] as Lang;
  if (!LANGS.includes(lang)) return null;
  const s = CONTENT[lang].slugs;
  const [a, b] = parts.slice(1);
  if (!a) return { lang, route: { room: 'exterior' } };
  if (b === undefined) {
    if (a === s.casa) return { lang, route: { room: 'casa' } };
    if (a === s.habitacio) return { lang, route: { room: 'habitacio' } };
    if (a === s.despatx) return { lang, route: { room: 'despatx' } };
    if (a === s.jardi) return { lang, route: { room: 'jardi' } };
    if (a === s.perfil) return { lang, route: { room: 'perfil' } };
    if (a === s.contacte && HAS_CONTACT) return { lang, route: { room: 'contacte' } };
    return null;
  }
  if (a === s.despatx && parts.length === 3) {
    const exp = EXPERIENCES.find((e) => CONTENT[lang].experiences[e.id].slug === b);
    if (exp) return { lang, route: { room: 'expedient', id: exp.id } };
  }
  return null;
}

/** Ruta relativa a la base, sempre amb barra final (compatible amb GitHub Pages). */
export function routePath(lang: Lang, route: RouteId): string {
  const s = CONTENT[lang].slugs;
  switch (route.room) {
    case 'exterior': return `${lang}/`;
    case 'expedient': return `${lang}/${s.despatx}/${CONTENT[lang].experiences[route.id].slug}/`;
    default: return `${lang}/${s[route.room]}/`;
  }
}

export const href = (lang: Lang, route: RouteId) => BASE + routePath(lang, route);

export function allRoutes(): RouteId[] {
  const r: RouteId[] = [
    { room: 'exterior' }, { room: 'casa' }, { room: 'habitacio' }, { room: 'despatx' },
    ...EXPERIENCES.map((e) => ({ room: 'expedient', id: e.id as ExperienceId }) as RouteId),
    { room: 'jardi' }, { room: 'perfil' },
  ];
  if (HAS_CONTACT) r.push({ room: 'contacte' });
  return r;
}

export function preferredLang(): Lang {
  try {
    const saved = localStorage.getItem('lang') as Lang | null;
    if (saved && LANGS.includes(saved)) return saved;
  } catch { /* localStorage no disponible */ }
  return DEFAULT_LANG;
}

export const sameRoute = (a: RouteId, b: RouteId) =>
  a.room === b.room && (a.room !== 'expedient' || (b.room === 'expedient' && a.id === b.id));

/** Títol de pàgina per a cada ruta. */
export function pageTitle(lang: Lang, route: RouteId): string {
  const c = CONTENT[lang];
  const name = 'Oriol Ruiz';
  switch (route.room) {
    case 'exterior': return c.meta.title;
    case 'casa': return `${c.ui.houseName} | ${name}`;
    case 'habitacio': case 'despatx': case 'jardi':
      return `${c.rooms[route.room].subtitle} · ${c.rooms[route.room].name} | ${name}`;
    case 'expedient': {
      const e = c.experiences[route.id];
      return `${e.role} · ${e.organization} | ${name}`;
    }
    case 'perfil': return `${c.ui.profile} | ${name}`;
    case 'contacte': return `${c.ui.contact} | ${name}`;
  }
}
