import { METER_SEGMENTS, segmentTone } from "@/components/Skills/SkillsExplorer.constants";
import { describeSkill, formatYears, getFilledSegments } from "@/components/Skills/SkillsExplorer.utils";
import { toTestId } from "@/lib/testId";
import type { Skill } from "@/types/skill";

type SkillItemProps = { skill: Skill };

/** One skill: its name, level and years, and a meter with a segment per year */
const SkillItem = ({ skill }: SkillItemProps) => {
  const filled = getFilledSegments(skill);
  return (
    <li data-testid={`skill-item-${toTestId(skill.name)}`}>
      <div className="flex justify-between gap-3 text-sm leading-5">
        <span className="min-w-0">{skill.name}</span>
        <span aria-hidden="true" className="font-mono text-xs leading-5 whitespace-nowrap text-muted">
          {skill.level} · {formatYears(skill)} y
        </span>
        <span className="sr-only">{describeSkill(skill)}</span>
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
};

export default SkillItem;
