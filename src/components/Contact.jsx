import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-heading">
        <p>HAVE A PROJECT IN MIND?</p>

        <h2>
          LET'S WORK
          <br />
          <span>TOGETHER.</span>
        </h2>
      </div>

      <div className="contact-content">
        <div className="contact-message">
          <h3>Get In Touch.</h3>

          <p>
            I'm always interested in learning about new opportunities,
            collaborating on projects and connecting with fellow developers.
          </p>

          <p>
            Feel free to reach out. Let's create something meaningful together.
          </p>
        </div>

        <div className="contact-links">
          <a href="https://mail.google.com/mail/?view=cm&amp;to=Vasubansal076@gmail.com" target="_blank">
            <FaEnvelope />
            <span>Email Me</span>
            <span className="contact-arrow">↗</span>
          </a>

          <a
            href="https://github.com/Vasu0724"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
            <span>GitHub</span>
            <span className="contact-arrow">↗</span>
          </a>

          <a
            href="https://www.linkedin.com/in/vasu-bansal0724"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
            <span>LinkedIn</span>
            <span className="contact-arrow">↗</span>
          </a>
        </div>
      </div>

      <footer className="contact-footer">
        <h3>VB.</h3>

        <p>Designed & Built by Vasu Bansal</p>

        <p>© 2026 Vasu Bansal. All Rights Reserved.</p>
      </footer>
    </section>
  );
}

export default Contact;
