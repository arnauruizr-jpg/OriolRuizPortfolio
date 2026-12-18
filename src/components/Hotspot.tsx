import type { ReactNode } from 'react';

interface Props { x: number; y: number; w: number; h: number; label: string; onActivate: () => void; className?: string; children?: ReactNode }

/** Objecte interactiu dins d'una il·lustració (coordenades del viewBox 1600×1000). */
export default function Hotspot({ x, y, w, h, label, onActivate, className, children }: Props) {
  return (
    <button
      type="button"
      className={className ? `hotspot ${className}` : 'hotspot'}
      style={{ left: `${x / 16}%`, top: `${y / 10}%`, width: `${w / 16}%`, height: `${h / 10}%` }}
      onClick={onActivate}
      aria-label={label}
    >
      <span className="hotspot__pulse" aria-hidden="true" />
      <span className="hotspot__label" aria-hidden="true">{children ?? label}</span>
    </button>
  );
}
