/** Coordinates in the 1600×1000 frame of the baked scene images. */
export const HALL_DOORS = {
  habitacio: [[300, 258], [526, 258], [526, 734], [300, 734]],
  despatx: [[575, 150], [1022, 150], [1022, 736], [575, 736]],
  jardi: [[1090, 238], [1353, 238], [1353, 734], [1090, 734]],
} as const;

export const BEDROOM_HOTSPOTS = {
  shelf: { x: 672, y: 212, w: 126, h: 100 },
  notebook: { x: 1146, y: 572, w: 166, h: 66 },
};
