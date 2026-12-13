import { skillCategories } from "@/app/constants/skill-categories";
import { toTestId } from "@/lib/testId";

const Skills = () => {
  return (
    <section id="skills" className="py-16 md:py-20 lg:py-28">
      <div className="container">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="mx-auto mb-12 max-w-127.5 text-center lg:mb-20">
              <span className="mb-2 block text-lg font-semibold text-black dark:text-white">
                Technical Expertise
              </span>
              <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl md:text-[40px]">
                Skills &amp; Technologies
              </h2>
              <p className="text-base font-medium leading-relaxed text-gray-600 dark:text-gray-300">
                The technologies and methodologies I work with, with my level
                and years of experience in each.
              </p>
            </div>
          </div>
        </div>

        <div className="-mx-4 flex flex-wrap">
          {skillCategories.map((category) => (
            <div key={category.title} className="w-full px-4 md:w-1/2">
              <div
                data-testid={`skill-category-${toTestId(category.title)}`}
                className="wow fadeInUp mb-10 rounded-md bg-white p-8 shadow-two duration-300 hover:shadow-one dark:bg-gray-800 dark:shadow-three dark:hover:shadow-gray-dark lg:px-5 xl:px-8"
                data-wow-delay=".1s"
              >
                <h3 className="mb-6 text-xl font-bold text-black dark:text-white">
                  {category.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      data-testid={`skill-item-${toTestId(skill.name)}`}
                      className="rounded bg-gray-100 px-3 py-2 text-sm font-medium text-gray-800 dark:bg-gray-700 dark:text-white"
                    >
                      {skill.name}
                      <span aria-hidden="true" className="ml-2 text-xs text-gray-600 dark:text-gray-300">
                        {skill.level} · {skill.years}
                        {skill.orMore && "+"} y
                      </span>
                      <span className="sr-only">
                        , {skill.level} level, {skill.years}
                        {skill.orMore && " or more"} years
                      </span>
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

export default Skills;
