export const GLOBE_PAUSE_LABEL = "Pause globe animation";
export const GLOBE_CATEGORIES_LABEL = "Show a category on the globe";

/** How far from the equator the names spread */
export const MAX_LATITUDE = Math.PI / 3;
/** Sideways zigzag inside a category, so neighbouring names do not stack */
export const LONGITUDE_JITTER = Math.PI / 15;
/** Label orbit radius, as a share of the stage width */
export const LABEL_RADIUS = 0.42;
/** Names deeper than this (1 is nearest, -1 farthest) are hidden behind the globe */
export const MIN_VISIBLE_DEPTH = 0.2;
/** Radians per millisecond */
export const SPIN_SPEED = 0.00018;
export const TURN_SECONDS = 1;

/** COBE colours, per theme */
export const GLOBE_PALETTES = {
  light: { dark: 0, mapBrightness: 6, baseColor: [1, 1, 1], glowColor: [0.93, 0.94, 0.98] },
  dark: { dark: 1, mapBrightness: 5, baseColor: [0.3, 0.33, 0.55], glowColor: [0.08, 0.1, 0.22] },
} satisfies Record<string, { dark: number; mapBrightness: number; baseColor: [number, number, number]; glowColor: [number, number, number] }>;
