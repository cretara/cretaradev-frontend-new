import { METER_SEGMENTS } from "@/components/Skills/SkillsExplorer.constants";
import type { LevelFilter } from "@/types/level-filter";
import type { Skill } from "@/types/skill";
import type { SkillCategory } from "@/types/skill-category";

/** Categories narrowed to the skills of one level, numbered `<section>.<n>`; empty categories drop out */
export const filterCategories = (categories: SkillCategory[], filter: LevelFilter, sectionIndex: string) =>
  categories
    .map((category, index) => ({
      ...category,
      code: `${sectionIndex}.${index + 1}`,
      skills: category.skills.filter((skill) => filter === "All" || skill.level === filter),
    }))
    .filter((category) => category.skills.length > 0);

export const countSkills = (categories: { skills: Skill[] }[]) =>
  categories.reduce((total, category) => total + category.skills.length, 0);

/** "5" or "9+" */
export const formatYears = (skill: Skill) => `${skill.years}${skill.orMore ? "+" : ""}`;

/** Spoken form of the level and years, for screen readers */
export const describeSkill = (skill: Skill) =>
  `${skill.level} level, ${skill.years}${skill.orMore ? " or more" : ""} years`;

/** How many meter segments to light for a skill */
export const getFilledSegments = (skill: Skill) => Math.min(skill.years, METER_SEGMENTS);
