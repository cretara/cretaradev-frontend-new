import SkillItem from "@/components/Skills/SkillItem";
import { toTestId } from "@/lib/testId";
import type { SkillCategory } from "@/types/skill-category";

type SkillCategoryCardProps = { category: SkillCategory; code: string };

/** A card with the skills of one category */
const SkillCategoryCard = ({ category, code }: SkillCategoryCardProps) => (
  <div
    data-testid={`skill-category-${toTestId(category.title)}`}
    className="panel panel-probe rounded-2xl p-6"
  >
    <p className="label-mono text-faint">{code}</p>
    <h3 className="mt-2 text-lg font-semibold">{category.title}</h3>
    <ul className="mt-5 flex flex-col gap-3.5">
      {category.skills.map((skill) => (
        <SkillItem key={skill.name} skill={skill} />
      ))}
    </ul>
  </div>
);

export default SkillCategoryCard;
