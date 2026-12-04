import "./Projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-heading">
        <p>SELECTED WORK</p>
        <h2>
          MY <span>PROJECTS.</span>
        </h2>
        <p className="projects-subtitle">
          Things I've built while learning and exploring web development.
        </p>
      </div>

      <div className="project-container">
        <div className="project-number">
          <span>01</span>
          <span>FEATURED PROJECT</span>
        </div>

        <div className="project-preview">
          <div className="preview-top">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <iframe
            src="https://ola-clone-project-iota.vercel.app/"
            title="OLA Clone Project Preview"
            loading="lazy"
          ></iframe>
        </div>

        <div className="project-details">
          <div>
            <p className="project-category">REACT.JS / FRONTEND DEVELOPMENT</p>

            <h3>
              OLA Electric <span>Clone.</span>
            </h3>

            <p className="project-description">
              A frontend clone of the OLA Electric website, built to practice
              React development and create a modern, responsive user interface.
              The project focuses on component-based design, navigation and
              recreating the website layout.
            </p>

            <div className="project-tech">
              <span>React.js</span>
              <span>JavaScript</span>
              <span>HTML5</span>
              <span>CSS3</span>
            </div>
          </div>

          <a
            href="https://ola-clone-project-iota.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            VIEW LIVE PROJECT ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
