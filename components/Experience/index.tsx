import SectionLabel from "@/components/Common/SectionLabel";
import { experiences } from "@/components/Experience/data";

const Experience = () => {
  return (
    <section id="experience" className="pt-40">
      <SectionLabel index="02" label="Work" />
      <h2 className="mt-4 max-w-4xl text-headline">
        {experiences.length} roles, one direction: up the stack.
      </h2>
      <p className="mt-6 max-w-2xl text-body text-muted">
        Over 19 years of progressive experience in software development, from
        junior developer to tech lead and architect.
      </p>

      {/* Each role is a node on the page spine; the first (current) one is live */}
      <ol className="mt-14 border-t border-line">
        {experiences.map((entry, index) => {
          const current = index === 0;
          return (
            <li
              key={`${entry.year}-${entry.company}`}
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
        })}
      </ol>
    </section>
  );
};

export default Experience;
