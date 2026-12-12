
import "./Projects.css";

import projectImage1 from "../images/projects/salon booking system.png";
import projectImage2 from "../images/projects/MobileApp.jpeg";
import projectImage3 from "../images/projects/design.jpeg";

const projects = [
  {
    category: "WEB DEVELOPMENT",
    title: "Online Salon Booking System",
    description:
      "An online booking system that helps customers easily schedule appointments with their preferred salon.",
    image: projectImage1,
    imageAlt: "Preview of the first Nexa project",
  },
  {
    category: "MOBILE APP",
    title: "StudyFlow",
    description:
      "A mobile app designed to help students manage their study schedules and improve productivity.",
    image: projectImage2,
    imageAlt: "Preview of the second Nexa project",
  },
  {
    category: "GRAPHIC DESIGN",
    title: "Social Media Poster",
    description:
      "A visually appealing poster designed for social media platforms to promote brand awareness and engagement.",
    image: projectImage3,
    imageAlt: "Preview of the third Nexa project",
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <div className="projects-heading">
          <span className="projects-eyebrow">OUR PROJECTS</span>

          <h2>Work we are proud of</h2>

          <p>
            Discover some of the projects and digital solutions
            we have created for businesses.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-image-wrapper">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="project-image"
                  loading="lazy"
                />
              </div>

              <div className="project-details">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
