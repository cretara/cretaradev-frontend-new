"use client";
import { useState } from "react";
import type { SkillCategory } from "@/types/skill-category";
import type { Skill } from "@/types/skill";
import { toTestId } from "@/lib/testId";

const LEVELS = ["All", "Expert", "Advanced", "Intermediate"] as const;
type LevelFilter = (typeof LEVELS)[number];

/** One meter segment per year of experience, up to the 9+ cap */
const METER_SEGMENTS = 9;

const segmentTone: Record<Skill["level"], string> = {
  Expert: "bg-signal",
  Advanced: "bg-trace",
  Intermediate: "bg-meter-mid",
};

const legend: { level: Skill["level"]; tone: string }[] = [
  { level: "Expert", tone: segmentTone.Expert },
  { level: "Advanced", tone: segmentTone.Advanced },
  { level: "Intermediate", tone: segmentTone.Intermediate },
];

const SkillsExplorer = ({ categories, sectionIndex }: { categories: SkillCategory[]; sectionIndex: string }) => {
  const [filter, setFilter] = useState<LevelFilter>("All");

  const shown = categories
    .map((category, index) => ({
      ...category,
      code: `${sectionIndex}.${index + 1}`,
      skills: category.skills.filter((skill) => filter === "All" || skill.level === filter),
    }))
    .filter((category) => category.skills.length > 0);

  const skillCount = shown.reduce((total, category) => total + category.skills.length, 0);
  return (
    <>
      <p aria-live="polite" className="sr-only">
        {skillCount} skills shown
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-muted">
          {legend.map((item) => (
            <span key={item.level} className="flex items-center gap-2">
              <span aria-hidden="true" className={`h-1.5 w-3.5 rounded-xs ${item.tone}`} />
              {item.level}
            </span>
          ))}
          <span className="text-faint">1 segment = 1 year · 9+ max</span>
        </div>
        <div role="group" aria-label="Filter skills by level" className="flex gap-1 rounded-full border border-line p-1">
          {LEVELS.map((level) => {
            const pressed = filter === level;
            return (
              <button
                key={level}
                type="button"
                aria-pressed={pressed}
                onClick={() => setFilter(level)}
                className={`min-h-11 cursor-pointer rounded-full px-4.5 text-sm font-medium ${
                  pressed ? "bg-ink text-on-ink" : "text-muted hover:text-ink"
                }`}
              >
                {level}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(17.5rem,1fr))] gap-4">
        {shown.map((category) => (
          <div
            key={category.title}
            data-testid={`skill-category-${toTestId(category.title)}`}
            className="panel panel-probe rounded-2xl p-6"
          >
            <p className="label-mono text-faint">{category.code}</p>
            <h3 className="mt-2 text-lg font-semibold">{category.title}</h3>
            <ul className="mt-5 flex flex-col gap-3.5">
              {category.skills.map((skill) => {
                const years = `${skill.years}${skill.orMore ? "+" : ""}`;
                const filled = Math.min(skill.years, METER_SEGMENTS);
                return (
                  <li key={skill.name} data-testid={`skill-item-${toTestId(skill.name)}`}>
                    <div className="flex justify-between gap-3 text-sm leading-5">
                      <span className="min-w-0">{skill.name}</span>
                      <span aria-hidden="true" className="font-mono text-xs leading-5 whitespace-nowrap text-muted">
                        {skill.level} · {years} y
                      </span>
                      <span className="sr-only">
                        {`${skill.level} level, ${skill.years}${skill.orMore ? " or more" : ""} years`}
                      </span>
                    </div>
                    <div aria-hidden="true" className="mt-2 flex gap-0.75">
                      {Array.from({ length: METER_SEGMENTS }, (_, segment) => (
                        <span
                          key={segment}
                          className={`h-1.5 flex-1 rounded-xs ${segment < filled ? segmentTone[skill.level] : "bg-meter-off"}`}
                        />
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
};

export default SkillsExplorer;
