import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section
      id="work"
      className="section"
      aria-labelledby="work-title"
    >
      <div className="container">
        <div className="section-heading reveal">
          <p className="eyebrow">FEATURED WORK</p>

          <h2 id="work-title">
            Two products.
            <br />
            Built from scratch.
          </h2>

          <p>
            Rather than filling this portfolio with dozens of small
            projects, these are the two products I want to put front
            and center. <strong>Both are in development stage!</strong>
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}