import { EXPERIENCES } from '../content';
import type { ExperienceId } from '../content';
import { useRouter } from '../navigation/router';
import { href } from '../utils/routes';
import { yearsLabel } from '../utils/dates';

/** Posició de cada carpeta damunt la taula (en % del marc 1600×1000) i inclinació. */
const LAYOUT: Record<ExperienceId, { left: number; top: number; rot: number }> = {
  esplai: { left: 22, top: 74.5, rot: -7 },
  menjador: { left: 36.5, top: 75.5, rot: 3 },
  nexes: { left: 51, top: 74, rot: -2 },
  masia: { left: 66, top: 72.5, rot: 4 },
};

export default function Folders({ onOpen, variant = 'desk' }: { onOpen: (id: ExperienceId, el: HTMLElement) => void; variant?: 'desk' | 'list' }) {
  const { t, lang } = useRouter();
  return (
    <ul className={`folders folders--${variant}`} aria-label={t.ui.files}>
      {(variant === 'list' ? [...EXPERIENCES].reverse() : EXPERIENCES).map((e) => {
        const x = t.experiences[e.id];
        const l = LAYOUT[e.id];
        return (
          <li key={e.id} style={variant === 'desk' ? { left: `${l.left}%`, top: `${l.top}%`, ['--rot' as string]: `${l.rot}deg` } : undefined} className={`folder-slot folder-slot--w${e.weight}`}>
            <a
              className={`folder folder--${e.id}`}
              href={href(lang, { room: 'expedient', id: e.id })}
              onClick={(ev) => {
                if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
                ev.preventDefault();
                onOpen(e.id, ev.currentTarget);
              }}
            >
              <span className="folder__tab">{yearsLabel(e, t.ui.present)}</span>
              <span className="folder__face">
                {e.end === null ? <span className="folder__badge">{t.ui.current}</span> : null}
                <span className="folder__title">{x.narrativeTitle}</span>
                <span className="folder__role">{x.role}</span>
                <span className="folder__org">{x.organization}</span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
