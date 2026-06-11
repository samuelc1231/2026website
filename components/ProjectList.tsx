import { site } from "@/lib/site";

export function ProjectList() {
  return (
    <div className="project-list">
      {site.projects.map((project) => (
        <article className="project-row" key={project.title}>
          <a href={project.url}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </a>
        </article>
      ))}
    </div>
  );
}
