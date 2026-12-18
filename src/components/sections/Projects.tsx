
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./Projects.css";

import tohanakoImage from "../../assets/images/tohanako.jfif";
import geotifImage from "../../assets/images/geotif.png";
import nyAnjaraImage from "../../assets/images/NyAnjaraMode.jpeg";
import valueItImage from "../../assets/images/valueIT.jfif";

const projects = [
  {
    title: "Tohanako",
    category: "NGO Website",
    description:
      "A website developed for an organization supporting vulnerable people and social initiatives.",
    image: tohanakoImage,
    technologies: ["WordPress", "Kadence", "CSS"],
    link: "",
  },
  {
    title: "Géotif",
    category: "Corporate Website",
    description:
      "A showcase website for a company specializing in geoscience, water drilling and development projects.",
    image: geotifImage,
    technologies: ["WordPress", "Elementor", "CSS"],
    link: "https://geotif.mg",
  },
  {
    title: "Ny Anjara Mode",
    category: "Logo Design & Branding",
    description:
      "A visual identity concept for a fashion brand, featuring an elegant black and rose-gold aesthetic.",
    image: nyAnjaraImage,
    technologies: ["Logo Design", "Branding", "Visual Identity"],
    link: "",
  },
  {
    title: "Value IT",
    category: "Web Application",
    description:
      "A web application designed to facilitate collaboration and communication between employees.",
    image: valueItImage,
    technologies: ["React", "Spring Boot", "PostgreSQL"],
    link: "",
  },
];

function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const previousProject = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + projects.length) % projects.length
    );
  };

  const visibleProjects = Array.from({ length: 3 }, (_, i) =>
    projects[(currentIndex + i) % projects.length]
  );

  return (
    <section id="projects" className="projects-section">
      <div className="projects-content">
        <div className="projects-heading">
          <h2>My Projects</h2>
          
        </div>

        <div className="projects-carousel">
          <button
            className="carousel-arrow"
            onClick={previousProject}
            aria-label="Previous projects"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <div className="project-card" key={project.title}>
                <div className="project-image-container">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                  />
                </div>

                <div className="project-info">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-technologies">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      View project →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button
            className="carousel-arrow"
            onClick={nextProject}
            aria-label="Next projects"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="carousel-indicators">
          {projects.map((project, index) => (
            <button
              key={project.title}
              className={`indicator ${
                index === currentIndex ? "active" : ""
              }`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Show projects starting from ${project.title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
