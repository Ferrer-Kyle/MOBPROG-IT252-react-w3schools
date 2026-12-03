import ProjectCard from "../components/ProjectCard";

function Projects() {
  return (
    <div className="projects-section">
      <h2>My Projects</h2>

      <div className="projects-grid">
        <ProjectCard
          title="Personal Profile Website"
          description="MOBPROG assignment, a react-based website showcasing my profile and projects."
        />

        <ProjectCard
          title="Memorialis: Note Taking Website"
          description="USERDES finals, a website made from HTML in figma about the importance of taking notes."
        />

        <ProjectCard
          title="Personal Blog Website"
          description="WEBPROG assignment, a website made from HTML and CSS for displaying my thoughts on history."
        />
      </div>
    </div>
  );
}

export default Projects;
