import { renderToString } from "react-dom/server";
import App from "./App";
import {
  CONTACT_EMAIL,
  SITE_URL,
  SURAT_AREAS,
  SURAT_GEO,
  homeFaqs,
  suratLandingPages,
  type AppRoute,
  type FAQItem,
} from "./constants/suratSeo";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildFaqSchema(faqs: FAQItem[], pageUrl: string) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

function buildHeadTags(options: {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogImageAlt: string;
  jsonLd: Record<string, unknown>;
}): string {
  const title = escapeHtml(options.title);
  const description = escapeHtml(options.description);
  const keywords = escapeHtml(options.keywords);
  const canonicalUrl = escapeHtml(options.canonicalUrl);
  const ogImageAlt = escapeHtml(options.ogImageAlt);
  const jsonLdString = JSON.stringify(options.jsonLd, null, 2);

  return `<!-- SEO Meta Tags -->
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="keywords" content="${keywords}" />
    <meta name="author" content="Dhruv Bhagat" />

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:site_name" content="Dhruv Bhagat" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${SITE_URL}/assets/dhruv.jpeg" />
    <meta property="og:image:alt" content="${ogImageAlt}" />

    <!-- Robots & Crawlers -->
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="${canonicalUrl}" />

    <!-- Twitter -->
    <meta property="twitter:card" content="summary_large_image" />
    <meta property="twitter:url" content="${canonicalUrl}" />
    <meta property="twitter:title" content="${title}" />
    <meta property="twitter:description" content="${description}" />
    <meta property="twitter:image" content="${SITE_URL}/assets/dhruv.jpeg" />
    <meta property="twitter:image:alt" content="${ogImageAlt}" />

    <!-- Structured Data (JSON-LD) for Search Engines & AI Bots -->
    <script type="application/ld+json">
${jsonLdString}
    </script>`;
}

const personEntity = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Dhruv Bhagat",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/assets/dhruv.jpeg`,
  email: `mailto:${CONTACT_EMAIL}`,
  jobTitle: "Senior Full Stack Developer",
  description:
    "AI-native Senior Full Stack Developer based in Surat, Gujarat building fast, high-quality, secure websites, mobile apps, and cloud systems.",
  address: {
    "@type": "PostalAddress",
    addressLocality: SURAT_GEO.city,
    addressRegion: SURAT_GEO.region,
    addressCountry: SURAT_GEO.countryCode,
  },
  worksFor: {
    "@type": "Organization",
    name: "Jeavio Private Limited",
  },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Bhagwan Mahavir College Of Management, Surat",
  },
  sameAs: [
    "https://github.com/bhaggat",
    "https://www.linkedin.com/in/bhagatdhruv/",
  ],
  knowsAbout: [
    "Website Development in Surat",
    "Mobile App Development in Surat",
    "E-commerce Website Development",
    "React.js",
    "React Native",
    "Next.js",
    "Astro",
    "Node.js",
    "TypeScript",
    "Flutter",
    "Shopify API",
    "Razorpay Integration",
    "AI-Assisted Software Engineering",
    "LLM Integration (OpenAI, Gemini, Claude, AWS Bedrock)",
    "Application Security & Privacy-First Architecture",
    "AWS",
    "Firebase",
    "PostgreSQL",
    "MongoDB",
    "Playwright",
    "Vitest",
  ],
};

const professionalServiceEntity = {
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#service`,
  name: "Dhruv Bhagat — Website & App Development Surat",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/assets/dhruv.jpeg`,
  email: CONTACT_EMAIL,
  description:
    "Direct website development, e-commerce/Shopify stores, Android & iOS mobile app development, custom business software, and AI automation for businesses in Surat, Gujarat and worldwide.",
  address: {
    "@type": "PostalAddress",
    addressLocality: SURAT_GEO.city,
    addressRegion: SURAT_GEO.region,
    addressCountry: SURAT_GEO.countryCode,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: Number(SURAT_GEO.latitude),
    longitude: Number(SURAT_GEO.longitude),
  },
  areaServed: [
    { "@type": "City", name: "Surat" },
    ...SURAT_AREAS.map((area) => ({
      "@type": "Place",
      name: `${area}, Surat, Gujarat`,
    })),
    { "@type": "AdministrativeArea", name: "Gujarat" },
    { "@type": "Country", name: "India" },
  ],
  founder: { "@id": `${SITE_URL}/#person` },
  sameAs: [
    "https://github.com/bhaggat",
    "https://www.linkedin.com/in/bhagatdhruv/",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Website & Mobile App Development Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Website Development in Surat",
          url: `${SITE_URL}/website-development-surat/`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mobile App Development in Surat",
          url: `${SITE_URL}/app-development-surat/`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Software & Admin Panels",
          url: `${SITE_URL}/#services`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI Integration & Workflow Automation",
          url: `${SITE_URL}/#services`,
        },
      },
    ],
  },
};

export interface PrerenderPage {
  route: AppRoute;
  outputFile: string;
  headHtml: string;
  noscriptHtml: string;
}

export function getSeoPages(): PrerenderPage[] {
  const homeUrl = `${SITE_URL}/`;
  const homeTitle =
    "Dhruv Bhagat — Website & App Developer in Surat | Senior Full Stack Engineer";
  const homeDescription =
    "Dhruv Bhagat is a Surat-based Senior Full Stack Engineer with 8+ years of experience building fast, SEO-ready websites, e-commerce stores, and Android/iOS mobile apps for businesses in Surat, Gujarat, and remote teams worldwide.";
  const homeKeywords =
    "website developer in Surat, app developer in Surat, mobile app development Surat, freelance web developer Surat, ecommerce website developer Surat, Shopify developer Surat, Dhruv Bhagat, Senior Full Stack Developer, React Native, Next.js, Node.js, TypeScript, AWS, Gujarat";

  const homePage: PrerenderPage = {
    route: "/",
    outputFile: "dist/index.html",
    headHtml: buildHeadTags({
      title: homeTitle,
      description: homeDescription,
      keywords: homeKeywords,
      canonicalUrl: homeUrl,
      ogImageAlt: "Dhruv Bhagat — Website & App Developer in Surat, Gujarat",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: homeUrl,
            name: "Dhruv Bhagat — Website & App Developer in Surat",
            description: homeDescription,
            inLanguage: "en-IN",
            publisher: { "@id": `${SITE_URL}/#person` },
          },
          personEntity,
          professionalServiceEntity,
          buildFaqSchema(homeFaqs, homeUrl),
        ],
      },
    }),
    noscriptHtml: `<noscript>
      <div style="font-family: sans-serif; padding: 2rem; max-width: 800px; margin: 0 auto; line-height: 1.6;">
        <h1>${escapeHtml(homeTitle)}</h1>
        <p>${escapeHtml(homeDescription)}</p>
        <h2>Surat Website &amp; App Development Services</h2>
        <ul>
          <li><a href="/website-development-surat/">Website Development in Surat</a> — Business websites, Shopify &amp; Razorpay e-commerce stores, Next.js/React web apps, and local SEO setup.</li>
          <li><a href="/app-development-surat/">Mobile App Development in Surat</a> — Android &amp; iOS apps with React Native, Expo &amp; Flutter, offline-first B2B apps, Play Store &amp; App Store publishing.</li>
        </ul>
        <p>Contact: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> | <a href="https://github.com/bhaggat">GitHub</a> | <a href="https://www.linkedin.com/in/bhagatdhruv/">LinkedIn</a></p>
      </div>
    </noscript>`,
  };

  const servicePages: PrerenderPage[] = Object.values(suratLandingPages).map(
    (config) => {
      const pageUrl = `${SITE_URL}${config.route}`;
      const relOut = `dist${config.route}index.html`;
      return {
        route: config.route,
        outputFile: relOut,
        headHtml: buildHeadTags({
          title: config.title,
          description: config.description,
          keywords: config.keywords,
          canonicalUrl: pageUrl,
          ogImageAlt: config.ogImageAlt,
          jsonLd: {
            "@context": "https://schema.org",
            "@graph": [
              personEntity,
              professionalServiceEntity,
              {
                "@type": "Service",
                "@id": `${pageUrl}#service`,
                name: config.serviceName,
                serviceType: config.serviceType,
                description: config.serviceDescription,
                url: pageUrl,
                provider: { "@id": `${SITE_URL}/#service` },
                areaServed: [
                  { "@type": "City", name: "Surat" },
                  { "@type": "AdministrativeArea", name: "Gujarat" },
                  { "@type": "Country", name: "India" },
                ],
                hasOfferCatalog: {
                  "@type": "OfferCatalog",
                  name: config.serviceName,
                  itemListElement: config.offerings.map((offering) => ({
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: offering.title,
                      description: offering.description,
                    },
                  })),
                },
              },
              {
                "@type": "BreadcrumbList",
                "@id": `${pageUrl}#breadcrumb`,
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: homeUrl,
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: config.breadcrumbName,
                    item: pageUrl,
                  },
                ],
              },
              buildFaqSchema(config.faqs, pageUrl),
            ],
          },
        }),
        noscriptHtml: `<noscript>
      <div style="font-family: sans-serif; padding: 2rem; max-width: 800px; margin: 0 auto; line-height: 1.6;">
        <h1>${escapeHtml(config.h1)}</h1>
        <p>${escapeHtml(config.intro)}</p>
        <h2>Included Services</h2>
        <ul>
          ${config.offerings
            .map(
              (o) =>
                `<li><strong>${escapeHtml(o.title)}</strong>: ${escapeHtml(o.description)}</li>`,
            )
            .join("\n          ")}
        </ul>
        <p><a href="/">Back to Dhruv Bhagat Portfolio</a> | <a href="${config.siblingRoute}">${escapeHtml(config.siblingLabel)}</a></p>
        <p>Contact: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></p>
      </div>
    </noscript>`,
      };
    },
  );

  return [homePage, ...servicePages];
}

export function render(pathname = "/") {
  const html = renderToString(<App pathname={pathname} />);
  return { html };
}
