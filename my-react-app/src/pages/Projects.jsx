import ProjectCard from "../components/ProjectCard";

function Projects() {
  return (
    <div className="projects-section">
      <h2>My Projects</h2>

      <div className="projects-grid">
        <ProjectCard
          title="Personal Profile Website"
          description="MOBPROG assignment, a react-based website showcasing my profile."
        />

        <ProjectCard
          title="Memorialis: Student Notetaking Website"
          description="USERDES finals project, a website dedicated for taking notes."
        />
        
      </div>
    </div>
  );
}

export default Projects;
