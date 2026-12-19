import { skillCategories } from "@/app/constants/skill-categories";
import SectionLabel from "@/components/Common/SectionLabel";
import SkillsExplorer from "@/components/Skills/SkillsExplorer";

const SECTION_INDEX = "03";
const Skills = () => {
  return (
    <section id="skills" className="pt-40">
      <SectionLabel index={SECTION_INDEX} label="Expertise" />
      <h2 className="mt-4 max-w-4xl text-headline">Measured in years, not buzzwords.</h2>
      <p className="mt-6 max-w-2xl text-body text-muted">
        The technologies and methodologies I work with, with my level and years
        of experience in each.
      </p>
      <SkillsExplorer categories={skillCategories} sectionIndex={SECTION_INDEX} />
    </section>
  );
};

export default Skills;
