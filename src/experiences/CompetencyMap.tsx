import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { COMPETENCIES, EXPERIENCES, FORMATION_COMPETENCIES } from '../content';
import type { CompetencyId, ExperienceId } from '../content';
import { useRouter } from '../navigation/router';
import Link from '../components/Link';
import { yearsLabel } from '../utils/dates';

type Source = ExperienceId | 'formacio';
type Sel = { kind: 'comp'; id: CompetencyId } | { kind: 'src'; id: Source } | null;

const SOURCES: Source[] = [...EXPERIENCES.map((e) => e.id), 'formacio'];
const compsOf = (s: Source): CompetencyId[] =>
  s === 'formacio' ? FORMATION_COMPETENCIES : EXPERIENCES.find((e) => e.id === s)!.competencies;
const sourcesOf = (c: CompetencyId): Source[] => SOURCES.filter((s) => compsOf(s).includes(c));

/**
 * Mapa de competències: relaciona cada competència amb les experiències (o la formació)
 * on s'ha desenvolupat. Sense percentatges ni puntuacions: només connexions reals.
 */
export default function CompetencyMap() {
  const { t } = useRouter();
  const [sel, setSel] = useState<Sel>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<{ c: CompetencyId; s: Source; d: string }[]>([]);

  const measure = useCallback(() => {
    const root = wrap.current;
    if (!root || window.innerWidth < 860) { setLines([]); return; }
    const box = root.getBoundingClientRect();
    const out: { c: CompetencyId; s: Source; d: string }[] = [];
    for (const s of SOURCES) {
      const se = root.querySelector<HTMLElement>(`[data-src="${s}"]`);
      if (!se) continue;
      const sb = se.getBoundingClientRect();
      for (const c of compsOf(s)) {
        const ce = root.querySelector<HTMLElement>(`[data-comp="${c}"]`);
        if (!ce) continue;
        const cb = ce.getBoundingClientRect();
        const x1 = cb.right - box.left, y1 = cb.top + cb.height / 2 - box.top;
        const x2 = sb.left - box.left, y2 = sb.top + sb.height / 2 - box.top;
        const mx = (x1 + x2) / 2;
        out.push({ c, s, d: `M${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}` });
      }
    }
    setLines(out);
  }, []);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [measure, t]);

  const compOn = (c: CompetencyId) =>
    !sel ? null : sel.kind === 'comp' ? sel.id === c : compsOf(sel.id).includes(c);
  const srcOn = (s: Source) =>
    !sel ? null : sel.kind === 'src' ? sel.id === s : sourcesOf(sel.id).includes(s);
  const lineOn = (c: CompetencyId, s: Source) =>
    !sel ? null : sel.kind === 'comp' ? sel.id === c : sel.id === s;
  const state = (v: boolean | null) => (v === null ? 'idle' : v ? 'on' : 'off');

  const toggle = (next: Sel) =>
    setSel((cur) => (cur && next && cur.kind === next.kind && cur.id === next.id ? null : next));

  const srcName = (s: Source) => (s === 'formacio' ? t.ui.formationNode : t.experiences[s].role);
  const srcMeta = (s: Source) => {
    if (s === 'formacio') return t.books.antropologia.spine;
    const e = EXPERIENCES.find((x) => x.id === s)!;
    return `${t.experiences[s].organization} · ${yearsLabel(e, t.ui.present)}`;
  };

  return (
    <div className="cmap" ref={wrap} data-has-sel={sel ? 'true' : 'false'}>
      <svg className="cmap__lines" aria-hidden="true" focusable="false">
        {lines.map((l) => (
          <path key={`${l.c}-${l.s}`} d={l.d} data-state={state(lineOn(l.c, l.s))} />
        ))}
      </svg>
      <div className="cmap__col cmap__col--comps">
        <h3 className="cmap__head">{t.ui.skills}</h3>
        <ul>
          {COMPETENCIES.map((c) => (
            <li key={c}>
              <button
                type="button"
                className="cmap__comp"
                data-comp={c}
                data-state={state(compOn(c))}
                aria-pressed={sel?.kind === 'comp' && sel.id === c}
                onClick={() => toggle({ kind: 'comp', id: c })}
              >
                {t.competencies[c]}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="cmap__col cmap__col--srcs">
        <h3 className="cmap__head">{t.ui.experience}</h3>
        <ul>
          {SOURCES.map((s) => (
            <li key={s}>
              <button
                type="button"
                className={`cmap__src cmap__src--${s}`}
                data-src={s}
                data-state={state(srcOn(s))}
                aria-pressed={sel?.kind === 'src' && sel.id === s}
                onClick={() => toggle({ kind: 'src', id: s })}
              >
                <span className="cmap__src-name">{srcName(s)}</span>
                <span className="cmap__src-meta">{srcMeta(s)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="cmap__result" aria-live="polite">
        {sel ? (
          sel.kind === 'comp' ? (
            <p>
              <strong>{t.competencies[sel.id]}</strong> — {t.ui.linkedTo.toLowerCase()}:{' '}
              {sourcesOf(sel.id).map((s, i, arr) => (
                <span key={s}>
                  {s === 'formacio' ? srcName(s) : <Link to={{ room: 'expedient', id: s }}>{srcName(s)}</Link>}
                  {i < arr.length - 1 ? ', ' : '.'}
                </span>
              ))}
            </p>
          ) : (
            <p>
              <strong>{srcName(sel.id)}</strong> — {compsOf(sel.id).map((c) => t.competencies[c]).join(', ')}.{' '}
              {sel.id !== 'formacio' ? <Link className="link-arrow" to={{ room: 'expedient', id: sel.id }}>{t.ui.open}</Link> : null}
            </p>
          )
        ) : null}
        {sel ? <button type="button" className="cmap__reset" onClick={() => setSel(null)}>{t.ui.showAll}</button> : null}
      </div>
    </div>
  );
}
