import type { LevelFilter } from "@/types/level-filter";
import type { Skill } from "@/types/skill";

export const LEVELS: LevelFilter[] = ["All", "Expert", "Advanced", "Intermediate"];

/** One meter segment per year of experience, up to the 9+ cap */
export const METER_SEGMENTS = 9;

export const segmentTone: Record<Skill["level"], string> = {
  Expert: "bg-signal",
  Advanced: "bg-trace",
  Intermediate: "bg-meter-mid",
};

export const legend: { level: Skill["level"]; tone: string }[] = [
  { level: "Expert", tone: segmentTone.Expert },
  { level: "Advanced", tone: segmentTone.Advanced },
  { level: "Intermediate", tone: segmentTone.Intermediate },
];
