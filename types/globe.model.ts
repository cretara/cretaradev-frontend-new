/** A skill placed on the globe; angles are in radians */
export interface GlobePoint {
  id: string;
  name: string;
  category: string;
  latitude: number;
  longitude: number;
}

/** What drives the globe's movement */
export interface GlobeMotion {
  points: GlobePoint[];
  /** Longitude to turn to the front, or null to spin freely */
  focus: number | null;
  onScreen: boolean;
  paused: boolean;
  reduced: boolean;
}

/** COBE colours for one theme */
export interface GlobePalette {
  dark: number;
  mapBrightness: number;
  baseColor: [number, number, number];
  glowColor: [number, number, number];
}
