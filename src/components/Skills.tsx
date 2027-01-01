import { skills } from "../constants/constants";
import { getTechIcon } from "../utils/icons";
import { LuLayers, LuCheck } from "react-icons/lu";
import "./Skills.css";

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge-pill">
            <LuLayers className="badge-sparkle-icon" size={13} />
            <span>FULL CAPABILITY MATRIX</span>
          </div>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            From AI-assisted workflows and security hardening to mobile
            architecture, cloud infrastructure, and automated testing.
          </p>
        </div>

        <div className="skills-grid">
          {Object.entries(skills.technical).map(([category, items]) => {
            const isHighlighted =
              category.startsWith("AI") || category.startsWith("Security");
            return (
              <div
                key={category}
                className={`skill-category-card ${isHighlighted ? "skill-card-featured" : ""}`}
              >
                <div className="skill-category-header">
                  <h3 className="skill-category-title">{category}</h3>
                  <span className="skill-count">{items.length}</span>
                </div>
                <div className="skill-tags">
                  {items.map((skill) => {
                    const { icon: Icon, color } = getTechIcon(skill);
                    return (
                      <span
                        key={skill}
                        className="skill-tag"
                        style={{ "--hover-color": color } as React.CSSProperties}
                      >
                        {Icon && (
                          <Icon
                            className="skill-icon"
                            style={{ color: color }}
                          />
                        )}
                        <span>{skill}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="soft-skills-container">
          <h3 className="principles-heading">Leadership &amp; Delivery Focus</h3>
          <div className="soft-skills-grid">
            {skills.soft.map((skill) => (
              <div key={skill} className="soft-skill-card">
                <span className="soft-skill-icon">
                  <LuCheck size={16} />
                </span>
                <span className="soft-skill-text">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
