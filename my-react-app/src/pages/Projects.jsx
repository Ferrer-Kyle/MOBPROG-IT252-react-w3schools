import ProjectCard from "../components/ProjectCard";

function Projects() {
  return (
    <div className="projects-section">
      <h2>My Projects</h2>

      <div className="projects-grid">
        <ProjectCard
          title="Personal Profile Website"
          description="A React-based website showcasing my profile, skills, and educational background."
        />

        <ProjectCard
          title="APC Student Portfolio"
          description="A portfolio project featuring an APC-inspired design using React and CSS."
        />

        <ProjectCard
          title="SQL Database Project"
          description="A database management project involving tables, queries, and relationships using SQL."
        />
      </div>
    </div>
  );
}

export default Projects;
