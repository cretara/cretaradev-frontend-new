import SectionLabel from "@/components/Common/SectionLabel";
import ProjectCard from "@/components/Projects/ProjectCard";
import {projects, PROJECTS_SECTION_INDEX, PROJECTS_SECTION_LABEL,} from "@/components/Projects/Projects.constants";
import {isWideCard} from "@/components/Projects/Projects.utils";

const Projects = () => {
    return (
        <section id="projects" className="pt-40">
            <SectionLabel index={PROJECTS_SECTION_INDEX} label={PROJECTS_SECTION_LABEL}/>
            <h2 className="mt-4 max-w-4xl text-headline">Systems people actually use.</h2>
            <p className="mt-6 max-w-2xl text-body text-muted">
                A selection of the systems I have designed and built in healthcare and
                public administration customers.
            </p>
            <div className="mt-14 grid gap-4 lg:grid-cols-3">
                {projects.map((project, index) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                        index={index}
                        wide={isWideCard(index, projects.length)}
                    />
                ))}
            </div>
        </section>
    );
};

export default Projects;
