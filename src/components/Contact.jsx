import React from "react";
import { FaPhoneAlt, FaEnvelope, FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";

const Contact = ({ className }) => {
  return (
    <section id="contact" className={`${className}`}>
      <div className="Contact">
        <div className="top">
          <h2 className="section-title">Contact</h2>
        </div>
        <div className="center">
          <ul className="bottomnav vertical">
            <li><a href="#home" className="silky-vertical">Home</a></li>
            <li><a href="#about" className="silky-vertical">About</a></li>
            <li><a href="#skills" className="silky-vertical">Skills</a></li>
            <li><a href="#experience" className="silky-vertical">Experience</a></li>
            <li><a href="#certificates" className="silky-vertical">Certificates</a></li>
          </ul>


          <div className="contact-buttons">
            <a href="tel:+61477317492" className="contact-btn" aria-label="Call Vishnu">
              <FaPhoneAlt className="contact-icon" />
            </a>

            <a href="mailto:vishnuvaitheeswaran2002@gmail.com" className="contact-btn" aria-label="Email Vishnu">
              <FaEnvelope className="contact-icon" />
            </a>

            <a
              href="https://linkedin.com/in/vishnu-vaitheeswaran"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-btn"
              aria-label="Vishnu on LinkedIn"
            >
              <FaLinkedin className="contact-icon" />
            </a>

            <a
              href="https://github.com/vishnu21v"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-btn"
              aria-label="Vishnu on GitHub"
            >
              <FaGithub className="contact-icon" />
            </a>

            <a
              href="https://wa.me/61477317492"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-btn"
              aria-label="Message Vishnu on WhatsApp"
            >
              <FaWhatsapp className="contact-icon" />
            </a>
         </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;