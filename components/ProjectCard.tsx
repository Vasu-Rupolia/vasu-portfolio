import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({
  project,
  index,
}: ProjectCardProps) {
  return (
    <article
      className={`project-card reveal project-${index + 1}`}
    >
      <div className="project-top">
        <div className="project-number">
          {project.number}
        </div>

        <div className="project-arrow" aria-hidden="true">
          ↗
        </div>
      </div>

      <p className="project-type">{project.type}</p>

      <h3>{project.title}</h3>

      <p className="project-description">
        {project.description}
      </p>

      <div className="tags">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <a
        href={project.href}
        target="_blank"
        className="project-link"
        aria-label={`Explore ${project.title}`}
      >
        Explore project
        <span aria-hidden="true">→</span>
      </a>
    </article>
  );
}