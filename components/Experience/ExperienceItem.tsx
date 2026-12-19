import type { Exp } from "@/types/exp";

type ExperienceItemProps = {
  entry: Exp;
  /** The current role is lit: its node on the spine is live */
  current: boolean;
};

/** One role on the timeline: when, what, where and the stack it used */
const ExperienceItem = ({ entry, current }: ExperienceItemProps) => (
  <li
    data-testid="experience-item"
    className="relative grid gap-4 border-b border-line py-7 lg:grid-cols-[12.5rem_minmax(0,1fr)_21.25rem] lg:gap-10"
  >
    <span aria-hidden="true" className={`node top-9.5 ${current ? "node-live" : ""}`} />
    <p
      data-testid="experience-year"
      className={`font-mono text-sm leading-5 ${current ? "text-signal" : "text-muted"}`}
    >
      {entry.year}
    </p>
    <div>
      <h3 data-testid="experience-title" className="text-xl font-semibold">
        {entry.title}
      </h3>
      <p data-testid="experience-company" className="mt-1 text-sm leading-6 text-muted">
        {entry.company}
      </p>
      <p data-testid="experience-description" className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
        {entry.description}
      </p>
    </div>
    <ul className="flex flex-wrap content-start gap-2">
      {entry.technologies.map((technology) => (
        <li
          key={technology}
          data-testid="experience-tech"
          className="rounded-full border border-line-strong px-2.5 py-1 font-mono text-xs text-muted"
        >
          {technology}
        </li>
      ))}
    </ul>
  </li>
);

export default ExperienceItem;
