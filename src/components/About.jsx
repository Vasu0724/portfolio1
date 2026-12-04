import "./About.css";
import portfoliopic from "../assets/portfoliopic.png";
import Resume from "../Resume/Resume4.pdf";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-heading">
        <p>GET TO KNOW ME</p>
        <h2>
          ABOUT <span>ME.</span>
        </h2>
      </div>

      <div className="about-container">
        <div className="about-image">
          <img src={portfoliopic} alt="Vasu Bansal" />
        </div>

        <div className="about-content">
          <h3>
            Hello! I'm <span>Vasu Bansal</span>
          </h3>

          <p>
             My development journey includes working with frontend
            technologies like React.js, JavaScript, HTML and CSS.
            I am also expanding my knowledge of backend development
            using Node.js, Express.js and MongoDB.
          </p>

          <p>
            Before focusing on software development, I gained 1.5 years
            of professional experience as an Onsite Engineer and Data
            Analyst at Pioneer Drilling Company Pvt. Ltd. This experience
            helped me develop practical problem-solving, data-handling
            and coordination skills.
          </p>

          <p>
            I believe in continuous learning, experimenting with new
            technologies and strengthening my skills through hands-on
            projects
          </p>

          <a
            href={Resume}
            target="_blank"
            rel="noopener noreferrer"
            className="about-btn"
          >
          VIEW RESUME →
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
