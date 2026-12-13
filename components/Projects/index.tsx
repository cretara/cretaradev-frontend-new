import { projects } from "@/components/Projects/data";
import { toTestId } from "@/lib/testId";
import Link from "next/link";

const Projects = () => {
  return (
    <section id="projects" className="py-16 md:py-20 lg:py-28">
      <div className="container">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="mx-auto mb-12 max-w-127.5 text-center lg:mb-20">
              <span className="mb-2 block text-lg font-semibold text-black dark:text-white">
                My Work
              </span>
              <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl md:text-[40px]">
                Featured Projects
              </h2>
              <p className="text-base font-medium leading-relaxed text-gray-600 dark:text-gray-300">
                A selection of the systems I have designed and built in
                healthcare and public administration.
              </p>
            </div>
          </div>
        </div>

        <div className="-mx-4 flex flex-wrap">
          {projects.map((project) => (
            <div key={project.id} className="flex w-full px-4 md:w-1/2 lg:w-1/3">
              <article
                data-testid={`project-card-${toTestId(project.title)}`}
                className="wow fadeInUp mb-8 flex w-full flex-col rounded-md bg-white p-8 shadow-two duration-300 hover:shadow-one dark:bg-gray-800 dark:shadow-three lg:px-5 xl:px-8"
                data-wow-delay=".1s"
              >
                <span className="mb-4 self-start rounded bg-primary px-3 py-1 text-xs font-medium text-white">
                  {project.category}
                </span>
                <h3 className="mb-3 text-xl font-bold text-black dark:text-white">
                  {project.title}
                </h3>
                <p className="mb-4 text-base font-medium leading-relaxed text-gray-600 dark:text-gray-300">
                  {project.description}
                </p>
                <ul className="mb-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-800 dark:bg-gray-700 dark:text-white"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
                {project.link && (
                  <Link
                    href={project.link}
                    data-testid={`project-link-${toTestId(project.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title}`}
                    className="mt-auto self-start text-sm font-semibold text-black underline underline-offset-4 dark:text-white"
                  >
                    Visit site
                  </Link>
                )}
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
