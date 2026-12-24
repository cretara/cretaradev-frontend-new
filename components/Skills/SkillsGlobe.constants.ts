import type { GlobePalette } from "@/types/globe.model";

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

export const MAX_PIXEL_RATIO = 2;
/** Stages narrower than this, in CSS pixels, get fewer map dots */
export const SMALL_STAGE_PX = 400;
export const MAP_SAMPLES = 16000;
export const SMALL_MAP_SAMPLES = 8000;
/** COBE settings that depend on neither the size nor the theme */
export const GLOBE_OPTIONS = {
  phi: 0,
  theta: 0,
  diffuse: 1.2,
  markerColor: [0.3, 0.45, 0.85] as [number, number, number],
  markers: [],
};
/** The fade in when the globe is first scrolled to */
export const GLOBE_ENTRY = { autoAlpha: 0, scale: 0.85, duration: 0.8 };
export const GLOBE_ENTRY_START = "top 90%";

/** COBE colours, per theme */
export const GLOBE_PALETTES = {
  light: { dark: 0, mapBrightness: 6, baseColor: [1, 1, 1], glowColor: [0.93, 0.94, 0.98] },
  dark: { dark: 1, mapBrightness: 5, baseColor: [0.3, 0.33, 0.55], glowColor: [0.08, 0.1, 0.22] },
} satisfies Record<string, GlobePalette>;
