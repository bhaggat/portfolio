import { education } from "../constants/constants";
import { LuGraduationCap, LuClock } from "react-icons/lu";
import "./Education.css";

const Education = () => {
  return (
    <section id="education" className="education-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge-pill">
            <LuGraduationCap className="badge-sparkle-icon" size={14} />
            <span>ACADEMICS</span>
          </div>
          <h2 className="section-title">Education</h2>
        </div>

        <div className="education-grid">
          {education.map((edu, index) => (
            <article key={index} className="education-card">
              <div className="education-icon">
                <LuGraduationCap size={22} />
              </div>
              <div className="education-body">
                <h3 className="institution">{edu.institution}</h3>
                <p className="degree">{edu.degree}</p>
                <span className="edu-duration">
                  <LuClock size={13} />
                  {edu.duration}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
