import { skillCategories } from "@/app/constants/skill-categories";
import SectionLabel from "@/components/Common/SectionLabel";
import { SKILLS_SECTION_INDEX, SKILLS_SECTION_LABEL } from "@/components/Skills/Skills.constants";
import SkillsExplorer from "@/components/Skills/SkillsExplorer";

const Skills = () => {
  return (
    <section id="skills" className="pt-40">
      <SectionLabel index={SKILLS_SECTION_INDEX} label={SKILLS_SECTION_LABEL} />
      <h2 className="mt-4 max-w-4xl text-headline">Measured in years, not buzzwords.</h2>
      <p className="mt-6 max-w-2xl text-body text-muted">
        The technologies and methodologies I work with, with my level and years
        of experience in each.
      </p>
      <SkillsExplorer categories={skillCategories} sectionIndex={SKILLS_SECTION_INDEX} />
    </section>
  );
};

export default Skills;
