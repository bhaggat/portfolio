import { useState } from "react";
import { myDetails } from "../constants/constants";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import {
  LuMail,
  LuMapPin,
  LuCopy,
  LuCheck,
  LuSend,
  LuArrowUpRight,
  LuSparkles,
} from "react-icons/lu";
import "./Contact.css";

const Contact = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge-pill">
            <LuSparkles className="badge-sparkle-icon" size={13} />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="section-title">
            Let&apos;s Build Something Fast &amp; Secure
          </h2>
          <p className="section-subtitle">
            Available for website &amp; mobile app development orders in Surat,
            Gujarat, as well as senior/staff full-stack roles, AI product
            engineering, and remote consulting.
          </p>
        </div>

        <div className="contact-cards-grid">
          {/* Email Card */}
          <div className="contact-card contact-card-email">
            <div className="contact-card-icon email-icon">
              <LuMail size={24} />
            </div>
            <div className="contact-card-body">
              <span className="contact-card-label">Direct Email</span>
              <a
                href={`mailto:${myDetails.email}`}
                className="contact-card-value contact-email-value"
              >
                {myDetails.email}
              </a>
            </div>
            <div className="contact-card-actions">
              <a
                href={`mailto:${myDetails.email}?subject=Portfolio%20Inquiry%20-%20Dhruv%20Bhagat`}
                className="contact-action-btn primary"
              >
                <LuSend size={14} />
                <span>Send Email</span>
              </a>
              <button
                type="button"
                className="contact-action-btn icon-only"
                onClick={() => handleCopy(myDetails.email, "email")}
                title={copiedField === "email" ? "Copied!" : "Copy Email"}
                aria-label={
                  copiedField === "email"
                    ? "Email copied to clipboard"
                    : "Copy Email"
                }
              >
                {copiedField === "email" ? (
                  <LuCheck size={15} style={{ color: "#10b981" }} />
                ) : (
                  <LuCopy size={15} />
                )}
              </button>
            </div>
          </div>

          {/* LinkedIn Card */}
          <div className="contact-card">
            <div className="contact-card-icon linkedin-icon">
              <FaLinkedin size={24} />
            </div>
            <div className="contact-card-body">
              <span className="contact-card-label">LinkedIn</span>
              <a
                href={myDetails.linkedinLink}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-value"
              >
                in/bhagatdhruv
              </a>
            </div>
            <div className="contact-card-actions">
              <a
                href={myDetails.linkedinLink}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-action-btn linkedin-btn"
              >
                <span>Connect</span>
                <LuArrowUpRight size={15} />
              </a>
              <button
                type="button"
                className="contact-action-btn icon-only"
                onClick={() => handleCopy(myDetails.linkedinLink, "linkedin")}
                title={
                  copiedField === "linkedin" ? "Copied!" : "Copy LinkedIn URL"
                }
                aria-label={
                  copiedField === "linkedin"
                    ? "LinkedIn URL copied to clipboard"
                    : "Copy LinkedIn URL"
                }
              >
                {copiedField === "linkedin" ? (
                  <LuCheck size={15} style={{ color: "#10b981" }} />
                ) : (
                  <LuCopy size={15} />
                )}
              </button>
            </div>
          </div>

          {/* GitHub Card */}
          <div className="contact-card">
            <div className="contact-card-icon github-icon">
              <FaGithub size={24} />
            </div>
            <div className="contact-card-body">
              <span className="contact-card-label">GitHub</span>
              <a
                href={myDetails.gitLink}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-value"
              >
                github.com/bhaggat
              </a>
            </div>
            <div className="contact-card-actions">
              <a
                href={myDetails.gitLink}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-action-btn github-btn"
              >
                <span>View Profile</span>
                <LuArrowUpRight size={15} />
              </a>
              <button
                type="button"
                className="contact-action-btn icon-only"
                onClick={() => handleCopy(myDetails.gitLink, "github")}
                title={copiedField === "github" ? "Copied!" : "Copy GitHub URL"}
                aria-label={
                  copiedField === "github"
                    ? "GitHub URL copied to clipboard"
                    : "Copy GitHub URL"
                }
              >
                {copiedField === "github" ? (
                  <LuCheck size={15} style={{ color: "#10b981" }} />
                ) : (
                  <LuCopy size={15} />
                )}
              </button>
            </div>
          </div>

          {/* Location & Status Card */}
          <div className="contact-card">
            <div className="contact-card-icon location-icon">
              <LuMapPin size={24} />
            </div>
            <div className="contact-card-body">
              <span className="contact-card-label">Location &amp; Status</span>
              <span className="contact-card-value-static">
                {myDetails.location}
              </span>
            </div>
            <div className="contact-card-status">
              <span className="status-dot" />
              <span>Surat Projects &amp; Remote Roles</span>
            </div>
          </div>
        </div>

        <span className="sr-only" aria-live="polite">
          {copiedField ? `${copiedField} copied to clipboard` : ""}
        </span>
      </div>
    </section>
  );
};

export default Contact;
