import { useRef, type ReactNode } from 'react';
import { useParallax } from '../hooks/useParallax';

interface Props {
  art: ReactNode;
  eyebrow: string;
  title: string;
  hint?: string;
  tone?: 'light' | 'dark';
  /** Elements interactius posats sobre la il·lustració (coordenades en % del marc 16:10). */
  children?: ReactNode;
  className?: string;
}

/** Capçalera escènica de cada estança: il·lustració a pantalla completa + títol editorial. */
export default function RoomHero({ art, eyebrow, title, hint, tone = 'light', children, className = '' }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  useParallax(stage, 8);
  return (
    <header className={`room-hero room-hero--${tone} ${className}`}>
      <div className="stage" ref={stage}>
        <div className="stage__frame">
          <div className="layer" data-depth="0.4">{art}</div>
          {children}
        </div>
      </div>
      <div className="room-hero__copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display">{title}</h1>
        <svg className="room-hero__sprig" viewBox="0 0 120 18" aria-hidden="true">
          <path d="M2 11 C 30 6, 60 6, 96 10" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <g fill="currentColor" opacity="0.85">
            <ellipse cx="24" cy="5.5" rx="5.5" ry="1.9" transform="rotate(-24 24 5.5)" />
            <ellipse cx="34" cy="12" rx="5.5" ry="1.9" transform="rotate(22 34 12)" />
            <ellipse cx="50" cy="3.8" rx="5.5" ry="1.9" transform="rotate(-20 50 3.8)" />
            <ellipse cx="61" cy="11" rx="5.5" ry="1.9" transform="rotate(20 61 11)" />
            <ellipse cx="76" cy="4.2" rx="5" ry="1.8" transform="rotate(-16 76 4.2)" />
            <ellipse cx="102" cy="10.2" rx="3.6" ry="2.6" fill="#7e3c22" opacity="0.7" />
          </g>
        </svg>
        {hint ? <p className="room-hero__hint">{hint}</p> : null}
      </div>
    </header>
  );
}
