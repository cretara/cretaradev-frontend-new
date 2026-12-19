"use client";
import { useState } from "react";
import SkillCategoryCard from "@/components/Skills/SkillCategoryCard";
import SkillsFilter from "@/components/Skills/SkillsFilter";
import { countSkills, filterCategories } from "@/components/Skills/SkillsExplorer.utils";
import type { LevelFilter } from "@/types/level-filter";
import type { SkillCategory } from "@/types/skill-category";

type SkillsExplorerProps = { categories: SkillCategory[]; sectionIndex: string };

const SkillsExplorer = ({ categories, sectionIndex }: SkillsExplorerProps) => {
  const [filter, setFilter] = useState<LevelFilter>("All");
  const shown = filterCategories(categories, filter, sectionIndex);

  return (
    <>
      <p aria-live="polite" className="sr-only">
        {countSkills(shown)} skills shown
      </p>
      <SkillsFilter filter={filter} onChange={setFilter} />
      <div className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(17.5rem,1fr))] gap-4">
        {shown.map((category) => (
          <SkillCategoryCard key={category.title} category={category} code={category.code} />
        ))}
      </div>
    </>
  );
};

export default SkillsExplorer;
