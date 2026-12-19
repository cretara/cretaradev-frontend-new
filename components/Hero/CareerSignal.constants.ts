import type { Milestone } from "@/types/milestone";

export const WIDTH = 1280;
export const HEIGHT = 224;
export const AXIS_Y = 205;
/** y of each scope level, from the start (0) up to now */
export const LEVEL_Y = [180, 150, 120, 95, 70, 45];
/** Horizontal run of one step's S-curve */
export const RISE = 16;

/**
 * Milestones of the career signal. `at` is a fractional year taken from the
 * matching entry in Experience.constants.ts (or the degree).
 */
export const milestones: Milestone[] = [
  { at: 2007.4, level: 0, label: "2007 · BIC Engineering" },
  { at: 2008.5, level: 1, label: "2008 · Regione Abruzzo" },
  { at: 2016.8, level: 2, label: "2016 · Engineering" },
  { at: 2019.45, level: 3, label: "2019 · LVIIIER" },
  { at: 2023.45, level: 3, label: "2023 · SCAI", labelBelow: true },
  { at: 2024.7, level: 4, label: "2024 · DXC - customer BMW" },
  { at: 2026.7, level: 5, label: "2026 · DXC - customer MIMIT" },
];

export const signalAxis = { from: 2007, to: 2028.5, ticks: [2008, 2012, 2016, 2020, 2024, 2028] };
