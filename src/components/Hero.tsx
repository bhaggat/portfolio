import { myDetails, heroMetrics } from "../constants/constants";
import { getAssetUrl } from "../utils/assets";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import {
  LuArrowRight,
  LuDownload,
  LuSparkles,
  LuShieldCheck,
} from "react-icons/lu";
import "./Hero.css";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <div
              className="hero-status-pill animate-fade-in"
              style={{ animationDelay: "0.05s" }}
            >
              <span className="hero-status-dot" aria-hidden="true" />
              <span>{myDetails.statusBadge}</span>
            </div>

            <h1
              className="hero-name animate-fade-in"
              style={{ animationDelay: "0.12s" }}
            >
              {myDetails.name}
            </h1>

            <h2
              className="hero-tagline animate-fade-in"
              style={{ animationDelay: "0.2s" }}
            >
              {myDetails.tagline}
            </h2>

            <div
              className="hero-summary animate-fade-in"
              style={{ animationDelay: "0.28s" }}
            >
              <p>{myDetails.summary[0]}</p>
              <p>{myDetails.summary[1]}</p>
            </div>

            <div
              className="hero-actions animate-fade-in"
              style={{ animationDelay: "0.36s" }}
            >
              <a href="#projects" className="hero-btn hero-btn-primary">
                <span>Explore Work</span>
                <LuArrowRight size={17} />
              </a>

              <a
                href={getAssetUrl(`assets/${myDetails.resume}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-btn hero-btn-secondary"
                download
                aria-label="Download Resume"
              >
                <LuDownload size={16} />
                <span>Resume</span>
              </a>

              <div className="hero-social-group">
                <a
                  href={myDetails.linkedinLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-icon-btn"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                >
                  <FaLinkedin size={18} />
                </a>
                <a
                  href={myDetails.gitLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-icon-btn"
                  aria-label="GitHub Profile"
                  title="GitHub"
                >
                  <FaGithub size={18} />
                </a>
              </div>
            </div>
          </div>

          <div
            className="hero-visual animate-fade-in"
            style={{ animationDelay: "0.22s" }}
          >
            <div className="hero-avatar-glow" aria-hidden="true" />
            <div className="hero-avatar-frame">
              <img
                src={getAssetUrl(`assets/${myDetails.avatar}`)}
                alt={`${myDetails.name} — ${myDetails.title}`}
                className="hero-avatar"
                width={350}
                height={385}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              <div className="hero-avatar-vignette" aria-hidden="true" />
            </div>

            <div className="hero-float-badge badge-top">
              <span className="float-badge-icon violet">
                <LuSparkles size={15} />
              </span>
              <div className="float-badge-text">
                <strong>AI-Accelerated</strong>
                <span>Spec to Ship</span>
              </div>
            </div>

            <div className="hero-float-badge badge-bottom">
              <span className="float-badge-icon emerald">
                <LuShieldCheck size={15} />
              </span>
              <div className="float-badge-text">
                <strong>Security-First</strong>
                <span>BYOK · SOC-II Ready</span>
              </div>
            </div>
          </div>
        </div>

        {/* Proof / Credibility Strip */}
        <div
          className="hero-metrics animate-fade-in"
          style={{ animationDelay: "0.45s" }}
        >
          {heroMetrics.map((metric) => (
            <div key={metric.label} className="hero-metric-item">
              <span className="hero-metric-value">{metric.value}</span>
              <span className="hero-metric-label">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
