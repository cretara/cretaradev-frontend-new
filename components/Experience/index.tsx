import SectionLabel from "@/components/Common/SectionLabel";
import {
  experiences,
  EXPERIENCE_SECTION_INDEX,
  EXPERIENCE_SECTION_LABEL,
} from "@/components/Experience/Experience.constants";
import { getExperienceKey, isCurrentRole } from "@/components/Experience/Experience.utils";
import ExperienceItem from "@/components/Experience/ExperienceItem";

const Experience = () => {
  return (
    <section id="experience" className="pt-40">
      <SectionLabel index={EXPERIENCE_SECTION_INDEX} label={EXPERIENCE_SECTION_LABEL} />
      <h2 className="mt-4 max-w-4xl text-headline">
        {experiences.length} roles, one direction: up the stack.
      </h2>
      <p className="mt-6 max-w-2xl text-body text-muted">
        Over 19 years of progressive experience in software development, from
        junior developer to tech lead and architect.
      </p>

      {/* Each role is a node on the page spine; the first (current) one is live */}
      <ol className="mt-14 border-t border-line">
        {experiences.map((entry, index) => (
          <ExperienceItem key={getExperienceKey(entry)} entry={entry} current={isCurrentRole(index)} />
        ))}
      </ol>
    </section>
  );
};

export default Experience;
