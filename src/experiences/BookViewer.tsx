import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from '../navigation/router';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import './book-viewer.css';

export interface Page { kind: 'title' | 'text' | 'quote' | 'chapter'; eyebrow?: string; title?: string; body?: string[]; note?: string }
export interface ShelfBook { id: string; title: string; subtitle: string; tone: 'red' | 'green' | 'cream'; pages: Page[] }

function PageView({ p, n }: { p?: Page; n: number }) {
  if (!p) return <div className="bv-page bv-page--blank" />;
  let inner: ReactNode;
  if (p.kind === 'title') inner = (
    <div className="bv-title">
      {p.eyebrow ? <p className="bv-eyebrow">{p.eyebrow}</p> : null}
      <h3>{p.title}</h3>
      <span className="bv-orn" aria-hidden="true">❦</span>
      {p.note ? <p className="bv-note">{p.note}</p> : null}
    </div>
  );
  else if (p.kind === 'quote') inner = <blockquote className="bv-quote"><p>«{p.body?.[0]}»</p><footer>— Oriol Ruiz</footer></blockquote>;
  else inner = (
    <div className="bv-text">
      {p.eyebrow ? <p className="bv-eyebrow">{p.eyebrow}</p> : null}
      {p.title ? <h4>{p.title}</h4> : null}
      {p.body?.map((t, i) => <p key={i} className={i === 0 && p.kind === 'chapter' ? 'bv-drop' : undefined}>{t}</p>)}
    </div>
  );
  return <div className="bv-page">{inner}<span className="bv-folio" aria-hidden="true">{n}</span></div>;
}

/** Llibre obert a pantalla completa: la coberta gira i es passen els fulls. */
export default function BookViewer({ book, onClose }: { book: ShelfBook; onClose: () => void }) {
  const { t } = useRouter();
  const [phase, setPhase] = useState<'closed' | 'open' | 'closing'>('closed');
  const [spread, setSpread] = useState(0);
  const [turn, setTurn] = useState<'' | 'next' | 'prev'>('');
  const [single, setSingle] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const per = single ? 1 : 2;
  const total = Math.ceil(book.pages.length / per);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 820px)');
    const f = () => setSingle(mq.matches);
    f(); mq.addEventListener('change', f);
    const id = window.setTimeout(() => setPhase('open'), prefersReducedMotion() ? 0 : 450);
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { mq.removeEventListener('change', f); window.clearTimeout(id); document.body.style.overflow = prevOverflow; };
  }, []);

  const close = () => {
    if (prefersReducedMotion()) { onClose(); return; }
    setPhase('closing');
    window.setTimeout(onClose, 700);
  };
  const go = (d: 1 | -1) => {
    const n = spread + d;
    if (n < 0 || n >= total || turn) return;
    if (prefersReducedMotion()) { setSpread(n); return; }
    setTurn(d === 1 ? 'next' : 'prev');
    window.setTimeout(() => { setSpread(n); }, 380);
    window.setTimeout(() => setTurn(''), 760);
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });

  const a = spread * per;
  return createPortal(
    <div className={`bv bv--${book.tone}`} data-phase={phase} data-turn={turn || undefined} role="dialog" aria-modal="true" aria-label={book.title}>
      <div className="bv-backdrop" onClick={close} />
      <div className="bv-stage">
        <div className="bv-book" data-single={single || undefined}>
          <div className="bv-spread">
            {single ? <PageView p={book.pages[a]} n={a + 1} /> : (<>
              <PageView p={book.pages[a]} n={a + 1} />
              <PageView p={book.pages[a + 1]} n={a + 2} />
            </>)}
            <div className="bv-leaf" aria-hidden="true" />
          </div>
          <div className="bv-cover" aria-hidden="true">
            <div className="bv-cover__front">
              <span className="bv-cover__frame" />
              <span className="bv-cover__sub">{book.subtitle}</span>
              <span className="bv-cover__title">{book.title}</span>
              <span className="bv-cover__orn">✦</span>
              <span className="bv-cover__author">Oriol Ruiz</span>
            </div>
            <div className="bv-cover__back" />
          </div>
        </div>
        <div className="bv-controls">
          <button type="button" className="bv-btn" onClick={() => go(-1)} disabled={spread === 0} aria-label={t.ui.prevPage}>←</button>
          <span className="bv-count">{spread + 1} / {total}</span>
          <button type="button" className="bv-btn" onClick={() => go(1)} disabled={spread >= total - 1} aria-label={t.ui.nextPage}>→</button>
        </div>
        <button ref={closeRef} type="button" className="bv-close" onClick={close}>{t.ui.closeBook} ✕</button>
      </div>
    </div>,
    document.body,
  );
}
