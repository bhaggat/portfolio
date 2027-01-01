import { workExperience } from "../constants/constants";
import { getAssetUrl } from "../utils/assets";
import { LuBriefcase, LuMapPin, LuClock } from "react-icons/lu";
import "./Experience.css";

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge-pill">
            <LuBriefcase className="badge-sparkle-icon" size={13} />
            <span>CAREER TIMELINE</span>
          </div>
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">
            8+ years progressing from mobile and web development to leading
            cross-functional teams and architecting enterprise systems.
          </p>
        </div>

        <div className="timeline">
          {workExperience.map((exp, index) => {
            const isCurrent = exp.end.toLowerCase() === "present";
            return (
              <div
                key={`${exp.company}-${exp.role}-${index}`}
                className={`timeline-item ${isCurrent ? "is-current" : ""}`}
              >
                <div className="timeline-dot" aria-hidden="true" />
                <article className="timeline-content">
                  <div className="timeline-header">
                    <div className="timeline-header-row">
                      <div className="timeline-role-group">
                        <div className="role-title-row">
                          <h3 className="role">{exp.role}</h3>
                          {isCurrent && (
                            <span className="current-badge">Current</span>
                          )}
                        </div>
                        {exp.companyUrl ? (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="company company-link"
                          >
                            {exp.company}
                          </a>
                        ) : (
                          <span className="company">{exp.company}</span>
                        )}
                      </div>
                      {exp.logo && (
                        <div className="company-logo-wrapper">
                          <img
                            src={getAssetUrl(`assets/companies/${exp.logo}`)}
                            alt={exp.company}
                            className="company-logo"
                            width={96}
                            height={34}
                            loading="lazy"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display =
                                "none";
                            }}
                          />
                        </div>
                      )}
                    </div>
                    <div className="timeline-meta">
                      <span className="meta-chip">
                        <LuClock size={13} />
                        {exp.start} – {exp.end}
                      </span>
                      <span className="meta-chip">
                        <LuMapPin size={13} />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                  {exp.responsibilities && (
                    <ul className="responsibilities">
                      {exp.responsibilities.map((resp, i) => (
                        <li key={i}>{resp}</li>
                      ))}
                    </ul>
                  )}
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
