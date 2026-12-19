/**
 * Milestones of the career signal in the hero. `at` is a fractional year taken
 * from the matching entry in components/Experience/data.ts (or the degree);
 * `level` is the scope step the signal climbs to there (0 = start, 6 = now).
 */
export type Milestone = {
  at: number;
  level: number;
  label: string;
  /** Draw the label under the line where the next step would cross it */
  labelBelow?: boolean;
};

export const milestones: Milestone[] = [
  { at: 2007.4, level: 0, label: "2007 · B.Eng." },
  { at: 2008.5, level: 1, label: "2008 · ARIT Abruzzo" },
  { at: 2016.8, level: 2, label: "2016 · Engineering" },
  { at: 2019.45, level: 3, label: "2019 · LVIIIER" },
  { at: 2023.45, level: 3, label: "2023 · SCAI", labelBelow: true },
  { at: 2024.7, level: 4, label: "2024 · BMW" },
  { at: 2026.7, level: 5, label: "2026 · MIMIT" },
];

/** Where the live point sits: today, on the last step */
export const signalNow = 2026.96;

export const signalAxis = { from: 2007, to: 2028.5, ticks: [2008, 2012, 2016, 2020, 2024, 2028] };
