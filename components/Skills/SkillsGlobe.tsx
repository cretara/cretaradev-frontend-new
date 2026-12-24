"use client";

import { useMemo, useState } from "react";
import { usePrefersReducedMotion } from "@/components/Hero/RoleTypewriter.utils";
import { GLOBE_CATEGORIES_LABEL, GLOBE_PAUSE_LABEL } from "@/components/Skills/SkillsGlobe.constants";
import { buildGlobePoints, categoryLongitude, LazyGlobeStage, useOnScreen } from "@/components/Skills/SkillsGlobe.utils";
import { toTestId } from "@/lib/testId";
import type { SkillCategory } from "@/types/skill-category";

type SkillsGlobeProps = { categories: SkillCategory[] };

/** A turning globe of skill names, loaded once on screen, with a button per category */
const SkillsGlobe = ({ categories }: SkillsGlobeProps) => {
  const [picked, setPicked] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const { ref, onScreen, seen } = useOnScreen();
  const points = useMemo(() => buildGlobePoints(categories), [categories]);
  const index = categories.findIndex((category) => category.title === picked);
  const focus = index < 0 ? null : categoryLongitude(index, categories.length);

  return (
    <div className="mt-10 grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div ref={ref} data-testid="skills-globe" className="relative mx-auto aspect-square w-full max-w-lg overflow-hidden">
        {seen && (
          <LazyGlobeStage
            points={points}
            picked={picked}
            focus={focus}
            onScreen={onScreen}
            paused={paused}
            reduced={reduced}
          />
        )}
      </div>
      <div className="flex flex-col items-center gap-4 lg:items-start">
        <div role="group" aria-label={GLOBE_CATEGORIES_LABEL} className="flex flex-wrap justify-center gap-2 lg:justify-start">
          {categories.map((category) => {
            const pressed = picked === category.title;
            return (
              <button
                key={category.title}
                type="button"
                data-testid={`globe-category-${toTestId(category.title)}`}
                aria-pressed={pressed}
                onClick={() => setPicked(pressed ? null : category.title)}
                className={`min-h-11 cursor-pointer rounded-full border border-line px-4 text-sm font-medium ${
                  pressed ? "bg-ink text-on-ink" : "text-muted hover:text-ink"
                }`}
              >
                {category.title}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          data-testid="skills-globe-toggle"
          aria-label={GLOBE_PAUSE_LABEL}
          aria-pressed={paused}
          className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-line-strong text-muted hover:border-probe hover:text-ink motion-reduce:hidden"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M7 4l13 8-13 8z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}
          </svg>
        </button>
      </div>
    </div>
  );
};

export default SkillsGlobe;
