import ProjectCard from "../ui/ProjectCard";

function ProjectsSection({ title = "Your Projects", projects = [] }) {
  return (
    <section className="projects">
      <h2>{title}</h2>

      <div className="projects-grid">
        {projects.length > 0 ? (
          projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))
        ) : (
          <p>No Projects Available</p>
        )}
      </div>
    </section>
  );
}

export default ProjectsSection;
