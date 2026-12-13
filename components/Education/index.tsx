import { degree, languages, learningTopics } from "@/components/Education/data";
import { toTestId } from "@/lib/testId";

const cardClasses =
  "wow fadeInUp mb-8 w-full rounded-md bg-white p-8 shadow-two dark:bg-gray-800 dark:shadow-three lg:px-5 xl:px-8";

const Education = () => {
  return (
    <section id="education" className="py-16 md:py-20 lg:py-28">
      <div className="container">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="mx-auto mb-12 max-w-127.5 text-center lg:mb-20">
              <span className="mb-2 block text-lg font-semibold text-black dark:text-white">
                Background
              </span>
              <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl md:text-[40px]">
                Education &amp; Learning
              </h2>
              <p className="text-base font-medium leading-relaxed text-gray-600 dark:text-gray-300">
                My degree, languages and a selection of recent courses.
              </p>
            </div>
          </div>
        </div>

        <div className="-mx-4 flex flex-wrap">
          <div className="flex w-full px-4 md:w-1/2">
            <div data-testid="education-degree" className={cardClasses}>
              <h3 className="mb-3 text-xl font-bold text-black dark:text-white">
                {degree.title}
              </h3>
              <p className="text-base font-medium leading-relaxed text-gray-600 dark:text-gray-300">
                {degree.school}, {degree.year}
              </p>
            </div>
          </div>
          <div className="flex w-full px-4 md:w-1/2">
            <div data-testid="education-languages" className={cardClasses}>
              <h3 className="mb-3 text-xl font-bold text-black dark:text-white">
                Languages
              </h3>
              <ul className="text-base font-medium leading-relaxed text-gray-600 dark:text-gray-300">
                {languages.map((language) => (
                  <li key={language.name}>
                    {language.name}: {language.level}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {learningTopics.map((topic) => (
            <div key={topic.title} className="flex w-full px-4 md:w-1/2">
              <div data-testid={`learning-${toTestId(topic.title)}`} className={cardClasses}>
                <h3 className="mb-4 text-xl font-bold text-black dark:text-white">
                  {topic.title}
                </h3>
                <ul className="space-y-3">
                  {topic.courses.map((course) => (
                    <li key={course.name} className="text-base font-medium leading-relaxed text-gray-600 dark:text-gray-300">
                      {course.name}
                      <span className="block text-sm">{course.date}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
