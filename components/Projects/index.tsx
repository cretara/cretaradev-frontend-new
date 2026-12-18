import Link from "next/link";
import SectionLabel from "@/components/Common/SectionLabel";
import { projects } from "@/components/Projects/data";
import { toTestId } from "@/lib/testId";

const Projects = () => {
  return (
    <section id="projects" className="pt-40">
      <SectionLabel index="04" label="Projects" />
      <h2 className="mt-4 max-w-4xl text-headline">Systems people actually use.</h2>
      <p className="mt-6 max-w-2xl text-body text-muted">
        A selection of the systems I have designed and built in healthcare and
        public administration.
      </p>

      {/* Bento: the first and last cards span two columns, so seven cards fill three rows */}
      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        {projects.map((project, index) => {
          const wide = index === 0 || index === projects.length - 1;
          return (
            <article
              key={project.id}
              data-testid={`project-card-${toTestId(project.title)}`}
              className={`panel panel-probe relative flex min-h-65 flex-col justify-between gap-10 rounded-card p-7 ${
                wide ? "lg:col-span-2" : ""
              }`}
            >
              <p className="label-mono flex justify-between text-faint">
                <span>
                  04.{index + 1} · {project.category}
                </span>
                {project.link && <span aria-hidden="true">↗</span>}
              </p>
              <div>
                <h3 className={`font-semibold tracking-tight ${wide ? "text-3xl" : "text-2xl"}`}>
                  {project.link ? (
                    <Link
                      href={project.link}
                      data-testid={`project-link-${toTestId(project.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title}`}
                      className="after:absolute after:inset-0 after:rounded-card"
                    >
                      {project.title}
                    </Link>
                  ) : (
                    project.title
                  )}
                </h3>
                <p className={`mt-2 leading-relaxed text-muted ${wide ? "max-w-xl" : ""}`}>
                  {project.description}
                </p>
                {project.technologies.length > 0 && (
                  <p className="mt-4 font-mono text-xs text-faint">
                    {project.technologies.join(" · ")}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
