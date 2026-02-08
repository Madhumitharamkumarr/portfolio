import React from 'react';
import '../styles/Projects.css';

const Projects = () => {
  const projectList = [
    {
      title: "Journeo – Local Tour Planner",
      tech: "MERN Stack Mobile App",
      description: "Smart tour planning system optimizing routes based on location, time, and preferences using Haversine formula and A* algorithm."
    },
    {
      title: "Expense Tracker",
      tech: "MERN Stack Mobile App",
      description: "Application to track daily expenses and manage personal finances efficiently with visualizations."
    },
    {
      title: "Fashion Website",
      tech: "HTML, CSS, JavaScript",
      description: "Responsive fashion e-commerce style landing page with modern design and smooth interactions."
    },
    {
      title: "Sales Dashboard",
      tech: "Power BI",
      description: "Interactive dashboard visualizing sales data to derive actionable business insights."
    },
    {
      title: "UI Design Sample",
      tech: "Figma",
      description: "Sample interface demonstrating basic UI/UX principles for a mobile application."
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {projectList.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-content">
                <span className="project-tech">{project.tech}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-links">
                  <span className="link-placeholder">View Details &rarr;</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
