import { legend, LEVELS } from "@/components/Skills/SkillsExplorer.constants";
import type { LevelFilter } from "@/types/level-filter";

type SkillsFilterProps = {
  filter: LevelFilter;
  onChange: (level: LevelFilter) => void;
};

/** The meter legend and the level filter buttons above the skill grid */
const SkillsFilter = ({ filter, onChange }: SkillsFilterProps) => (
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
            onClick={() => onChange(level)}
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
);

export default SkillsFilter;
