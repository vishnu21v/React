import React from "react";
import Projects from "./Projects";

// Static work experience (matches the resume and LinkedIn). Projects sit underneath.
const experience = [
  {
    role: "AI Developer – Industry Capstone Project",
    company: "Your Accessible Flight (YAF), in partnership with RMIT University",
    dates: "Aug 2026 – Nov 2026",
    location: "Melbourne, VIC",
    points: [
      "Developed Go backend components for a generative AI airport assistant powered by LLMs, for passengers with reduced mobility.",
      "Owned the flight lookup component, returning verified times, delays, gates and check-in counters to ground LLM answers.",
      "Added a safety check that flags unsupported flight dates instead of guessing, preventing unverified answers.",
      "Built the accessibility context component with unit tests, using the accessibility knowledge base and mock providers.",
      "Evaluated lookup accuracy through error analysis and data visualisation, collaborating in a five-person Agile team.",
    ],
    tech: ["Go", "LLMs", "Generative AI", "Unit Testing"],
  },
  {
    role: "Software Engineer Intern",
    company: "Bharat Petroleum Corporation Limited (BPCL)",
    dates: "May 2023",
    location: "India",
    points: [
      "Built a leave management system in C#, .NET (ASP.NET MVC) and designed SQL databases.",
      "Gained exposure to SAP-based ERP systems, server maintenance and networking operations.",
    ],
    tech: ["C#", ".NET", "SQL"],
  },
];

const Experience = ({ className }) => {
  return (
    <section id="experience" className={`experience-section ${className || ""}`}>
      <h2 className="section-title">Experience</h2>

      <div className="experience-list">
        {experience.map((job) => (
          <article key={job.role} className="project-card experience-card">
            <div className="experience-head">
              <h3>{job.role}</h3>
              <span className="experience-dates">{job.dates}</span>
            </div>
            <p className="experience-company">
              {job.company} · {job.location}
            </p>
            <ul className="project-desc">
              {job.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
            <div className="project-tech">
              {job.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <Projects embedded />
    </section>
  );
};

export default Experience;