import "./Projects.scss";
import ProjectCard from "../ProjectCard/ProjectCard";

function Projects({ intro, projects }) {
  return (
    <section id="projects" className="projects">
      <h2 className="section-title">Mes projets</h2>
      <p className="section-intro">{intro}</p>
      <div className="projects__grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.name}
            name={project.name}
            desc={project.desc}
            techs={project.techs}
            image={project.image}
            type={project.type}
            github={project.github}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
