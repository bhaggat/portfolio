import { myDetails } from "../constants/constants";
import { getAssetUrl } from "../utils/assets";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { LuMail, LuDownload } from "react-icons/lu";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <a href="/" className="footer-logo">
            Dhruv<span>.</span>
          </a>
          <p className="footer-tagline">
            Senior Full Stack Developer in Surat, Gujarat — building fast,
            SEO-ready websites, mobile apps, and secure cloud software.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="/website-development-surat/">Website Dev · Surat</a>
          <a href="/app-development-surat/">App Dev · Surat</a>
          <a href="/#services">Services</a>
          <a href="/#projects">Projects</a>
          <a href="/#experience">Experience</a>
          <a href="/#faq">FAQ</a>
          <a href="/#contact">Contact</a>
        </nav>

        <div className="footer-socials">
          <a
            href={myDetails.linkedinLink}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href={myDetails.gitLink}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <FaGithub size={18} />
          </a>
          <a
            href={`mailto:${myDetails.email}`}
            className="footer-social-link"
            aria-label="Send Email"
            title="Email"
          >
            <LuMail size={17} />
          </a>
          <a
            href={getAssetUrl(`assets/${myDetails.resume}`)}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="footer-social-link"
            aria-label="Download Resume"
            title="Download Resume"
          >
            <LuDownload size={17} />
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          Designed &amp; built by{" "}
          <span className="footer-author">{myDetails.name}</span> ·{" "}
          {myDetails.location}
        </p>
        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
