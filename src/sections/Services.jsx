import React from 'react';
import '../styles/Services.css';

const Services = () => {
  const services = [
    {
      title: "Frontend Development",
      description: "Building responsive, interactive, and modern websites using HTML, CSS, JavaScript, and React.",
      icon: "💻"
    },
    {
      title: "App Development",
      description: "Developing cross-platform mobile applications using the MERN stack and modern frameworks.",
      icon: "📱"
    },
    {
      title: "Data Visualization",
      description: "Transforming raw data into meaningful insights using Power BI and Excel dashboards.",
      icon: "📊"
    },
    {
      title: "UI Implementation",
      description: "Converting designs into functional, pixel-perfect user interfaces with attention to detail.",
      icon: "✨"
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        <h2 className="section-title">What I Can Help With</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
