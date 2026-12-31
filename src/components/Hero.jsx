import React from "react";
import profilePhoto from "src/assets/vishnu.png";

const Hero = ({ className }) => {
  return (
    <section id="home" className={`${className} hero`}>
      <div className="Hero">
        <div className="hero-content">
        <p className="tag">Hi, I'm Vishnu Vaitheeswaran👋</p>
        <h1>AI Graduate</h1>
        <p className="subtitle">
          I build AI-powered applications, machine learning models and reliable backend and web systems.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn primary">
            View Projects
          </a>
          <a href="#contact" className="btn">
            Contact Me
          </a>
        </div>
      </div>
      <div className="hero-photo">
        <img
          src={profilePhoto}
          alt="Vishnu Vaitheeswaran"
          className="hero-avatar hero-avatar-img"
        />
      </div>
      </div>

    </section>
  );
};

export default Hero;
