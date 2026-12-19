import CareerSignalAxis from "@/components/Hero/CareerSignalAxis";
import CareerSignalMilestones from "@/components/Hero/CareerSignalMilestones";
import { HEIGHT, LEVEL_Y, milestones, WIDTH } from "@/components/Hero/CareerSignal.constants";
import { buildPath, describeSignal, getSignalNow, xOf } from "@/components/Hero/CareerSignal.utils";
import { useSvgId } from "@/lib/useSvgId";

/**
 * The hero's career signal: one trace stepping up in scope from the degree to
 * today, drawn once on load. Static SVG, rendered on the server.
 */
const CareerSignal = () => {
  // Unique ids per instance, so a second signal on a page keeps its own gradient and filter
  const gradientId = useSvgId("career-signal");
  const glowId = useSvgId("career-signal-glow");
  const now = getSignalNow();
  const path = buildPath(now);
  const nowX = xOf(now);
  const nowY = LEVEL_Y[milestones[milestones.length - 1].level];

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={describeSignal()}
      className="block h-auto w-full overflow-visible font-mono"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2={WIDTH} y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: "var(--trace)", stopOpacity: 0.3 }} />
          <stop offset="0.6" style={{ stopColor: "var(--trace)" }} />
          <stop offset="0.93" style={{ stopColor: "var(--signal)" }} />
        </linearGradient>
        <filter id={glowId} x="-5%" y="-60%" width="110%" height="220%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      <CareerSignalAxis />

      <path
        d={`M${nowX} ${nowY}H${WIDTH}`}
        strokeWidth="1.5"
        strokeDasharray="2 6"
        className="stroke-line-strong"
      />
      <path
        d={path}
        stroke={`url(#${gradientId})`}
        strokeWidth="6"
        fill="none"
        opacity="0.5"
        filter={`url(#${glowId})`}
        className="trace-draw"
      />
      <path
        d={path}
        stroke={`url(#${gradientId})`}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        className="trace-draw"
      />

      <CareerSignalMilestones />

      <circle cx={nowX} cy={nowY} r="10" opacity="0.2" className="ping fill-signal" />
      <circle cx={nowX} cy={nowY} r="4.5" className="fill-signal" />
      <text x={nowX + 8} y={nowY + 21} fontSize="11" className="fill-signal">
        NOW
      </text>
    </svg>
  );
};

export default CareerSignal;
