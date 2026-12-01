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
        {hint ? <p className="room-hero__hint">{hint}</p> : null}
      </div>
    </header>
  );
}
