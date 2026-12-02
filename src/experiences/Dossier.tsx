import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { arrival } from '../navigation/arrival';
import { EXPERIENCES } from '../content';
import type { ExperienceId, ExperienceMeta, ExperienceText, SiteContent } from '../content';
import { useRouter } from '../navigation/router';
import Link from '../components/Link';
import { formatPeriod, yearsLabel } from '../utils/dates';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface VariantProps { x: ExperienceText; e: ExperienceMeta; t: SiteContent }

function Context({ x, t }: { x: ExperienceText; t: SiteContent }) {
  return (
    <div className="dossier__context prose">
      <h3 className="dossier__h">{t.ui.context}</h3>
      {x.context.map((p, i) => <p key={i}>{p}</p>)}
    </div>
  );
}

/** Esplai: àlbum documental amb notes enganxades. */
function Esplai({ x, t }: VariantProps) {
  return (
    <>
      <Context x={x} t={t} />
      <div className="dossier__learn">
        <h3 className="dossier__h">{x.learningsTitle}</h3>
        <ul className="stickers">
          {x.learnings.map((l, i) => <li key={i} style={{ ['--r' as string]: `${[-2.5, 1.8, -1, 2.4, -1.8][i % 5]}deg` }}>{l}</li>)}
        </ul>
      </div>
      <p className="dossier__significance hand">{x.significance}</p>
    </>
  );
}

/** Menjador: llibreta escolar pautada + coincidència amb l'esplai. */
function Menjador({ x, t, e }: VariantProps) {
  const esplai = EXPERIENCES.find((m) => m.id === 'esplai')!;
  const span = (a: string, b: string) => ({ left: `${((+a.slice(0, 4) - 2017) * 12 + +a.slice(5) - 1) / 84 * 100}%`, width: `${(((+b.slice(0, 4) - 2017) * 12 + +b.slice(5)) - ((+a.slice(0, 4) - 2017) * 12 + +a.slice(5) - 1)) / 84 * 100}%` });
  return (
    <>
      <Context x={x} t={t} />
      <div className="dossier__learn ruled">
        <h3 className="dossier__h">{x.learningsTitle}</h3>
        <ul className="ruled__list">{x.learnings.map((l, i) => <li key={i}>{l}</li>)}</ul>
      </div>
      <figure className="overlap" aria-label={x.significance}>
        <div className="overlap__row"><span className="overlap__name">{t.experiences.esplai.role}</span><span className="overlap__track"><span className="overlap__bar overlap__bar--a" style={span(esplai.start, esplai.end!)} /></span></div>
        <div className="overlap__row"><span className="overlap__name">{x.role}</span><span className="overlap__track"><span className="overlap__bar overlap__bar--b" style={span(e.start, e.end!)} /></span></div>
        <div className="overlap__scale" aria-hidden="true">{[2017, 2018, 2019, 2020, 2021, 2022, 2023].map((y) => <span key={y}>{y}</span>)}</div>
        <figcaption>{x.significance}</figcaption>
      </figure>
    </>
  );
}

/** Nexes: quadern de camp, de la formació a la intervenció. */
function Nexes({ x, t }: VariantProps) {
  return (
    <>
      <div className="bridge" aria-hidden="true">
        <span className="bridge__node">{t.books.integracio.title}</span>
        <span className="bridge__arrow">
          <svg viewBox="0 0 120 20"><path d="M2 10 H110 M100 3 L112 10 L100 17" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
        </span>
        <span className="bridge__node bridge__node--to">{x.programme?.split(' · ')[0]}<small>{x.organization}</small></span>
      </div>
      <Context x={x} t={t} />
      <div className="dossier__learn field">
        <h3 className="dossier__h">{x.learningsTitle}</h3>
        <ol className="field__notes">{x.learnings.map((l, i) => <li key={i}>{l}</li>)}</ol>
      </div>
      <p className="dossier__significance">{x.significance}</p>
    </>
  );
}

/** La Masia: experiència protagonista, composició editorial i convergència de les etapes. */
function Masia({ x, t }: VariantProps) {
  const strands = [
    { label: t.experiences.esplai.role, year: '2017' },
    { label: t.experiences.menjador.role, year: '2021' },
    { label: t.books.antropologia.spine, year: '' },
    { label: t.books.integracio.spine, year: '' },
    { label: `${t.experiences.nexes.programme?.split(' · ')[0]} · ${t.experiences.nexes.organization}`, year: '2024' },
  ];
  return (
    <>
      {x.quote ? <blockquote className="masia-quote"><p>«{x.quote}»</p></blockquote> : null}
      <div className="masia-cols">
        <Context x={x} t={t} />
        <div className="dossier__learn">
          <h3 className="dossier__h">{x.learningsTitle}</h3>
          <ol className="masia-list">{x.learnings.map((l, i) => <li key={i}>{l}</li>)}</ol>
        </div>
      </div>
      <figure className="converge">
        <figcaption className="dossier__h">{t.ui.significance}</figcaption>
        <div className="converge__grid">
          <ul className="converge__strands">
            {strands.map((s, i) => <li key={i}>{s.year ? <span className="converge__year">{s.year}</span> : null}{s.label}</li>)}
          </ul>
          <svg className="converge__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {strands.map((_, i) => <path key={i} d={`M0 ${10 + i * 20} C 50 ${10 + i * 20}, 50 50, 100 50`} fill="none" stroke="currentColor" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />)}
          </svg>
          <div className="converge__target">{x.workplace?.split(' · ')[0]}<span>{x.organization}</span></div>
        </div>
        <p>{x.significance}</p>
      </figure>
    </>
  );
}

const VARIANTS: Record<ExperienceId, (p: VariantProps) => ReactNode> = { esplai: Esplai, menjador: Menjador, nexes: Nexes, masia: Masia };

export default function Dossier({ id }: { id: ExperienceId }) {
  const { t, lang, navigate } = useRouter();
  const reduced = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const idx = EXPERIENCES.findIndex((e) => e.id === id);
  const e = EXPERIENCES[idx];
  const x = t.experiences[id];
  const prev = EXPERIENCES[idx - 1];
  const next = EXPERIENCES[idx + 1];
  const dialog = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'closed' | 'open' | 'closing'>(reduced ? 'open' : 'closed');
  const close = () => {
    if (reduced) { navigate({ room: 'despatx' }, { transition: 'none', keepScroll: true }); return; }
    setPhase('closing');
    window.setTimeout(() => navigate({ room: 'despatx' }, { transition: 'none', keepScroll: true }), 650);
  };

  // L'expedient surt volant des de la carpeta de la taula i la coberta s'obre
  useLayoutEffect(() => {
    const d = dialog.current;
    if (!d || reduced) return;
    setPhase('closed');
    const from = arrival.folderRect;
    arrival.folderRect = null;
    const cover = d.querySelector<HTMLElement>('.dossier__cover');
    let tw: gsap.core.Tween | null = null;
    if (from && cover) {
      const c = cover.getBoundingClientRect();
      const dr = d.getBoundingClientRect();
      const s = Math.min(from.width / c.width, 1);
      const ox = ((c.left + c.width / 2 - dr.left) / dr.width) * 100;
      const oy = ((c.top + c.height / 2 - dr.top) / dr.height) * 100;
      tw = gsap.fromTo(d,
        { transformOrigin: `${ox}% ${oy}%`, x: from.left + from.width / 2 - (c.left + c.width / 2), y: from.top + from.height / 2 - (c.top + c.height / 2), scale: s, rotateX: 48, opacity: 0.6 },
        { x: 0, y: 0, scale: 1, rotateX: 0, opacity: 1, duration: 0.75, ease: 'power3.out', clearProps: 'transform,opacity' });
    } else {
      tw = gsap.fromTo(d, { y: 30, scale: 0.96, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' });
    }
    const t1 = window.setTimeout(() => setPhase('open'), from ? 700 : 300);
    return () => { tw?.kill(); window.clearTimeout(t1); };
  }, [id, reduced]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const opener = document.activeElement as HTMLElement | null;
    return () => {
      document.body.style.overflow = prevOverflow;
      opener?.focus?.();
    };
  }, []);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    panel.current?.scrollTo(0, 0);
    dialog.current?.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') { ev.preventDefault(); close(); }
      if (ev.key === 'Tab' && dialog.current) {
        const f = Array.from(dialog.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex="0"]'));
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
        else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, lang]);

  const Variant = VARIANTS[id];
  return (
    <div className="dossier-layer">
      <div className="dossier-backdrop" onClick={close} aria-hidden="true" />
      <div
        className={`dossier dossier--${id}`}
        data-phase={phase}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-title"
        ref={dialog}
        key={id}
      >
        <div className="dossier__spread">
          <div className="dossier__left">
            <div className="dossier__bar">
              <button type="button" className="dossier__close" onClick={close}>← {t.ui.backToOffice}</button>
              <span className="dossier__years">{yearsLabel(e, t.ui.present)}</span>
            </div>
            <header className="dossier__head">
              <p className="eyebrow">{x.stage}{e.end === null ? ` · ${t.ui.current}` : ''}</p>
              <h2 id="dossier-title" ref={heading} tabIndex={-1} className="dossier__title">{x.narrativeTitle}</h2>
              <dl className="dossier__meta">
                <div><dt className="visually-hidden">{t.ui.experience}</dt><dd className="dossier__role">{x.role}</dd></div>
                <div><dt>{t.ui.organization}</dt><dd>{x.organization}</dd></div>
                {x.programme ? <div><dt>{t.ui.programme}</dt><dd>{x.programme}</dd></div> : null}
                {x.workplace ? <div><dt>{t.ui.workplace}</dt><dd>{x.workplace}</dd></div> : null}
                <div><dt>{t.ui.place}</dt><dd>{x.place}</dd></div>
                <div><dt>{t.ui.period}</dt><dd>{formatPeriod(e, lang, t.ui.present)}</dd></div>
              </dl>
            </header>
            <span className="dossier__clip" aria-hidden="true" />
          </div>
          <article className="dossier__right" ref={panel}>
            <div className="dossier__body">
              <Variant x={x} e={e} t={t} />
              <section className="dossier__skills" aria-label={t.ui.skills}>
                <h3 className="dossier__h">{t.ui.skills}</h3>
                <ul>{e.competencies.map((c) => <li key={c}>{t.competencies[c]}</li>)}</ul>
              </section>
            </div>
            <nav className="dossier__nav" aria-label={t.ui.files}>
              {prev ? <Link to={{ room: 'expedient', id: prev.id }} transition="none" className="dossier__navlink">← {t.ui.prev}<span>{t.experiences[prev.id].role}</span></Link> : <span />}
              <button type="button" className="btn" onClick={close}>{t.ui.backToOffice}</button>
              {next ? <Link to={{ room: 'expedient', id: next.id }} transition="none" className="dossier__navlink dossier__navlink--next">{t.ui.next} →<span>{t.experiences[next.id].role}</span></Link> : <span />}
            </nav>
          </article>
        </div>
        {!reduced ? (
          <div className="dossier__cover" aria-hidden="true">
            <div className="dossier__cover-front">
              <span className="dossier__label">
                <span className="dossier__label-years">{yearsLabel(e, t.ui.present)}</span>
                <span className="dossier__label-title">{x.narrativeTitle}</span>
                <span className="dossier__label-role">{x.role}</span>
              </span>
              <span className="dossier__band" />
            </div>
            <div className="dossier__cover-back" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
