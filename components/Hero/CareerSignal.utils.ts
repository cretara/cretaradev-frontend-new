import {
  LEVEL_Y,
  milestones,
  RISE,
  signalAxis,
  WIDTH,
} from "@/components/Hero/CareerSignal.constants";

const round = (value: number) => Math.round(value * 10) / 10;

/** Horizontal position of a fractional year on the axis */
export const xOf = (year: number) =>
  round(((year - signalAxis.from) / (signalAxis.to - signalAxis.from)) * WIDTH);

/** Where the live point sits: now as a fractional year, never before the last step */
export const getSignalNow = (date = new Date()) => {
  const startOfYear = Date.UTC(date.getUTCFullYear(), 0, 1);
  const yearLength = Date.UTC(date.getUTCFullYear() + 1, 0, 1) - startOfYear;
  return Math.max(
    date.getUTCFullYear() + (date.getTime() - startOfYear) / yearLength,
    milestones[milestones.length - 1].at,
  );
};

/** The trace: flat runs joined by an S-curve at every change of level, up to `now` */
export const buildPath = (now: number) => {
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
  return `${d}H${xOf(now)}`;
};

/** Every year on the axis, one per tick mark */
export const getAxisYears = () =>
  Array.from(
    { length: Math.floor(signalAxis.to) - signalAxis.from + 1 },
    (_, index) => signalAxis.from + index,
  );

export const describeSignal = () =>
  `Career signal from ${signalAxis.from} to today, stepping up in scope: ${milestones
    .map((milestone) => milestone.label.replace(" · ", " "))
    .join(", ")}.`;
