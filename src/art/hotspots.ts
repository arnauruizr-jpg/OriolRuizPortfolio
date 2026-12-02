/** Coordinates in the 1600×1000 frame of the painted scenes. */
export const HALL_DOORS = {
  habitacio: [[147, 287], [407, 287], [407, 811], [147, 811]],
  despatx: [[591, 224], [993, 224], [993, 811], [591, 811]],
  jardi: [[1196, 277], [1557, 277], [1557, 811], [1196, 811]],
} as const;

export const BEDROOM_HOTSPOTS = {
  shelf: { x: 1345, y: 205, w: 155, h: 190 },
  notebook: { x: 1440, y: 795, w: 160, h: 100 },
};
