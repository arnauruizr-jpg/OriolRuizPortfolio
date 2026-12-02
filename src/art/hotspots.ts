/** Coordinates in the 1600×1000 frame of the painted scenes. */
/** Arcs de les portes del rebedor, mesurats sobre la pintura: costats rectes i volta el·líptica. */
const ARCH = (x0: number, x1: number, cy: number, ry: number, bottom = 811, steps = 24): [number, number][] => {
  const cx = (x0 + x1) / 2, rx = (x1 - x0) / 2;
  const top: [number, number][] = Array.from({ length: steps + 1 }, (_, i) => {
    const a = Math.PI - (i / steps) * Math.PI;
    return [Math.round(cx + rx * Math.cos(a)), Math.round(cy - ry * Math.sin(a))];
  });
  return [[x0, bottom], ...top, [x1, bottom]];
};
export const HALL_DOORS = {
  habitacio: ARCH(146, 410, 410, 125),
  despatx: ARCH(589, 999, 372, 152),
  jardi: ARCH(1194, 1561, 408, 134),
};
export const hallDoorPath = (pts: readonly (readonly [number, number])[], closed = true) =>
  'M' + pts.map(([x, y]) => `${x} ${y}`).join(' L') + (closed ? ' Z' : '');

export const BEDROOM_HOTSPOTS = {
  shelf: { x: 1345, y: 205, w: 155, h: 190 },
  notebook: { x: 1440, y: 795, w: 160, h: 100 },
};
