import { LEVEL_Y, milestones } from "@/components/Hero/CareerSignal.constants";
import { xOf } from "@/components/Hero/CareerSignal.utils";

/** A node and a label on the trace for every milestone; the last one reads as current */
const CareerSignalMilestones = () => (
  <>
    {milestones.map((milestone, index) => {
      const x = xOf(milestone.at);
      const y = LEVEL_Y[milestone.level];
      const isLast = index === milestones.length - 1;
      return (
        <g key={milestone.label}>
          <circle cx={x} cy={y} r="4" strokeWidth="1.5" className="fill-ground stroke-trace" />
          <text
            x={x - 4}
            y={milestone.labelBelow ? y + 19 : y - 14}
            fontSize="11"
            className={isLast ? "fill-ink" : "fill-muted"}
          >
            {milestone.label}
          </text>
        </g>
      );
    })}
  </>
);

export default CareerSignalMilestones;
