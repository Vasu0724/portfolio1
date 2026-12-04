import { useState } from "react";
import "./Home.css";
import Resume from "../Resume/Resume4.pdf";

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <h2 className="logo">VB.</h2>

        {/* Hamburger button */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Navigation links */}
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#tech-stack" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

          <a
            href={Resume}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-resume"
            onClick={() => setMenuOpen(false)}
          >
            Resume ↗
          </a>
        </div>
      </nav>

      <section className="home" id="home">
        <div className="home-content">
          <div className="intro-line">
            <p>Hi I am</p>
            <span></span>
          </div>

          <h1 className="home-name">Vasu Bansal</h1>

          <div className="developer-title">
            <span>A FULL STACK</span>
            <h2>DEVELOPER</h2>
          </div>

          <p className="home-description">
            I build modern, responsive and interactive web applications.
          </p>

          <a href="#about" className="scroll-link">
            SCROLL TO EXPLORE ↓
          </a>
        </div>
      </section>
    </>
  );
}

export default Home;
