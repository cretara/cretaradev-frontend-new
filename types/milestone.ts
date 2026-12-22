/**
 * A step of the hero's career signal. `at` is a fractional year; `level` is
 * the scope step the signal climbs to there (0 = start, 5 = now).
 */
export interface Milestone {
  at: number;
  level: 0 | 1 | 2 | 3 | 4 | 5;
  label: string;
  /** Draw the label under the line where the next step would cross it */
  labelBelow?: boolean;
}
