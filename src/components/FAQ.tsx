import { LuCircleHelp, LuChevronDown } from "react-icons/lu";
import type { FAQItem } from "../constants/suratSeo";
import "./FAQ.css";

interface FAQProps {
  id?: string;
  badge?: string;
  title?: string;
  subtitle?: string;
  items: FAQItem[];
}

const FAQ = ({
  id = "faq",
  badge = "FREQUENTLY ASKED",
  title = "Common Questions — Surat Web & App Projects",
  subtitle = "Straight answers on project scope, local meetings in Surat, timelines, SEO setup, and store publishing.",
  items,
}: FAQProps) => {
  return (
    <section id={id} className="faq-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge-pill">
            <LuCircleHelp className="badge-sparkle-icon" size={13} />
            <span>{badge}</span>
          </div>
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
        </div>

        <div className="faq-list">
          {items.map((item, idx) => (
            <details
              key={item.question}
              className="faq-item"
              open={idx === 0}
            >
              <summary className="faq-question">
                <span>{item.question}</span>
                <LuChevronDown className="faq-chevron" size={18} aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
