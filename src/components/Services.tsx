import {
  LuGlobe,
  LuSmartphone,
  LuLayers,
  LuSparkles,
  LuCheck,
  LuArrowRight,
  LuMapPin,
} from "react-icons/lu";
import { suratServices, SURAT_AREAS } from "../constants/suratSeo";
import "./Services.css";

const serviceIcons = {
  globe: LuGlobe,
  smartphone: LuSmartphone,
  layers: LuLayers,
  sparkles: LuSparkles,
} as const;

const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge-pill">
            <LuMapPin className="badge-sparkle-icon" size={13} />
            <span>SURAT &amp; REMOTE SERVICES</span>
          </div>
          <h2 className="section-title">
            Website &amp; App Development in Surat
          </h2>
          <p className="section-subtitle">
            Work directly with a Surat-based senior full-stack engineer to build
            fast, SEO-ready business websites, e-commerce stores, Android/iOS
            apps, and custom software — without agency overhead.
          </p>
        </div>

        <div className="services-grid">
          {suratServices.map((service) => {
            const Icon = serviceIcons[service.icon];
            const isInternalPage = service.href.startsWith("/");
            return (
              <article
                key={service.id}
                className={`service-card accent-${service.accent}`}
              >
                <div className="service-card-glow" aria-hidden="true" />
                <div className="service-card-top">
                  <div className="service-icon-wrap">
                    <Icon size={22} />
                  </div>
                  <span className="service-eyebrow">{service.eyebrow}</span>
                </div>

                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>

                <ul className="service-list">
                  {service.deliverables.map((item) => (
                    <li key={item}>
                      <span className="service-check">
                        <LuCheck size={13} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="service-card-footer">
                  <a
                    href={service.href}
                    className="service-cta-link"
                    aria-label={
                      isInternalPage
                        ? `Learn more about ${service.ctaLabel}`
                        : service.ctaLabel
                    }
                  >
                    <span>{service.ctaLabel}</span>
                    <LuArrowRight size={15} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="surat-coverage-panel services-coverage-single">
          <div className="coverage-block">
            <span className="coverage-label">
              Available Across Surat &amp; Gujarat
            </span>
            <p className="coverage-areas-text">
              In-person &amp; remote project support for businesses in{" "}
              <strong>{SURAT_AREAS.join(", ")}</strong>, and clients across
              India &amp; worldwide.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
