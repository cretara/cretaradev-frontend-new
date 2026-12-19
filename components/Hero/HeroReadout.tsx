import { getReadout, getReadoutCellPadding } from "@/components/Hero/Hero.utils";

/** Hairlines between the cells are the dl's own color showing through gap-px */
const HeroReadout = () => (
  <dl className="mt-14 grid grid-cols-2 gap-px border-y border-line bg-line lg:grid-cols-4">
    {getReadout().map((item, index) => (
      <div key={item.label} className={`bg-ground py-7 pr-6 ${getReadoutCellPadding(index)}`}>
        <dt className="label-mono text-faint">{item.label}</dt>
        <dd className="mt-2.5 text-5xl font-semibold tracking-tight">
          {item.value}
          <span className="ml-2 text-lg font-normal tracking-normal text-muted">{item.unit}</span>
        </dd>
      </div>
    ))}
  </dl>
);

export default HeroReadout;
