import { useMemo, useState } from "react";
import {
  personalProjects,
  webosmoticProjects,
  bcubeProjects,
  jeavioProjects,
  type ProjectCategory,
  type ProjectItem,
} from "../constants/constants";
import { getSocialIcon, getTechIcon } from "../utils/icons";
import { getAssetUrl } from "../utils/assets";
import {
  FiCode,
  FiExternalLink,
  FiCheckCircle,
  FiStar,
  FiShield,
} from "react-icons/fi";
import "./Projects.css";

type FilterValue = "all" | ProjectCategory;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "ai", label: "AI & Automation" },
  { value: "mobile", label: "Mobile Apps" },
  { value: "extensions", label: "Extensions & Tools" },
  { value: "enterprise", label: "Enterprise & NDA" },
];

interface ProjectCardProps {
  project: ProjectItem;
  badgeLabel?: string;
  badgeType?: "personal" | "jeavio" | "webosmotic" | "bcube";
  featured?: boolean;
}

const isSecurityTag = (tag: string) =>
  /privacy|byok|soc-ii|encrypt|offline|2fa|sso|cognito|zero|test/i.test(tag);

const ProjectCard = ({
  project,
  badgeLabel = "Project",
  badgeType = "personal",
  featured = false,
}: ProjectCardProps) => {
  const [showAllTech, setShowAllTech] = useState(false);
  const [showAllHighlights, setShowAllHighlights] = useState(false);
  const [imgError, setImgError] = useState(false);

  const displayedTech = showAllTech
    ? project.technologies
    : project.technologies.slice(0, 4);
  const hiddenCount = project.technologies.length - 4;

  const displayedHighlights = showAllHighlights
    ? project.highlights
    : project.highlights.slice(0, 2);
  const hiddenHighlightCount = project.highlights.length - 2;

  const shouldInvert =
    project.invertImage || project.title.toLowerCase().includes("nda");

  return (
    <article className={`project-card ${featured ? "project-card-featured" : ""}`}>
      {/* Card Header: Badge + Action Links */}
      <div className="project-card-top">
        <span className={`project-badge badge-${badgeType}`}>{badgeLabel}</span>
        <div className="project-links">
          {project.links &&
            Object.entries(project.links).map(([key, url]) => {
              if (!url) return null;
              const { icon: Icon, color, defaultLabel } = getSocialIcon(
                key,
                url,
              );
              const label =
                key === "webLink"
                  ? "Live Web"
                  : key === "githubLink"
                    ? "GitHub"
                    : key === "playStoreLink" ||
                        key === "playStore" ||
                        key === "android" ||
                        key === "androidLink"
                      ? "Play Store"
                      : key === "appStore"
                        ? "App Store"
                        : key === "chromeWebStoreLink" ||
                            key === "chromeWebStore"
                          ? "Chrome Web Store"
                          : key === "npmLink"
                            ? "NPM Package"
                            : key === "vscodeLink"
                              ? "VS Code Extension"
                              : defaultLabel || key;

              return (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link-btn"
                  aria-label={`${project.title} — ${label}`}
                  title={label}
                  style={
                    {
                      "--btn-brand-color": color,
                    } as React.CSSProperties
                  }
                >
                  {Icon ? (
                    <Icon size={15} style={{ color }} />
                  ) : (
                    <FiExternalLink size={15} />
                  )}
                  <span className="link-tooltip">{label}</span>
                </a>
              );
            })}
        </div>
      </div>

      <div className="project-content">
        {/* Thumbnail first for consistent row alignment */}
        {project.thumbnail && !imgError ? (
          <div
            className={`project-thumbnail ${project.backgroundColor ? "has-custom-bg" : ""} ${project.cropIconBorder ? "crop-icon-border" : ""}`}
            style={
              project.backgroundColor
                ? { backgroundColor: project.backgroundColor }
                : undefined
            }
          >
            {project.cropIconBorder ? (
              <div className="cropped-icon-tile">
                <img
                  src={getAssetUrl(`assets/projects/${project.thumbnail}`)}
                  alt={project.title}
                  width={120}
                  height={120}
                  onError={() => setImgError(true)}
                  className="project-thumbnail-img cropped-img"
                  loading="lazy"
                />
              </div>
            ) : (
              <img
                src={getAssetUrl(`assets/projects/${project.thumbnail}`)}
                alt={project.title}
                width={200}
                height={120}
                onError={() => setImgError(true)}
                className={`project-thumbnail-img ${
                  shouldInvert ? "invert-dark-img" : ""
                }`}
                loading="lazy"
              />
            )}
            <div className="thumbnail-overlay" />
          </div>
        ) : (
          <div className="project-thumbnail-fallback">
            <div className="fallback-pattern" />
            <div className="fallback-content">
              <FiCode className="fallback-icon" size={24} />
              <span className="fallback-title">{project.title}</span>
            </div>
          </div>
        )}

        <div className="project-details-body">
          <h3 className="project-title">{project.title}</h3>

          {/* Feature / Trust Tags */}
          {project.tags && project.tags.length > 0 && (
            <div className="project-signal-tags">
              {project.tags.map((tag) => {
                const security = isSecurityTag(tag);
                return (
                  <span
                    key={tag}
                    className={`signal-tag ${security ? "signal-security" : ""}`}
                  >
                    {security && <FiShield size={10} />}
                    {tag}
                  </span>
                );
              })}
            </div>
          )}

          <p className="project-description">{project.description}</p>

        {/* Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="project-highlights-wrap">
            <ul className="project-highlights">
              {displayedHighlights.map((highlight, i) => (
                <li key={i}>
                  <FiCheckCircle className="highlight-icon" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            {hiddenHighlightCount > 0 && (
              <button
                type="button"
                className="highlights-toggle-btn"
                onClick={() => setShowAllHighlights((prev) => !prev)}
              >
                {showAllHighlights
                  ? "Show fewer details"
                  : `+${hiddenHighlightCount} more highlight${hiddenHighlightCount > 1 ? "s" : ""}`}
              </button>
            )}
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="project-tech">
          {displayedTech.map((tech, i) => {
            const { icon: Icon, color } = getTechIcon(tech);
            return (
              <span
                key={i}
                className="tech-tag"
                style={{
                  borderColor: color ? `${color}34` : undefined,
                  backgroundColor: color ? `${color}10` : undefined,
                }}
              >
                {Icon && (
                  <Icon
                    style={{
                      color: color || "var(--primary)",
                      flexShrink: 0,
                    }}
                    size={12}
                  />
                )}
                <span>{tech}</span>
              </span>
            );
          })}
          {!showAllTech && hiddenCount > 0 && (
            <button
              type="button"
              className="tech-tag tech-tag-more"
              onClick={() => setShowAllTech(true)}
              title={`Show ${hiddenCount} more technologies`}
            >
              +{hiddenCount} more
            </button>
          )}
          {showAllTech && project.technologies.length > 4 && (
            <button
              type="button"
              className="tech-tag tech-tag-less"
              onClick={() => setShowAllTech(false)}
            >
              Less
            </button>
          )}
          </div>
        </div>
      </div>
    </article>
  );
};

interface CompanyGroupProps {
  name: string;
  badgeType: "jeavio" | "webosmotic" | "bcube";
  projects: ProjectItem[];
}

const CompanyGroup = ({ name, badgeType, projects }: CompanyGroupProps) => {
  const isSingle = projects.length === 1;
  return (
    <div className="company-group">
      <div className="company-group-header">
        <div className="company-group-dot" />
        <span className="company-group-title">{name}</span>
        <span className="company-group-count">{projects.length}</span>
        <div className="company-group-header-line" />
      </div>
      <div className={`projects-grid ${isSingle ? "projects-grid-single" : ""}`}>
        {projects.map((project, index) => (
          <ProjectCard
            key={`${name}-${index}-${project.title}`}
            project={project}
            badgeLabel={name.split(" ")[0]}
            badgeType={badgeType}
            featured={isSingle}
          />
        ))}
      </div>
    </div>
  );
};

interface TaggedProject {
  project: ProjectItem;
  badgeLabel: string;
  badgeType: "personal" | "jeavio" | "webosmotic" | "bcube";
}

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const allTaggedProjects = useMemo<TaggedProject[]>(
    () => [
      ...personalProjects.map((project) => ({
        project,
        badgeLabel: "Personal",
        badgeType: "personal" as const,
      })),
      ...jeavioProjects.map((project) => ({
        project,
        badgeLabel: "Jeavio",
        badgeType: "jeavio" as const,
      })),
      ...webosmoticProjects.map((project) => ({
        project,
        badgeLabel: "Webosmotic",
        badgeType: "webosmotic" as const,
      })),
      ...bcubeProjects.map((project) => ({
        project,
        badgeLabel: "Bcube",
        badgeType: "bcube" as const,
      })),
    ],
    [],
  );

  const filterCounts = useMemo(() => {
    const counts: Record<FilterValue, number> = {
      all: allTaggedProjects.length,
      ai: 0,
      mobile: 0,
      extensions: 0,
      enterprise: 0,
    };
    for (const item of allTaggedProjects) {
      item.project.categories?.forEach((cat) => {
        counts[cat] += 1;
      });
    }
    return counts;
  }, [allTaggedProjects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return allTaggedProjects;
    return allTaggedProjects.filter((item) =>
      item.project.categories?.includes(activeFilter),
    );
  }, [activeFilter, allTaggedProjects]);

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge-pill">
            <FiStar className="badge-sparkle-icon" size={13} />
            <span>PORTFOLIO &amp; WORKS</span>
          </div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Shipped AI tools, privacy-first mobile apps, browser extensions,
            open-source libraries, and SOC-II ready enterprise platforms.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="project-filters"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`project-filter-btn ${isActive ? "active" : ""}`}
                onClick={() => setActiveFilter(option.value)}
              >
                <span>{option.label}</span>
                <span className="filter-count">{filterCounts[option.value]}</span>
              </button>
            );
          })}
        </div>

        {activeFilter === "all" ? (
          <>
            {/* Personal Projects Section */}
            <div className="company-group">
              <div className="company-group-header">
                <div className="company-group-dot personal-dot" />
                <span className="company-group-title">
                  Personal Projects &amp; Open Source
                </span>
                <span className="company-group-count">
                  {personalProjects.length}
                </span>
                <div className="company-group-header-line" />
              </div>
              <div className="projects-grid">
                {personalProjects.map((project, index) => (
                  <ProjectCard
                    key={`personal-${index}-${project.title}`}
                    project={project}
                    badgeLabel="Personal"
                    badgeType="personal"
                  />
                ))}
              </div>
            </div>

            {/* Professional Work Divider */}
            <div className="section-label">
              <div className="section-label-line" />
              <span className="section-label-badge">Professional Work</span>
              <div className="section-label-line right" />
            </div>

            <CompanyGroup
              name="Jeavio Private Limited"
              badgeType="jeavio"
              projects={jeavioProjects}
            />
            <CompanyGroup
              name="Webosmotic Private Limited"
              badgeType="webosmotic"
              projects={webosmoticProjects}
            />
            <CompanyGroup
              name="Bcube Solutions"
              badgeType="bcube"
              projects={bcubeProjects}
            />
          </>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map((item, index) => (
              <ProjectCard
                key={`${item.badgeType}-${index}-${item.project.title}`}
                project={item.project}
                badgeLabel={item.badgeLabel}
                badgeType={item.badgeType}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
