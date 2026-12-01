/** Coordinates in the 1600×1000 frame of the scene photographs. */
export const HALL_DOORS = {
  habitacio: [[95, 322], [352, 322], [352, 837], [95, 837]],
  despatx: [[618, 250], [987, 250], [987, 834], [618, 834]],
  jardi: [[1232, 324], [1521, 324], [1521, 834], [1232, 834]],
} as const;

export const BEDROOM_HOTSPOTS = {
  shelf: { x: 1245, y: 324, w: 270, h: 122 },
  notebook: { x: 1344, y: 723, w: 228, h: 90 },
};
