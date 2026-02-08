import React from 'react';
import '../styles/Hero.css';
import profileImg from '../assets/pro.jpg';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="greeting">Hello, I'm</span>
          <h1 className="name">Madhumitha T R</h1>
          <h2 className="tagline">MCA Student | Web & Application Developer | <br/> Data & DevOps Enthusiast</h2>
          <p className="description">
            Passionate about web development, designing, editing, and learning DevOps. 
            Currently pursuing MCA at Kongu Engineering College.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-wrapper">
             <img src={profileImg} alt="Madhumitha T R" />
          </div>
        </div>
      </div>
      
      {/* Background abstract shapes */}
      <div className="shape shape-1"></div>
      <div className="shape shape-2"></div>
    </section>
  );
};

export default Hero;
