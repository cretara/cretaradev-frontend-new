import { useId } from "react";
import { milestones, signalAxis, signalNow } from "@/components/Hero/data";

const WIDTH = 1280;
const HEIGHT = 224;
const AXIS_Y = 205;
/** y of each scope level, from the start (0) up to now */
const LEVEL_Y = [180, 150, 120, 95, 70, 45];
/** Horizontal run of one step's S-curve */
const RISE = 16;

const round = (value: number) => Math.round(value * 10) / 10;
const xOf = (year: number) =>
  round(((year - signalAxis.from) / (signalAxis.to - signalAxis.from)) * WIDTH);

const buildPath = () => {
  let level = milestones[0].level;
  let d = `M0 ${LEVEL_Y[level]}`;
  for (const milestone of milestones.slice(1)) {
    if (milestone.level === level) continue;
    const x = xOf(milestone.at);
    const from = LEVEL_Y[level];
    const to = LEVEL_Y[milestone.level];
    d += `H${round(x - RISE)}C${round(x - RISE / 2)} ${from} ${round(x - RISE / 2)} ${to} ${x} ${to}`;
    level = milestone.level;
  }
  return `${d}H${xOf(signalNow)}`;
};

const years = Array.from(
  { length: Math.floor(signalAxis.to) - signalAxis.from + 1 },
  (_, index) => signalAxis.from + index,
);

/**
 * The hero's career signal: one trace stepping up in scope from the degree to
 * today, drawn once on load. Static SVG, rendered on the server.
 */
const CareerSignal = () => {
  // Unique ids per instance, so a second signal on a page keeps its own gradient and filter
  const uid = useId().replaceAll(/\W/g, "");
  const gradientId = `career-signal-${uid}`;
  const glowId = `career-signal-glow-${uid}`;
  const path = buildPath();
  const last = milestones[milestones.length - 1];
  const nowX = xOf(signalNow);
  const nowY = LEVEL_Y[last.level];
  const description = `Career signal from ${signalAxis.from} to today, stepping up in scope: ${milestones
    .map((milestone) => milestone.label.replace(" · ", " "))
    .join(", ")}.`;

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={description}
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

      <line x1="0" y1={AXIS_Y} x2={WIDTH} y2={AXIS_Y} className="stroke-line-strong" />
      <path
        d={years.map((year) => `M${xOf(year)} ${AXIS_Y - 4}V${AXIS_Y}`).join("")}
        className="stroke-line-strong"
      />
      <g fontSize="11" textAnchor="middle" className="fill-faint">
        {signalAxis.ticks.map((tick, index) => (
          <text
            key={tick}
            x={xOf(tick)}
            y={HEIGHT - 2}
            opacity={index === signalAxis.ticks.length - 1 ? 0.6 : 1}
          >
            {tick}
          </text>
        ))}
      </g>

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

      <circle cx={nowX} cy={nowY} r="10" opacity="0.2" className="ping fill-signal" />
      <circle cx={nowX} cy={nowY} r="4.5" className="fill-signal" />
      <text x={nowX + 8} y={nowY + 21} fontSize="11" className="fill-signal">
        NOW
      </text>
    </svg>
  );
};

export default CareerSignal;
