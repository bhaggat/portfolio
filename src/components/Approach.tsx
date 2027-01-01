import {
  LuSparkles,
  LuGauge,
  LuShieldCheck,
  LuLayers,
  LuTerminal,
  LuRocket,
  LuCheck,
} from "react-icons/lu";
import { engineeringPillars, deliveryWorkflow } from "../constants/constants";
import "./Approach.css";

const pillarIcons = {
  sparkles: LuSparkles,
  gauge: LuGauge,
  shield: LuShieldCheck,
  layers: LuLayers,
  terminal: LuTerminal,
  rocket: LuRocket,
} as const;

const Approach = () => {
  return (
    <section id="approach" className="approach-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge-pill">
            <LuSparkles className="badge-sparkle-icon" size={13} />
            <span>AI-NATIVE ENGINEERING</span>
          </div>
          <h2 className="section-title">How I Build &amp; Ship</h2>
          <p className="section-subtitle">
            Combining AI-accelerated development with disciplined engineering,
            automated testing, and security-first architecture to ship reliable
            software fast.
          </p>
        </div>

        {/* 4-Card Bento Pillars */}
        <div className="pillars-grid">
          {engineeringPillars.map((pillar) => {
            const Icon = pillarIcons[pillar.icon];
            return (
              <article
                key={pillar.id}
                className={`pillar-card accent-${pillar.accent}`}
              >
                <div className="pillar-card-glow" aria-hidden="true" />
                <div className="pillar-card-top">
                  <div className="pillar-icon-wrap">
                    <Icon size={22} />
                  </div>
                  <span className="pillar-eyebrow">{pillar.eyebrow}</span>
                </div>

                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-description">{pillar.description}</p>

                <ul className="pillar-list">
                  {pillar.capabilities.map((item) => (
                    <li key={item}>
                      <span className="pillar-check">
                        <LuCheck size={13} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Compact AI-to-Production Workflow Stepper */}
        <div className="workflow-panel">
          <div className="workflow-header">
            <span className="workflow-label">
              <LuTerminal size={14} />
              <span>AI-to-Production Workflow</span>
            </span>
            <span className="workflow-tag">Fast · Tested · Hardened</span>
          </div>

          <div className="workflow-grid">
            {deliveryWorkflow.map((item, idx) => {
              const Icon = pillarIcons[item.icon];
              return (
                <div key={item.step} className="workflow-step">
                  <div className="workflow-step-head">
                    <span className="workflow-step-num">{item.step}</span>
                    <div className="workflow-step-icon">
                      <Icon size={16} />
                    </div>
                    {idx < deliveryWorkflow.length - 1 && (
                      <div className="workflow-connector" aria-hidden="true" />
                    )}
                  </div>
                  <h4 className="workflow-step-title">{item.title}</h4>
                  <p className="workflow-step-desc">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Approach;
