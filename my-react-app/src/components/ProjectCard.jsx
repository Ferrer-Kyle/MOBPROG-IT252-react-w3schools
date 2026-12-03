function Projects() {
  return (
    <div className="projects-section">
      <h2>My Projects</h2>

      <div className="projects-grid">
        <ProjectCard
          title="Personal Profile Website"
          description="MOBPROG assignment, a react-based website showcasing my profile, skills, and projects."
        />

        <ProjectCard
          title="Memorialis: Note Taking Website"
          description="A portfolio highlighting my academic and technical skills."
        />

        <ProjectCard
          title="SQL Database Project"
          description="A database management project using SQL."
        />
      </div>
    </div>
  );
}

export default ProjectCard;
