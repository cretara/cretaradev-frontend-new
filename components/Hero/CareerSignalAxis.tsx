import { AXIS_Y, HEIGHT, signalAxis, WIDTH } from "@/components/Hero/CareerSignal.constants";
import { getAxisYears, xOf } from "@/components/Hero/CareerSignal.utils";

/** The year axis under the signal: a baseline, a tick per year and a label every few years */
const CareerSignalAxis = () => (
  <>
    <line x1="0" y1={AXIS_Y} x2={WIDTH} y2={AXIS_Y} className="stroke-line-strong" />
    <path
      d={getAxisYears()
        .map((year) => `M${xOf(year)} ${AXIS_Y - 4}V${AXIS_Y}`)
        .join("")}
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
  </>
);

export default CareerSignalAxis;
