/** Which role the hero typewriter is on, how much of it shows, and its direction */
export interface TypewriterState {
  roleIndex: number;
  length: number;
  deleting: boolean;
}
