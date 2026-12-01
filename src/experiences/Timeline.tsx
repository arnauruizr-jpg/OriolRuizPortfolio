import { useEffect, useState } from 'react';
import { EXPERIENCES } from '../content';
import { useRouter } from '../navigation/router';
import Link from '../components/Link';
import { formatPeriod, monthIndex, nowYM } from '../utils/dates';

const START = 2017;

/**
 * Línia del temps: cada expedient té la seva pista 2017–avui alineada amb les altres,
 * de manera que les etapes simultànies es veuen superposades.
 */
export default function Timeline() {
  const { t, lang } = useRouter();
  // Mes actual recalculat al navegador (l'HTML estàtic pot ser d'una compilació anterior)
  const [now, setNow] = useState(nowYM);
  useEffect(() => setNow(nowYM()), []);
  const total = monthIndex(now, START) + 1;
  const endYear = Number(now.slice(0, 4));
  const years = Array.from({ length: endYear - START + 1 }, (_, i) => START + i);
  const pct = (ym: string) => (monthIndex(ym, START) / total) * 100;
  const stageYears = t.stages.map((s) => Number(s.year));

  return (
    <div className="timeline">
      <div className="timeline__axis" aria-hidden="true">
        <span className="timeline__axis-spacer" />
        <div className="timeline__years">
          {years.map((y) => (
            <span key={y} className={`timeline__year${stageYears.includes(y) ? ' is-stage' : ''}`} style={{ left: `${pct(`${y}-01`)}%` }}>
              {y}
            </span>
          ))}
        </div>
      </div>
      <ol className="timeline__rows">
        {[...EXPERIENCES].reverse().map((e) => {
          const x = t.experiences[e.id];
          const left = pct(e.start);
          const right = e.end ? pct(e.end) + 100 / total : 100;
          const stage = t.stages.find((s) => s.year === e.start.slice(0, 4));
          return (
            <li key={e.id} className={`timeline__row timeline__row--w${e.weight} timeline__row--${e.id}`}>
              <div className="timeline__label">
                {stage ? <span className="timeline__stage">{stage.year} · {stage.label}</span> : null}
                <Link to={{ room: 'expedient', id: e.id }} className="timeline__role">{x.role}</Link>
                <span className="timeline__meta">{x.organization}</span>
                <span className="timeline__meta">{formatPeriod(e, lang, t.ui.present)}</span>
              </div>
              <div className="timeline__track" aria-hidden="true">
                {years.map((y) => <span key={y} className="timeline__tick" style={{ left: `${pct(`${y}-01`)}%` }} />)}
                <span className={`timeline__bar${e.end ? '' : ' is-open'}`} style={{ left: `${left}%`, width: `${right - left}%` }} />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
