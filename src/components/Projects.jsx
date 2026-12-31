import React, { useEffect, useRef, useState } from "react";

const projects = [
  {
    title: "Exam Timetabling Optimisation",
    desc: [
      "Built an optimisation model for 800 exams, 16 rooms and 32 timeslots using Answer Set Programming.",
      "Modelled hard and soft constraints and cut solution cost by 98% (9,882 to 195).",
    ],
    tech: ["Clingo", "Answer Set Programming", "Optimisation"],
    link: "",
  },
  {
    title: "Histopathology Cell Classification",
    desc: [
      "Trained and evaluated deep learning models for image classification of colon cancer cells.",
      "Compared CNN models and selected the final model for evaluation on a held-out test set.",
    ],
    tech: ["Python", "PyTorch", "CNN", "Computer Vision"],
    link: "",
  },
  {
    title: "Deepfake Detection",
    desc: ["Built a web-based application to detect whether an uploaded image is real or deepfake using a machine learning model.",
      "Implemented a clean, single-page user interface for seamless image upload and instant prediction results.",
      "Developed the backend using Flask to manage image uploads, preprocessing, and model inference.",
      "Integrated Python-based machine learning pipelines for feature extraction and classification.",
      "Maintained a modular and well-structured codebase suitable for deployment and further experimentation."
    ],
    tech: ["Python", "Flask", "Machine Learning"],
    link: "https://github.com/vishnu21v/Deep-Fake-Detection"
  },
  {
    title: "Clothing Review Recommender",
    desc: [
      "Discover clothing you'll love with an NLP-driven recommendation system.",
      "Analyses user reviews to understand and match preferences accurately.",
      "Uses TF-IDF and cosine similarity for intelligent item matching.",
      "Serves personalised recommendations via a Flask API.",
      "Features a responsive frontend for a smooth user experience."
    ],
    tech: ["Python", "NLP", "Flask"],
    link: "",
  },
  {
    title: "Pymon Game (OOP)",
    desc: [
      "A Python-based adventure game built with modular Object-Oriented Programming design.",
      "Utilises CSV-powered data for dynamic game content and easy data management.",
      "Features interactive menus for an engaging and intuitive user experience.",
      "Explore various locations and manage your team throughout the game.",
      "Designed with a user-friendly interface built for easy expansion and future updates."
    ],
    tech: ["Python", "OOP"],
    link: "",
  },
];

const SLIDE_DELAY = 5000; // Slide interval
const GAP = 32; // Must match CSS gap

const Projects = ({ className, embedded = false }) => {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);
  const slideRef = useRef(null);
  const [slideWidth, setSlideWidth] = useState(0);

  // Measure slide width dynamically
  useEffect(() => {
    const updateWidth = () => {
      if (slideRef.current) {
        setSlideWidth(slideRef.current.offsetWidth + GAP);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const startTimer = () => {
    clearTimer();
    timerRef.current = setTimeout(() => {
      setIndex((prev) => (prev + 1) % projects.length);
    }, SLIDE_DELAY);
  };

  useEffect(() => {
    startTimer();
    return clearTimer;
  }, [index]);

  return (
    <section
      id="projects"
      className={`projects-section ${embedded ? "projects-embedded" : ""} ${className || ""}`}
    >
      {embedded ? (
        <h3 className="section-title subsection-title">Projects</h3>
      ) : (
        <h2 className="section-title">Projects</h2>
      )}

      <div
        className="projects-slider"
        onMouseEnter={clearTimer}
        onMouseLeave={startTimer}
      >
        <div
          className="projects-track"
          style={{
            transform: `translateX(-${index * slideWidth}px)`,
          }}
        >
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="project-card"
              ref={i === 0 ? slideRef : null}
            >
              <h3>{p.title}</h3>
                {Array.isArray(p.desc) ? (
                    <ul className="project-desc">
                      {p.desc.map((point, j) => (
                        <li key={j}>{point}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{p.desc}</p>
                  )}

              <div className="project-tech">
                {p.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              {p.link && (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="project-link">
                  View repo →
                </a>
              )}
            </article>
          ))}
        </div>
      </div>

      <div className="slider-dots">
        {projects.map((_, i) => (
          <span
            key={i}
            className={`dot ${index === i ? "active" : ""}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;