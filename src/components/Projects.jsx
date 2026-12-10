
import { ExternalLink, Code2 } from 'lucide-react';

export default function Projects() {
  const projectList = [
    {
      title: "Fertilizer & Plant Disease Detection and Delivery System",
      description:
        "Developed an agricultural application that integrates an AI-powered plant disease scanner. Customers can scan plant leaves to identify diseases and receive suitable fertilizer recommendations. The application also allows customers to select and order recommended fertilizers directly.",
      tech: ["Kotlin", "Android", "AI/ML", "CNN", "Computer Vision"],
      github: "https://github.com/Damera-vinay",
      live: null,
      status: "Project"
    },
    {
      title: "AI-Enhanced Smart Surveillance System",
      description:
        "An AI-powered surveillance project designed to detect suspicious activities through CCTV footage. The system aims to capture images when potential theft is detected and send alerts to the owner or security team.",
      tech: ["Python", "YOLOv8", "OpenCV", "Computer Vision"],
      github: "https://github.com/Damera-vinay",
      live: null,
      status: "Project"
    },
    {
      title: "Personal Developer Portfolio",
      description:
        "A responsive personal portfolio website created to showcase my technical skills, academic background, projects, and software development journey.",
      tech: ["React.js", "JavaScript", "HTML", "CSS"],
      github: "https://github.com/Damera-vinay",
      live: null,
      status: "In Progress"
    }
  ];

  return (
    <section id="projects" className="section">
      <h2 className="section-title">Featured Projects</h2>

      <div className="projects-grid">
        {projectList.map((project, index) => (
          <div key={index} className="card project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="skill-tags">
              {project.tech.map((t, idx) => (
                <span key={idx} className="tag">{t}</span>
              ))}
            </div>

            <p className="project-status">{project.status}</p>

            <div className="project-links">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                <Code2 size={18} /> Code
              </a>

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={18} /> Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
