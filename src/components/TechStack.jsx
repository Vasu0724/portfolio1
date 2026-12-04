import "./TechStack.css";

function TechStack() {
  return (
    <section className="tech-stack" id="tech-stack">
      <div className="tech-heading">
        <p>WHAT I WORK WITH</p>
        <h2>
          MY TECH <span>STACK.</span>
        </h2>
        <p className="tech-subtitle">
          Technologies and tools I use to build web applications.
        </p>
      </div>

      <div className="tech-container">
        {/* Languages */}
        <div className="tech-card">
          <h3>01 / Languages</h3>
          <div className="tech-items">
            <span>JavaScript</span>
            <span>Python</span>
          </div>
        </div>

        {/* Frontend */}
        <div className="tech-card">
          <h3>02 / Frontend Development</h3>
          <div className="tech-items">
            <span>React.js</span>
            <span>Redux</span>
            <span>JavaScript</span>
            <span>HTML5</span>
            <span>CSS3</span>
            <span>Tailwind CSS</span>
          </div>
        </div>

        {/* Backend */}
        <div className="tech-card">
          <h3>03 / Backend Development</h3>
          <div className="tech-items">
            <span>Node.js</span>
            <span>Express.js</span>
          </div>
        </div>

        {/* Database */}
        <div className="tech-card">
          <h3>04 / Database</h3>
          <div className="tech-items">
            <span>MongoDB</span>
            <span>MySQL</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TechStack;
