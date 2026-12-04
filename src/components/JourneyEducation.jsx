import "./JourneyEducation.css";

function JourneyEducation() {
  return (
    <section className="journey-education" id="journey">
      <div className="journey-heading">
        <p>MY BACKGROUND</p>
        <h2>
          MY <span>JOURNEY.</span>
        </h2>
        <p className="journey-subtitle">
          My learning journey, education and continuous growth.
        </p>
      </div>

      {/* Professional Experience */}

      <div className="journey-section experience-section" id="experience">

        <h3 className="journey-category">
          <span>01</span> PROFESSIONAL EXPERIENCE
        </h3>

        <div className="timeline">

          <div className="timeline-item">

            <div className="timeline-date">
              1.5 YEARS
            </div>

            <div className="timeline-content">

              <h4>Onsite Engineer & Data Analyst</h4>

              <h5>PIONEER DRILLING COMPANY PVT. LTD.</h5>

              <p>
                Worked for 1.5 years as an Onsite Engineer and Data Analyst,
                gaining hands-on experience in onsite operations, parts-related
                data handling and inventory monitoring.
              </p>

              <ul>
                <li>
                  Visited and worked across multiple locations as part of
                  onsite engineering responsibilities.
                </li>

                <li>
                  Collected, maintained and worked with data related to
                  different parts and equipment.
                </li>

                <li>
                  Monitored stock availability and maintained records
                  of parts and inventory.
                </li>

                <li>
                  Supported onsite operations through parts data tracking
                  and stock monitoring.
                </li>
              </ul>

              <a
                href="https://www.linkedin.com/in/vasu-bansal0724/"
                target="_blank"
                rel="noopener noreferrer"
                className="experience-link"
              >
                VIEW LINKEDIN PROFILE ↗
              </a>

            </div>
          </div>

        </div>
      </div>

      {/* Full Stack Journey */}

      <div className="journey-section">
        <h3 className="journey-category">
          <span>02</span> TRAINING & EDUCATION
        </h3>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-date">2026 – PRESENT</div>

            <div className="timeline-content">
              <h4>Full Stack Development Training</h4>

              <h5>DICE ACADEMY</h5>

              <p>
                Currently learning Full Stack Development with a focus on
                building responsive and interactive web applications.
              </p>

              <ul>
                <li>
                  Frontend development using HTML, CSS, JavaScript and React.js.
                </li>

                <li>State management using Redux Toolkit.</li>

                <li>
                  Learning backend development with Node.js and Express.js.
                </li>

                <li>Exploring MongoDB for database management.</li>

                <li>
                  Building practical projects to strengthen development skills.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Education */}

      <div className="journey-section education-section">
        <h3 className="journey-category">
          <span>03</span> EDUCATION
        </h3>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-date">B.TECH</div>

            <div className="timeline-content">
              <h4>Maharaja Agrasen Institute Of Technology</h4>
              <h5>MAIT</h5>

              <p>Bachelor of Technology</p>

              <div className="education-score">CGPA: 8.9</div>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-date">CLASS 12</div>

            <div className="timeline-content">
              <h4>Shaheed Rajpal DAV Public School</h4>
              <h5>DAYANAND VIHAR</h5>

              <p>Senior Secondary Education</p>

              <div className="education-score">Percentage: 95.6%</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default JourneyEducation;
