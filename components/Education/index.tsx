import SectionLabel from "@/components/Common/SectionLabel";
import { degree, languages, learningTopics } from "@/components/Education/data";
import { toTestId } from "@/lib/testId";

const Education = () => {
  return (
    <section id="education" className="pt-40">
      <SectionLabel index="06" label="Education" />
      <h2 className="mt-4 max-w-4xl text-headline">Education &amp; learning.</h2>
      <p className="mt-6 max-w-2xl text-body text-muted">
        My degree, languages and a selection of recent courses.
      </p>

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <article data-testid="education-degree" className="panel panel-probe rounded-card p-7 lg:col-span-2">
          <p className="label-mono text-faint">Degree · {degree.year}</p>
          <h3 className="mt-3 text-3xl leading-tight font-semibold tracking-tight">{degree.title}</h3>
          <p className="mt-2 leading-relaxed text-muted">{degree.school}</p>
        </article>
        <article data-testid="education-languages" className="panel panel-probe rounded-card p-7 lg:col-span-2">
          <h3 className="label-mono text-faint">Languages</h3>
          <ul className="mt-3 flex flex-col gap-1">
            {languages.map((language) => (
              <li key={language.name} className="text-xl font-semibold">
                {language.name}
                <span className="ml-2 text-base font-normal text-muted">{language.level}</span>
              </li>
            ))}
          </ul>
        </article>

        {learningTopics.map((topic) => (
          <article
            key={topic.title}
            data-testid={`learning-${toTestId(topic.title)}`}
            className="panel panel-probe rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold">{topic.title}</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {topic.courses.map((course) => (
                <li key={course.name} className="text-sm leading-5">
                  {course.name}
                  <span className="mt-1 block font-mono text-xs text-faint">{course.date}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Education;
