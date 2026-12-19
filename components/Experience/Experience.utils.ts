import type { Exp } from "@/types/exp";

/** The list is newest first, so the first entry is the current role */
export const isCurrentRole = (index: number) => index === 0;

export const getExperienceKey = (entry: Exp) => `${entry.year}-${entry.company}`;
