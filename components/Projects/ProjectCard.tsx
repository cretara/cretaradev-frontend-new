import Link from "next/link";
import { PROJECTS_SECTION_INDEX } from "@/components/Projects/Projects.constants";
import { toTestId } from "@/lib/testId";
import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
  /** 0-based place in the list, shown as 04.<n> */
  index: number;
  wide: boolean;
};

/** A bento card: category, title (a stretched link when the project has one), description and stack */
const ProjectCard = ({ project, index, wide }: ProjectCardProps) => (
  <article
    data-testid={`project-card-${toTestId(project.title)}`}
    className={`panel panel-probe relative flex min-h-65 flex-col justify-between gap-10 rounded-card p-7 ${
      wide ? "lg:col-span-2" : ""
    }`}
  >
    <p className="label-mono flex justify-between text-faint">
      <span>
        {PROJECTS_SECTION_INDEX}.{index + 1} · {project.category}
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
      <p className={`mt-2 leading-relaxed text-muted ${wide ? "max-w-xl" : ""}`}>{project.description}</p>
      {project.technologies.length > 0 && (
        <p className="mt-4 font-mono text-xs text-faint">{project.technologies.join(" · ")}</p>
      )}
    </div>
  </article>
);

export default ProjectCard;
