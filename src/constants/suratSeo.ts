export const SITE_URL = "https://www.bhaggat.in";
export const SITE_NAME = "Dhruv Bhagat";
export const CONTACT_EMAIL = "dhruvbhagat98@gmail.com";

export const SURAT_GEO = {
  city: "Surat",
  region: "Gujarat",
  regionCode: "IN-GJ",
  country: "India",
  countryCode: "IN",
  latitude: "21.1702",
  longitude: "72.8311",
} as const;

export const SURAT_AREAS = [
  "Vesu",
  "Adajan",
  "Piplod",
  "Athwa",
  "City Light",
  "Varachha",
  "Katargam",
  "Ring Road",
  "Nanpura",
  "Althan",
  "Ghod Dod Road",
  "Dumas Road",
  "Pal",
  "Udhna",
  "Sachin",
] as const;

export const SURAT_INDUSTRIES = [
  "Textile & Saree Businesses",
  "Diamond & Jewellery Brands",
  "Real Estate & Builders",
  "Clinics, Doctors & Wellness",
  "Restaurants, Cafes & Cloud Kitchens",
  "Retail & D2C E-commerce",
  "Startups & SaaS Founders",
  "Logistics & Manufacturing",
] as const;

export interface ServiceOffering {
  id: string;
  icon: "globe" | "smartphone" | "layers" | "sparkles";
  eyebrow: string;
  title: string;
  description: string;
  accent: "violet" | "cyan" | "emerald" | "indigo";
  deliverables: string[];
  href: string;
  ctaLabel: string;
}

export const suratServices: ServiceOffering[] = [
  {
    id: "web-dev",
    icon: "globe",
    eyebrow: "Web Development · Surat",
    title: "Business & E-commerce Websites",
    description:
      "Fast, mobile-friendly, SEO-ready websites built to convert Surat customers on Google — from company sites and landing pages to Shopify and custom online stores.",
    accent: "cyan",
    deliverables: [
      "Custom React, Next.js & Astro sites",
      "Shopify & Razorpay e-commerce stores",
      "Local SEO, Core Web Vitals & analytics",
    ],
    href: "/website-development-surat/",
    ctaLabel: "Website Dev in Surat",
  },
  {
    id: "app-dev",
    icon: "smartphone",
    eyebrow: "Mobile Apps · Surat",
    title: "Android & iOS Mobile Apps",
    description:
      "Production-ready customer apps, delivery apps, booking apps, and offline-first staff apps — shipped to both Google Play Store and Apple App Store.",
    accent: "violet",
    deliverables: [
      "React Native, Expo & Flutter apps",
      "Play Store & App Store launch support",
      "Push notifications, payments & offline sync",
    ],
    href: "/app-development-surat/",
    ctaLabel: "App Dev in Surat",
  },
  {
    id: "custom-software",
    icon: "layers",
    eyebrow: "Web Apps & Dashboards",
    title: "Custom Software & Admin Panels",
    description:
      "Tailored CRMs, inventory/order trackers, B2B dealer portals, and internal dashboards that replace messy spreadsheets for growing Surat businesses.",
    accent: "indigo",
    deliverables: [
      "Node.js, PostgreSQL & MongoDB backends",
      "Role-based access, 2FA & secure auth",
      "Automated backups & AWS cloud hosting",
    ],
    href: "#contact",
    ctaLabel: "Discuss Your Software",
  },
  {
    id: "ai-automation",
    icon: "sparkles",
    eyebrow: "AI-Native Advantage",
    title: "AI Integration & Workflow Automation",
    description:
      "Add practical AI features to your website or app — smart inquiry assistants, document parsing, automated summaries, and multi-model LLM integrations.",
    accent: "emerald",
    deliverables: [
      "OpenAI, Gemini, Claude & AWS Bedrock",
      "Privacy-first & encrypted API key handling",
      "Faster MVP delivery with automated testing",
    ],
    href: "#contact",
    ctaLabel: "Plan an AI Feature",
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const homeFaqs: FAQItem[] = [
  {
    question: "Do you build websites and mobile apps for businesses in Surat?",
    answer:
      "Yes. I am based in Surat, Gujarat and work directly with local businesses, startups, and founders across Vesu, Adajan, Piplod, Athwa, Varachha, Katargam, Ring Road, and surrounding areas to design, build, and launch custom websites, e-commerce stores, and Android/iOS mobile apps.",
  },
  {
    question: "Can we meet in person in Surat to discuss a project?",
    answer:
      "Yes. For Surat-based clients, I can coordinate an initial in-person meeting or video call to understand your business goals, scope the right features, and share a clear timeline before development begins.",
  },
  {
    question: "What types of websites and apps do you develop?",
    answer:
      "I build fast SEO-ready business websites, landing pages, Shopify and custom e-commerce stores with Razorpay/Stripe payments, Android & iOS mobile apps (React Native, Expo, Flutter), B2B portals, CRM/admin dashboards, and AI-powered tools.",
  },
  {
    question: "How long does it take to build a website or mobile app?",
    answer:
      "Timelines depend on scope and features. A focused business website or landing page is typically delivered much faster than a custom e-commerce store or multi-platform mobile app. After a short discovery call, you receive a written milestone plan with realistic delivery dates.",
  },
  {
    question: "Do you handle domain, hosting, SEO setup, and Play Store / App Store publishing?",
    answer:
      "Yes. Every project can include full deployment — AWS or modern cloud hosting, SSL, Google Search Console & technical SEO basics, plus end-to-end Google Play Store and Apple App Store submission for mobile apps.",
  },
  {
    question: "What are the advantages of hiring a senior developer directly instead of a large agency?",
    answer:
      "You speak directly with the engineer who architects, codes, tests, and ships your product — with 8+ years of production experience, no agency middlemen, transparent code ownership, strict security practices, and faster iteration.",
  },
];

export interface SuratLandingConfig {
  route: "/website-development-surat/" | "/app-development-surat/";
  shortLabel: string;
  breadcrumbName: string;
  title: string;
  description: string;
  keywords: string;
  ogImageAlt: string;
  serviceType: string;
  serviceName: string;
  serviceDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  primaryCtaLabel: string;
  primaryMailSubject: string;
  siblingRoute: "/website-development-surat/" | "/app-development-surat/";
  siblingLabel: string;
  siblingDescription: string;
  offerings: {
    title: string;
    description: string;
    bullets: string[];
  }[];
  whyChoose: {
    title: string;
    description: string;
  }[];
  process: {
    step: string;
    title: string;
    description: string;
  }[];
  featuredProjectTitles: string[];
  faqs: FAQItem[];
}

export const suratLandingPages: Record<
  "/website-development-surat/" | "/app-development-surat/",
  SuratLandingConfig
> = {
  "/website-development-surat/": {
    route: "/website-development-surat/",
    shortLabel: "Website Dev",
    breadcrumbName: "Website Development in Surat",
    title:
      "Website Developer in Surat — Custom, SEO & E-commerce Websites | Dhruv Bhagat",
    description:
      "Hire a senior freelance website developer in Surat, Gujarat. Custom business websites, Shopify & Razorpay e-commerce stores, Next.js/React web apps, local SEO setup, and fast mobile-first delivery.",
    keywords:
      "website developer in Surat, web development Surat, freelance web developer Surat, ecommerce website developer Surat, Shopify developer Surat, Next.js developer Surat, React developer Surat, business website design Surat, web app developer Gujarat, SEO friendly website Surat",
    ogImageAlt: "Dhruv Bhagat — Senior Website Developer in Surat, Gujarat",
    serviceType: "Website Development & E-commerce Engineering",
    serviceName: "Website Development Services in Surat",
    serviceDescription:
      "Custom business websites, Shopify and Razorpay e-commerce stores, SEO-ready landing pages, and full-stack web applications built in Surat, Gujarat.",
    eyebrow: "SURAT, GUJARAT · WEBSITE DEVELOPMENT",
    h1: "Website Developer in Surat for Fast, SEO-Ready Business & E-commerce Sites",
    intro:
      "Get a modern, mobile-first website built directly by a senior full-stack engineer based in Surat with 8+ years of experience. Designed to load fast, rank on Google, and turn local visitors into real inquiries and orders.",
    primaryCtaLabel: "Request a Website Quote",
    primaryMailSubject: "Website Development Inquiry - Surat",
    siblingRoute: "/app-development-surat/",
    siblingLabel: "Looking for an Android or iOS app instead?",
    siblingDescription:
      "Explore Mobile App Development in Surat — React Native, Expo, Flutter, Play Store & App Store launches.",
    offerings: [
      {
        title: "Business & Company Websites",
        description:
          "Clean, credible websites for Surat manufacturers, builders, clinics, consultants, textile houses, and service businesses.",
        bullets: [
          "Mobile-first responsive layout for phone & desktop",
          "Inquiry forms, email & clear local contact CTAs",
          "Built for speed and strong Core Web Vitals",
        ],
      },
      {
        title: "E-commerce & Shopify Stores",
        description:
          "Sell sarees, garments, jewellery, or D2C products online with smooth checkout, product catalogs, and inventory control.",
        bullets: [
          "Shopify API & custom storefront development",
          "Razorpay & Stripe payment gateway integration",
          "Order tracking, GST-ready workflows & mobile checkout",
        ],
      },
      {
        title: "Custom Web Apps & Admin Panels",
        description:
          "Replace manual spreadsheets with secure web portals for dealer orders, inventory, staff management, or customer bookings.",
        bullets: [
          "React.js, Next.js, Node.js, PostgreSQL & MongoDB",
          "Role-based access, 2FA/SSO & encrypted storage",
          "Scalable AWS cloud deployment & monitoring",
        ],
      },
      {
        title: "Technical & Local SEO Setup",
        description:
          "Every site ships with clean semantic HTML, structured data, sitemap, and search-friendly architecture from day one.",
        bullets: [
          "Pre-rendered static HTML for instant crawling",
          "Schema.org JSON-LD (Local / Service / FAQ)",
          "Google Search Console & metadata setup",
        ],
      },
    ],
    whyChoose: [
      {
        title: "Direct Senior Engineer",
        description:
          "No junior handoffs or agency delays. You work directly with an engineer who has shipped enterprise SOC-II platforms and 10+ live products.",
      },
      {
        title: "Built for Google Speed",
        description:
          "Modern React, Next.js, and Astro architectures with static pre-rendering, optimized assets, and clean accessibility.",
      },
      {
        title: "Security & Full Ownership",
        description:
          "You own your domain, repository, and hosting. Built with strict TypeScript, input validation, HTTPS, and security-first defaults.",
      },
      {
        title: "Local Surat Understanding",
        description:
          "Available for in-person or video kickoff meetings in Surat — familiar with local textile, diamond, real estate, and D2C workflows.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Requirement Call",
        description:
          "Share your business goals, reference sites, and target customers in Surat or across India. You get a clear scope and milestone plan.",
      },
      {
        step: "02",
        title: "Design & Development",
        description:
          "Mobile-first UI and fast frontend/backend code built with modern tooling, AI-assisted velocity, and human-reviewed architecture.",
      },
      {
        step: "03",
        title: "SEO, Speed & QA",
        description:
          "Cross-device testing, metadata, structured data, sitemap, form verification, and performance checks before launch.",
      },
      {
        step: "04",
        title: "Launch & Handover",
        description:
          "Go live on your custom domain with SSL, analytics/Search Console guidance, and ongoing support options when you need updates.",
      },
    ],
    featuredProjectTitles: ["Distinct", "Split Easy", "Rewriter AI"],
    faqs: [
      {
        question: "How much does website development cost in Surat?",
        answer:
          "Pricing depends on whether you need a single-page business website, a multi-page SEO site, a Shopify/Razorpay e-commerce store, or a custom web application with an admin panel. Send your requirements via email for an honest, itemized quote with no hidden fees.",
      },
      {
        question: "Will my website rank on Google for Surat searches?",
        answer:
          "Every website is built with strong technical SEO foundations — fast loading speed, mobile responsiveness, clean headings, semantic HTML, pre-rendering, sitemap, and local Schema.org structured data. Ongoing ranking also improves when paired with your Google Business Profile and regular content updates.",
      },
      {
        question: "Can you integrate Razorpay, UPI, or Shopify for online orders?",
        answer:
          "Yes. I have hands-on experience integrating Razorpay, Stripe, and the Shopify API for Indian and global online stores, along with order confirmation workflows and secure checkout.",
      },
      {
        question: "Can you redesign my existing slow or outdated website?",
        answer:
          "Yes. I can rebuild legacy websites into fast, modern, mobile-friendly platforms while preserving your existing URL structure and search engine visibility using proper redirects and metadata.",
      },
      {
        question: "Do you provide hosting and maintenance after the website goes live?",
        answer:
          "Yes. I can set up hosting on AWS or modern cloud platforms under your own account so you keep 100% ownership, and offer support for future updates, new pages, or feature additions.",
      },
    ],
  },
  "/app-development-surat/": {
    route: "/app-development-surat/",
    shortLabel: "App Dev",
    breadcrumbName: "Mobile App Development in Surat",
    title:
      "Mobile App Developer in Surat — Android & iOS Apps | Dhruv Bhagat",
    description:
      "Hire a senior mobile app developer in Surat, Gujarat for Android & iOS apps. React Native, Expo & Flutter development, Play Store/App Store publishing, offline-first B2B apps, Razorpay & Firebase integration.",
    keywords:
      "app developer in Surat, mobile app development Surat, Android app developer Surat, iOS app developer Surat, React Native developer Surat, Flutter developer Surat, freelance app developer Surat, B2B app development Surat, Play Store app developer Gujarat, startup MVP app Surat",
    ogImageAlt: "Dhruv Bhagat — Senior Mobile App Developer in Surat, Gujarat",
    serviceType: "Mobile Application Development (Android & iOS)",
    serviceName: "Mobile App Development Services in Surat",
    serviceDescription:
      "Custom Android and iOS mobile application development using React Native, Expo, and Flutter, including backend APIs, payments, and Play Store / App Store publishing in Surat, Gujarat.",
    eyebrow: "SURAT, GUJARAT · MOBILE APP DEVELOPMENT",
    h1: "Mobile App Developer in Surat for Android & iOS Applications",
    intro:
      "Turn your business idea into a reliable Android and iOS app shipped directly by a senior mobile & full-stack engineer in Surat. 8+ years of experience with 5+ live store launches, offline-first B2B apps, real-time features, and secure backends.",
    primaryCtaLabel: "Request an App Quote",
    primaryMailSubject: "Mobile App Development Inquiry - Surat",
    siblingRoute: "/website-development-surat/",
    siblingLabel: "Need a website or admin dashboard too?",
    siblingDescription:
      "Explore Website Development in Surat — business sites, Shopify & Razorpay e-commerce, and custom web portals.",
    offerings: [
      {
        title: "Customer & E-commerce Apps",
        description:
          "Branded shopping, booking, catalog, and loyalty apps for Surat retail brands, jewellery/textile showrooms, restaurants, and clinics.",
        bullets: [
          "Single codebase for Android & iOS (React Native / Expo)",
          "Razorpay, Stripe & In-App Purchase payments",
          "Firebase push notifications & smooth native UX",
        ],
      },
      {
        title: "B2B Sales & Field Staff Apps",
        description:
          "Offline-first apps for sales reps, delivery teams, distributors, and factory floor staff — built to work reliably even with spotty networks.",
        bullets: [
          "Local SQLite offline storage & automatic sync",
          "QR/barcode scanning, Bluetooth & location flows",
          "Secure authentication with AWS Cognito or Firebase",
        ],
      },
      {
        title: "Startup MVP to Store Launch",
        description:
          "Go from concept to a tested, investor-ready mobile app and admin panel without wasting months on bloated teams.",
        bullets: [
          "End-to-end app + Node.js/Firebase backend + admin web",
          "Play Store & Apple App Store review & release handling",
          "Crashlytics monitoring & automated testing",
        ],
      },
      {
        title: "Real-Time & AI-Powered Apps",
        description:
          "Apps featuring live chat, video/audio streaming, real-time tracking, or intelligent AI features built safely for production.",
        bullets: [
          "Socket.io, Pusher.js & Agora.io real-time engines",
          "OpenAI, Gemini & Claude API integrations",
          "Privacy-first architecture & native Kotlin modules",
        ],
      },
    ],
    whyChoose: [
      {
        title: "Proven Store Launches",
        description:
          "Hands-on experience launching real apps on Google Play Store & Apple App Store — including No Buzz, Split Easy, Xpenso, and client apps.",
      },
      {
        title: "Full-Stack Ownership",
        description:
          "One senior engineer covering mobile app, backend APIs, database, admin dashboard, and cloud deployment so everything integrates cleanly.",
      },
      {
        title: "Offline-First & Reliable",
        description:
          "Strong track record building resilient SQLite-backed apps for real-world Indian network conditions and business-critical workflows.",
      },
      {
        title: "Clear Communication in Surat",
        description:
          "Direct updates, testable builds on your phone during development, and optional in-person project kickoff in Surat.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Scope & User Flows",
        description:
          "Map out screens, user roles (customer, staff, admin), payments, and MVP priorities before coding starts.",
      },
      {
        step: "02",
        title: "App & Backend Build",
        description:
          "Develop the Android/iOS app alongside APIs, database, and admin dashboard — sharing regular working builds you can test on your device.",
      },
      {
        step: "03",
        title: "Testing & Security",
        description:
          "Verify auth, payments, offline sync, edge cases, and device compatibility with automated checks and real-device QA.",
      },
      {
        step: "04",
        title: "Store Publish & Support",
        description:
          "Prepare screenshots, policies, and builds for Google Play Store and Apple App Store release, with Crashlytics monitoring enabled.",
      },
    ],
    featuredProjectTitles: ["No Buzz", "Split Easy", "Xpenso"],
    faqs: [
      {
        question: "Do you build both Android and iOS apps in Surat?",
        answer:
          "Yes. Using React Native (Expo) or Flutter, I build cross-platform apps that run smoothly on both Android and iOS from a single codebase — saving cost and maintenance time without sacrificing native performance.",
      },
      {
        question: "How much does it cost to develop a mobile app in Surat?",
        answer:
          "App cost depends on complexity — such as number of screens, user roles (customer/driver/admin), payment gateway, offline sync, real-time chat/tracking, and backend requirements. Share your idea via email for a clear, milestone-based estimate.",
      },
      {
        question: "Will you publish the app on Google Play Store and Apple App Store?",
        answer:
          "Yes. I assist with store listing setup, app signing, build generation, and handling review requirements so your app launches cleanly on both Google Play Store and Apple App Store under your own developer account.",
      },
      {
        question: "Can you also build the backend API and admin panel for my app?",
        answer:
          "Yes. As a full-stack engineer, I build the complete system — mobile app, Node.js/Firebase backend, PostgreSQL/MongoDB database, and a web admin panel to manage users, orders, and content.",
      },
      {
        question: "Do you have live apps I can check before ordering?",
        answer:
          "Yes. You can explore live published apps like No Buzz, Split Easy, Xpenso, and Kachuful Score Tracker directly from the Google Play Store links on this site.",
      },
    ],
  },
};

export type AppRoute =
  | "/"
  | "/website-development-surat/"
  | "/app-development-surat/";

export function normalizePathname(pathname?: string): AppRoute {
  if (!pathname) return "/";
  const clean = pathname.split("?")[0].split("#")[0].replace(/\/+$/, "");
  if (clean === "/website-development-surat") {
    return "/website-development-surat/";
  }
  if (clean === "/app-development-surat") {
    return "/app-development-surat/";
  }
  return "/";
}
