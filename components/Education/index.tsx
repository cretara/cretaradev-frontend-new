import SectionLabel from "@/components/Common/SectionLabel";
import DegreeCard from "@/components/Education/DegreeCard";
import {
  EDUCATION_SECTION_INDEX,
  EDUCATION_SECTION_LABEL,
  learningTopics,
} from "@/components/Education/Education.constants";
import LanguagesCard from "@/components/Education/LanguagesCard";
import LearningTopicCard from "@/components/Education/LearningTopicCard";

const Education = () => {
  return (
    <section id="education" className="pt-40">
      <SectionLabel index={EDUCATION_SECTION_INDEX} label={EDUCATION_SECTION_LABEL} />
      <h2 className="mt-4 max-w-4xl text-headline">Education &amp; learning.</h2>
      <p className="mt-6 max-w-2xl text-body text-muted">
        My degree, languages and a selection of recent courses.
      </p>

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DegreeCard />
        <LanguagesCard />
        {learningTopics.map((topic) => (
          <LearningTopicCard key={topic.title} topic={topic} />
        ))}
      </div>
    </section>
  );
};

export default Education;
