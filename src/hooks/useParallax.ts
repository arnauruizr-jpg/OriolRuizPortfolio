import { useEffect, type RefObject } from 'react';
import { prefersReducedMotion } from './useReducedMotion';

/**
 * Paral·laxi suau segons el punter (només en dispositius amb ratolí).
 * Cada capa amb [data-depth] es desplaça proporcionalment.
 */
export function useParallax(ref: RefObject<HTMLElement | null>, strength = 14) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return;
    const layers = Array.from(el.querySelectorAll<HTMLElement>('[data-depth]'));
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      for (const l of layers) {
        const d = Number(l.dataset.depth);
        l.style.translate = `${(-cx * d * strength).toFixed(2)}px ${(-cy * d * strength * 0.5).toFixed(2)}px`;
      }
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(tick);
      else raf = 0;
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [ref, strength]);
}
