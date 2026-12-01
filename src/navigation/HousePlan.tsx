import type { RouteId } from '../content';
import { useRouter } from './router';
import { href } from '../utils/routes';

type PlanRoom = 'exterior' | 'casa' | 'habitacio' | 'despatx' | 'jardi';

/** Estança del plànol que correspon a la ruta actual. */
export function planRoomOf(route: RouteId): PlanRoom | null {
  if (route.room === 'expedient') return 'despatx';
  if (route.room === 'perfil' || route.room === 'contacte') return null;
  return route.room;
}

/** Plànol arquitectònic de la masia (SVG navegable amb teclat). */
export default function HousePlan({ onNavigate, compact = false }: { onNavigate?: () => void; compact?: boolean }) {
  const { t, lang, route, navigate } = useRouter();
  const current = planRoomOf(route);
  const go = (e: React.MouseEvent, to: PlanRoom) => {
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    onNavigate?.();
    navigate({ room: to } as RouteId, { transition: 'fade' });
  };
  const names: Record<PlanRoom, string> = {
    exterior: t.ui.exterior,
    casa: t.ui.hall,
    habitacio: t.rooms.habitacio.name,
    despatx: t.rooms.despatx.name,
    jardi: t.rooms.jardi.name,
  };
  const label = (r: PlanRoom) => (current === r ? `${names[r]} (${t.ui.youAreHere})` : names[r]);
  const A = ({ r, children }: { r: PlanRoom; children: React.ReactNode }) => (
    <a href={href(lang, { room: r } as RouteId)} onClick={(e) => go(e, r)} aria-label={label(r)} aria-current={current === r ? 'page' : undefined}>
      {children}
    </a>
  );
  return (
    <svg className="plan-svg" viewBox="0 0 330 250" role="img" aria-labelledby="plan-title">
      <title id="plan-title">{t.ui.plan}</title>
      <defs>
        <pattern id="plan-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#302d27" strokeWidth="0.8" opacity="0.35" />
        </pattern>
      </defs>
      {/* Jardí */}
      <A r="jardi">
        <rect className="room" x="236" y="14" width="84" height="196" strokeDasharray="4 3" />
        {[[262, 60, 16], [292, 120, 12], [270, 168, 9]].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke="#737b5b" strokeWidth="1.4" />
        ))}
        <text x="278" y="100" textAnchor="middle" className="label-serif">{names.jardi}</text>
      </A>
      {/* Habitació */}
      <A r="habitacio">
        <rect className="room" x="20" y="20" width="76" height="180" />
        <text x="58" y="104" textAnchor="middle" className="label-serif">{names.habitacio.replace(/^(L'|El )/, '$1​')}</text>
      </A>
      {/* Despatx */}
      <A r="despatx">
        <rect className="room" x="96" y="20" width="130" height="78" />
        <text x="161" y="64" textAnchor="middle" className="label-serif">{names.despatx}</text>
      </A>
      {/* Rebedor */}
      <A r="casa">
        <rect className="room" x="96" y="98" width="130" height="102" />
        <text x="161" y="154" textAnchor="middle" className="label-serif">{names.casa}</text>
      </A>
      {/* Murs gruixuts i obertures */}
      <path d="M20 20 H226 V200 H20 Z" fill="none" stroke="#302d27" strokeWidth="5" pointerEvents="none" />
      <g stroke="#f4efe5" strokeWidth="6" pointerEvents="none">
        <line x1="146" y1="200" x2="176" y2="200" />
        <line x1="96" y1="140" x2="96" y2="164" />
        <line x1="146" y1="98" x2="176" y2="98" />
        <line x1="226" y1="130" x2="226" y2="154" />
      </g>
      {/* Exterior */}
      <A r="exterior">
        <rect className="room room--hatch" x="20" y="214" width="206" height="28" />
        <text x="123" y="233" textAnchor="middle">{names.exterior}</text>
      </A>
      {current ? (
        <circle
          className="here"
          r="5"
          cx={{ exterior: 60, casa: 161, habitacio: 58, despatx: 161, jardi: 278 }[current]}
          cy={{ exterior: 228, casa: 172, habitacio: 128, despatx: 80, jardi: 124 }[current]}
        />
      ) : null}
      {!compact ? <text x="236" y="236" fontSize="10">N ↑</text> : null}
    </svg>
  );
}
