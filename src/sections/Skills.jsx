import React from 'react';
import '../styles/Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Web & App Development",
      skills: ["HTML5", "CSS3", "JavaScript", "React", "Node.js", "Express", "MongoDB", "MERN Stack"]
    },
    {
      title: "Programming Languages",
      skills: ["Java", "C"]
    },
    {
      title: "Data & Analytics",
      skills: ["SQL", "Power BI", "Excel", "Data Visualization"]
    },
    {
      title: "Tools & DevOps",
      skills: ["Git & GitHub", "Docker (Basics)", "AWS (Beginner)", "Selenium", "VS Code"]
    },
    {
      title: "Design",
      skills: ["Figma", "UI/UX Basics", "Canva", "CapCut"]
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div className="skill-card" key={index}>
              <h3>{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, idx) => (
                  <span className="skill-tag" key={idx}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
