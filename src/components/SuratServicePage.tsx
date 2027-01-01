import {
  LuArrowLeft,
  LuArrowRight,
  LuArrowUpRight,
  LuCheck,
  LuChevronRight,
  LuMail,
  LuMapPin,
  LuShieldCheck,
} from "react-icons/lu";
import {
  myDetails,
  personalProjects,
  jeavioProjects,
  webosmoticProjects,
  type ProjectItem,
} from "../constants/constants";
import {
  SURAT_AREAS,
  SURAT_INDUSTRIES,
  type SuratLandingConfig,
} from "../constants/suratSeo";
import FAQ from "./FAQ";
import "./SuratServicePage.css";

interface SuratServicePageProps {
  config: SuratLandingConfig;
}

const allKnownProjects: ProjectItem[] = [
  ...personalProjects,
  ...jeavioProjects,
  ...webosmoticProjects,
];

const SuratServicePage = ({ config }: SuratServicePageProps) => {
  const proofProjects = config.featuredProjectTitles
    .map((title) => allKnownProjects.find((p) => p.title === title))
    .filter((p): p is ProjectItem => Boolean(p));

  const mailHref = `mailto:${myDetails.email}?subject=${encodeURIComponent(
    config.primaryMailSubject,
  )}`;

  return (
    <div className="surat-page">
      {/* Hero */}
      <section className="surat-hero">
        <div className="container">
          <nav className="surat-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <LuChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{config.breadcrumbName}</span>
          </nav>

          <div className="surat-hero-card">
            <div className="surat-eyebrow-pill">
              <LuMapPin size={13} aria-hidden="true" />
              <span>{config.eyebrow}</span>
            </div>

            <h1 className="surat-hero-title">{config.h1}</h1>
            <p className="surat-hero-intro">{config.intro}</p>

            <div className="surat-hero-actions">
              <a href={mailHref} className="hero-btn hero-btn-primary">
                <LuMail size={16} />
                <span>{config.primaryCtaLabel}</span>
              </a>
              <a href="#offerings" className="hero-btn hero-btn-secondary">
                <span>See What&apos;s Included</span>
                <LuArrowRight size={16} />
              </a>
            </div>

            <div className="surat-hero-trust">
              <span>8+ Years Experience</span>
              <span className="trust-dot" aria-hidden="true" />
              <span>10+ Shipped Apps &amp; Tools</span>
              <span className="trust-dot" aria-hidden="true" />
              <span>Direct Senior Engineer in Surat</span>
              <span className="trust-dot" aria-hidden="true" />
              <span>Full Code &amp; Domain Ownership</span>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables / Offerings */}
      <section id="offerings" className="surat-section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge-pill">
              <LuShieldCheck className="badge-sparkle-icon" size={13} />
              <span>WHAT YOU GET</span>
            </div>
            <h2 className="section-title">{config.serviceName}</h2>
            <p className="section-subtitle">{config.serviceDescription}</p>
          </div>

          <div className="surat-offerings-grid">
            {config.offerings.map((item) => (
              <article key={item.title} className="surat-offering-card">
                <h3 className="surat-offering-title">{item.title}</h3>
                <p className="surat-offering-desc">{item.description}</p>
                <ul className="surat-offering-list">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>
                      <span className="surat-bullet-check">
                        <LuCheck size={13} />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Work Directly */}
      <section className="surat-section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge-pill">
              <LuMapPin className="badge-sparkle-icon" size={13} />
              <span>WHY DIRECTLY IN SURAT</span>
            </div>
            <h2 className="section-title">
              Built Right the First Time — No Agency Middlemen
            </h2>
          </div>

          <div className="surat-why-grid">
            {config.whyChoose.map((reason) => (
              <div key={reason.title} className="surat-why-card">
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Proof Projects */}
      {proofProjects.length > 0 && (
        <section className="surat-section">
          <div className="container">
            <div className="section-header">
              <div className="section-badge-pill">
                <span>PROVEN WORK</span>
              </div>
              <h2 className="section-title">Live Products &amp; Case Studies</h2>
              <p className="section-subtitle">
                Real production systems built and shipped across web, mobile,
                cloud, and AI.
              </p>
            </div>

            <div className="surat-proof-grid">
              {proofProjects.map((project) => {
                const primaryLink =
                  project.links?.webLink ||
                  project.links?.playStoreLink ||
                  project.links?.githubLink;
                return (
                  <article key={project.title} className="surat-proof-card">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="surat-proof-tech">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="surat-proof-chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                    {primaryLink && (
                      <a
                        href={primaryLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="surat-proof-link"
                      >
                        <span>View Live</span>
                        <LuArrowUpRight size={15} />
                      </a>
                    )}
                  </article>
                );
              })}
            </div>

            <div className="surat-proof-more">
              <a href="/#projects" className="surat-back-link">
                <LuArrowLeft size={15} />
                <span>Explore all portfolio projects</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Process */}
      <section className="surat-section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge-pill">
              <span>HOW IT WORKS</span>
            </div>
            <h2 className="section-title">Simple 4-Step Delivery Process</h2>
          </div>

          <div className="surat-process-grid">
            {config.process.map((item) => (
              <div key={item.step} className="surat-process-card">
                <span className="surat-process-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Industries & Areas */}
      <section className="surat-section">
        <div className="container">
          <div className="surat-coverage-panel">
            <div className="coverage-block">
              <span className="coverage-label">Surat Industries Served</span>
              <div className="coverage-chips">
                {SURAT_INDUSTRIES.map((industry) => (
                  <span key={industry} className="coverage-chip">
                    {industry}
                  </span>
                ))}
              </div>
            </div>
            <div className="coverage-divider" aria-hidden="true" />
            <div className="coverage-block">
              <span className="coverage-label">
                Areas Covered Across Surat
              </span>
              <p className="coverage-areas-text">
                Serving businesses and founders in{" "}
                <strong>{SURAT_AREAS.join(", ")}</strong>, plus remote projects
                across Gujarat, India, and worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Page-Specific FAQ */}
      <FAQ
        badge="SERVICE FAQ"
        title={`FAQ — ${config.breadcrumbName}`}
        subtitle="Answers to the most common questions from Surat business owners and founders."
        items={config.faqs}
      />

      {/* Bottom CTA + Cross-Link */}
      <section className="surat-section surat-final-cta-section">
        <div className="container">
          <div className="surat-final-cta-card">
            <h2>Ready to Start Your Project in Surat?</h2>
            <p>
              Email a short description of your website or app idea to{" "}
              <a href={mailHref}>{myDetails.email}</a>. I respond directly with
              practical recommendations and a clear plan.
            </p>
            <div className="surat-hero-actions">
              <a href={mailHref} className="hero-btn hero-btn-primary">
                <LuMail size={16} />
                <span>{config.primaryCtaLabel}</span>
              </a>
              <a
                href={config.siblingRoute}
                className="hero-btn hero-btn-secondary"
              >
                <span>{config.siblingLabel}</span>
                <LuArrowRight size={16} />
              </a>
            </div>
            <p className="surat-sibling-note">{config.siblingDescription}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SuratServicePage;
