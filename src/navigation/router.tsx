import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { CONTENT } from '../content';
import type { Lang, RouteId, SiteContent } from '../content';
import { BASE, href, parsePath, preferredLang, type Location } from '../utils/routes';
import { prefersReducedMotion } from '../hooks/useReducedMotion';

export type TransitionKind = 'enter' | 'leave' | 'fade' | 'door' | 'none';

interface NavOptions { lang?: Lang; replace?: boolean; transition?: TransitionKind; keepScroll?: boolean }

interface RouterValue {
  lang: Lang;
  route: RouteId;
  t: SiteContent;
  navigate: (route: RouteId, opts?: NavOptions) => void;
  setLang: (lang: Lang) => void;
  notFound: boolean;
}

const Ctx = createContext<RouterValue | null>(null);

export function useRouter(): RouterValue {
  const v = useContext(Ctx);
  if (!v) throw new Error('useRouter fora del RouterProvider');
  return v;
}

function isRoot(path: string): boolean {
  const rest = path.startsWith(BASE) ? path.slice(BASE.length) : path.replace(/^\/+/, '');
  return rest.replace(/^\/+|\/+$/g, '') === '' || rest === 'index.html';
}

function readLocation(path: string): { loc: Location; notFound: boolean } {
  const parsed = parsePath(path);
  if (parsed) return { loc: parsed, notFound: false };
  const lang = (path.split('/').find((p) => p === 'ca' || p === 'es') as Lang | undefined) ?? preferredLang();
  // Arrel → exterior; ruta desconeguda → rebedor amb avís
  if (isRoot(path)) return { loc: { lang, route: { room: 'exterior' } }, notFound: false };
  return { loc: { lang, route: { room: 'casa' } }, notFound: true };
}

/** Executa un canvi d'estat amb View Transitions quan el navegador ho permet. */
function withTransition(kind: TransitionKind, update: () => void) {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (kind === 'none' || prefersReducedMotion() || !doc.startViewTransition) {
    update();
    return;
  }
  document.documentElement.dataset.transition = kind;
  const vt = doc.startViewTransition(() => flushSync(update)) as { finished: Promise<void> };
  vt.finished.finally(() => delete document.documentElement.dataset.transition);
}

export function RouterProvider({ initialPath, children }: { initialPath?: string; children: ReactNode }) {
  const [state, setState] = useState(() =>
    readLocation(initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/')),
  );

  // Normalitza l'URL (arrel → /ca/, ruta desconeguda → rebedor)
  useEffect(() => {
    const want = href(state.loc.lang, state.loc.route);
    if (window.location.pathname !== want) window.history.replaceState(null, '', want + window.location.hash);
    const onPop = () => withTransition('fade', () => setState(readLocation(window.location.pathname)));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const current = useRef(state);
  current.current = state;

  const navigate = useCallback((route: RouteId, opts: NavOptions = {}) => {
    const lang = opts.lang ?? current.current.loc.lang;
    const url = href(lang, route);
    const scroll = opts.keepScroll ? window.scrollY : 0;
    withTransition(opts.transition ?? 'fade', () => {
      if (opts.replace) window.history.replaceState(null, '', url);
      else window.history.pushState(null, '', url);
      setState({ loc: { lang, route }, notFound: false });
      window.scrollTo(0, scroll);
    });
  }, []);

  const setLang = useCallback((lang: Lang) => {
    try { localStorage.setItem('lang', lang); } catch { /* ignore */ }
    navigate(state.loc.route, { lang, replace: true, transition: 'none', keepScroll: true });
  }, [navigate, state.loc.route]);

  const value = useMemo<RouterValue>(() => ({
    lang: state.loc.lang,
    route: state.loc.route,
    t: CONTENT[state.loc.lang],
    navigate,
    setLang,
    notFound: state.notFound,
  }), [state, navigate, setLang]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
