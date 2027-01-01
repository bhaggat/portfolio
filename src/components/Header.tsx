import { useState, useEffect } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import "./Header.css";

const navLinks = [
  { name: "Approach", href: "#approach" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header className={`header ${isScrolled ? "scrolled" : ""}`}>
      <div className="container header-container">
        <a href="#home" className="logo" aria-label="Dhruv Bhagat Home">
          <span className="logo-dot" aria-hidden="true" />
          <span className="logo-text">
            Dhruv<span className="logo-accent">.</span>
          </span>
        </a>

        <div className="header-nav-wrapper">
          <nav
            className={`nav-links ${isMenuOpen ? "open" : ""}`}
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => {
              const id = link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`nav-item ${activeSection === id ? "active" : ""}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              );
            })}
            <a
              href="#contact"
              className="nav-cta-mobile"
              onClick={() => setIsMenuOpen(false)}
            >
              Let&apos;s Talk
              <LuArrowUpRight size={16} />
            </a>
          </nav>

          <a href="#contact" className="header-cta">
            <span>Let&apos;s Talk</span>
            <LuArrowUpRight size={15} />
          </a>
        </div>

        <button
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <span className={`hamburger ${isMenuOpen ? "active" : ""}`}></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
