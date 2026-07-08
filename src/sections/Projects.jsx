import "../styling/Projects.css";
import ProjectCard from "../components/ProjectCard";

const projects = [
  {
    id: 1,
    name: "portfolio site",
    description: "This site — built with React and Framer Motion.",
    thumbnail: null,
    link: "https://github.com/adyan1025/adyan1025.github.io",
  },
  {
    id: 2,
    name: "not portfolio site",
    description: "This site — built with React and Framer Motion.",
    thumbnail: null,
    link: "https://github.com/adyan1025/adyan1025.github.io",
  },
];

function Projects() {
  return (
    <div id="projects" className="projects-wrapper">
      <header className="projects-header">
        <h2>projects</h2>
      </header>

      <div className="projects-grid">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            {...project}
            delay={i * 0.08}
          />
        ))}
      </div>
    </div>
  );
}

export default Projects;
