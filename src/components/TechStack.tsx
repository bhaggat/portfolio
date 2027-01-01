import type { FC } from "react";
import { LuCpu } from "react-icons/lu";
import { coreTechStack } from "../constants/constants";
import { getTechIcon } from "../utils/icons";
import "./TechStack.css";

const TechStack: FC = () => {
  return (
    <section className="tech-stack-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge-pill">
            <LuCpu className="badge-sparkle-icon" size={13} />
            <span>CORE STACK</span>
          </div>
          <h2 className="section-title">Built With Modern Tech</h2>
          <p className="section-subtitle">
            The core languages, AI APIs, cloud infrastructure, and testing tools
            I rely on to ship fast and dependable applications.
          </p>
        </div>

        <div className="tech-grid">
          {coreTechStack.map((tech) => {
            const { icon: Icon, color } = getTechIcon(tech.name);
            return (
              <div
                key={tech.name}
                className="tech-item"
                style={{ "--tech-color": color } as React.CSSProperties}
              >
                <div
                  className="tech-icon"
                  style={{
                    background: `${color}16`,
                    color: color,
                    borderColor: `${color}38`,
                  }}
                >
                  {Icon && <Icon size={22} />}
                </div>
                <div className="tech-info">
                  <h3 className="tech-name">{tech.name}</h3>
                  <span className="tech-category">{tech.category}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
