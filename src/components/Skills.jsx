import React from "react";
import {
  SiPython, SiGo, SiPytorch, SiScikitlearn, SiPandas, SiNumpy,
  SiPostgresql, SiMysql, SiJavascript, SiTypescript, SiReact,
  SiNextdotjs, SiFlask, SiDotnet, SiDocker, SiLinux, SiGit, SiGithub,
} from "react-icons/si";
import { FaAws, FaRobot, FaBrain, FaEye, FaDatabase } from "react-icons/fa";

// Matches the Technical Skills section of the resume
const skillList = [
  { name: "Python", icon: SiPython },
  { name: "Go", icon: SiGo },
  { name: "Generative AI / LLMs", icon: FaRobot },
  { name: "Machine Learning", icon: FaBrain },
  { name: "PyTorch", icon: SiPytorch },
  { name: "scikit-learn", icon: SiScikitlearn },
  { name: "Computer Vision", icon: FaEye },
  { name: "Pandas", icon: SiPandas },
  { name: "NumPy", icon: SiNumpy },
  { name: "SQL", icon: FaDatabase },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "MySQL", icon: SiMysql },
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Flask", icon: SiFlask },
  { name: ".NET", icon: SiDotnet },
  { name: "AWS", icon: FaAws },
  { name: "Docker", icon: SiDocker },
  { name: "Linux", icon: SiLinux },
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
];

const Skills = ({ className }) => {
  // Repeated so the scrolling strip stays full on wide screens
  const skills = [...skillList, ...skillList];

  return (
    <section className={`${className} reveal`} id="skills">
      <h2 className="section-title">Skills</h2>

      <div className="container skills">
        <div className="scroller">
          <ul className="scroller_content">
            {[...skills, ...skills].map((skill, index) => {
              const Icon = skill.icon;
              return (
                <li key={index}>
                  <Icon />
                  <span>{skill.name}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;