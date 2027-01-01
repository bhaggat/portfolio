import { useState, useEffect } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import type { AppRoute } from "../constants/suratSeo";
import "./Header.css";

interface HeaderProps {
  currentRoute?: AppRoute;
}

const homeNavLinks = [
  { name: "Services", href: "#services", id: "services" },
  { name: "Approach", href: "#approach", id: "approach" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "FAQ", href: "#faq", id: "faq" },
];

const serviceNavLinks = [
  { name: "Home", href: "/", route: "/" as AppRoute },
  {
    name: "Website Dev",
    href: "/website-development-surat/",
    route: "/website-development-surat/" as AppRoute,
  },
  {
    name: "App Dev",
    href: "/app-development-surat/",
    route: "/app-development-surat/" as AppRoute,
  },
  { name: "Projects", href: "/#projects", route: undefined },
  { name: "FAQ", href: "#faq", route: undefined },
];

const Header = ({ currentRoute = "/" }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const isHome = currentRoute === "/";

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
    if (!isHome) return;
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
  }, [isHome]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const contactHref = isHome ? "#contact" : "/#contact";

  return (
    <header className={`header ${isScrolled ? "scrolled" : ""}`}>
      <div className="container header-container">
        <a
          href={isHome ? "#home" : "/"}
          className="logo"
          aria-label="Dhruv Bhagat Home"
        >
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
            {isHome
              ? homeNavLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`nav-item ${activeSection === link.id ? "active" : ""}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))
              : serviceNavLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`nav-item ${link.route && currentRoute === link.route ? "active" : ""}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
            <a
              href={contactHref}
              className="nav-cta-mobile"
              onClick={() => setIsMenuOpen(false)}
            >
              Let&apos;s Talk
              <LuArrowUpRight size={16} />
            </a>
          </nav>

          <a href={contactHref} className="header-cta">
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
