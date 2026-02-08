import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I am an aspiring software professional and MCA student at Kongu Engineering College with a strong foundation in Computer Science and Cognitive Systems. 
              My passion lies in web application development, data visualization, and exploring the world of DevOps.
            </p>
            <p>
              I thrive on learning new technologies and applying them to solve real-world problems. 
              From building responsive web apps to creating insightful dashboards, I am constantly expanding my skillset 
              to bridge the gap between development and operations.
            </p>
          </div>
          
          <div className="education-timeline">
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>Master of Computer Applications (MCA)</h3>
                <span className="institution">Kongu Engineering College, Perundurai, Erode</span>
                <span className="year">2025 – 2027 (Pursuing)</span>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>B.Sc Computer Science with Cognitive Systems</h3>
                <span className="institution">Thiagarajar College, Madurai</span>
                <span className="year">Graduated 2025</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
