export type ProjectCategory =
  | "ai"
  | "mobile"
  | "extensions"
  | "enterprise";

export interface ProjectItem {
  title: string;
  description: string;
  highlights: string[];
  technologies: string[];
  thumbnail?: string;
  showFullImage?: boolean;
  invertImage?: boolean;
  backgroundColor?: string;
  cropIconBorder?: boolean;
  categories?: ProjectCategory[];
  tags?: string[];
  links?: {
    webLink?: string;
    githubLink?: string;
    playStoreLink?: string;
    appStore?: string;
    chromeWebStoreLink?: string;
    npmLink?: string;
    vscodeLink?: string;
    [key: string]: string | undefined;
  };
}

export const myDetails = {
  name: "Dhruv Bhagat",
  title: "Senior Full Stack Developer",
  tagline: "Shipping fast, high-quality & secure apps — amplified by AI.",
  statusBadge: "Senior Full Stack Engineer · Surat & Remote",
  location: "Surat, Gujarat, India",
  gitLink: "https://github.com/bhaggat",
  linkedinLink: "https://www.linkedin.com/in/bhagatdhruv/",
  email: "dhruvbhagat98@gmail.com",
  avatar: "dhruv.jpeg",
  resume: "Dhruv MERN CV.pdf",
  summary: [
    "8+ years building production web, mobile, and cloud systems across React.js, React Native, Next.js, Node.js, and AWS — now amplified by AI-assisted engineering workflows for faster delivery without compromising rigor.",
    "I focus on clean architecture, automated testing, and security-first design: from BYOK client-side encryption and offline-first privacy apps to SOC-II compliant enterprise platforms.",
    "Experienced technical lead who mentors developers, scopes roadmaps with stakeholders, and turns ambitious ideas into resilient, shipped software.",
  ],
};

export const heroMetrics = [
  {
    value: "8+ yrs",
    label: "Production Engineering",
  },
  {
    value: "10+",
    label: "Shipped Apps & Tools",
  },
  {
    value: "100%",
    label: "Test-Backed UI Systems",
  },
  {
    value: "SOC-II",
    label: "Enterprise Delivery",
  },
];

export const engineeringPillars = [
  {
    id: "ai-velocity",
    icon: "sparkles",
    eyebrow: "Speed With Substance",
    title: "AI-Accelerated Delivery",
    description:
      "Using AI-assisted coding, spec-driven workflows, and multi-model integrations to move from concept to production faster — while keeping architecture, readability, and maintainability strictly human-reviewed.",
    accent: "violet",
    capabilities: [
      "OpenAI, Gemini, Claude & AWS Bedrock",
      "Spec-driven, rapid prototyping to MVP",
      "Automated code review & refactor loops",
    ],
  },
  {
    id: "quality",
    icon: "gauge",
    eyebrow: "Zero Guesswork",
    title: "High-Quality Engineering",
    description:
      "Fast only matters when it stays reliable. I build with strict TypeScript, reusable Storybook systems, automated unit & E2E testing, and CI/CD pipelines that catch regressions before users do.",
    accent: "cyan",
    capabilities: [
      "Strict TypeScript & modular architecture",
      "Vitest, Jest & Playwright E2E coverage",
      "GitHub Actions, GitLab CI/CD & WCAG 2.1",
    ],
  },
  {
    id: "security",
    icon: "shield",
    eyebrow: "Built In, Not Bolted On",
    title: "Security & Privacy First",
    description:
      "Every layer is engineered for trust — from zero-middleman BYOK encryption and local-first SQLite/IndexedDB storage to hardened auth flows (AWS Cognito, 2FA, SSO) and SOC-II enterprise readiness.",
    accent: "emerald",
    capabilities: [
      "Client-side encrypted BYOK & local-first apps",
      "AWS Cognito, Firebase Auth, 2FA & SSO",
      "SOC-II ready cloud & API hardening",
    ],
  },
  {
    id: "scale",
    icon: "layers",
    eyebrow: "End-to-End Ownership",
    title: "Full-Stack & Mobile Scale",
    description:
      "One engineer bridging product UX, native mobile performance, real-time messaging, payments, and AWS cloud infrastructure — shipping across web, Android, iOS, Chrome Web Store, VS Code, and npm.",
    accent: "indigo",
    capabilities: [
      "React, Next.js, React Native & TurboModules",
      "Node.js microservices, Redis & PostgreSQL",
      "AWS ECS, S3, CloudFront & Rekognition",
    ],
  },
] as const;

export const deliveryWorkflow = [
  {
    step: "01",
    title: "Spec & Architect",
    description:
      "Clarify edge cases, threat models, data schemas, and clear technical specs before writing code.",
    icon: "terminal",
  },
  {
    step: "02",
    title: "AI-Assisted Build",
    description:
      "Leverage modern AI tooling to accelerate boilerplate, UI polish, and iteration under strict code standards.",
    icon: "sparkles",
  },
  {
    step: "03",
    title: "Test & Harden",
    description:
      "Validate with strict types, Vitest/Jest/Playwright suites, input validation (Joi), and security checks.",
    icon: "shield",
  },
  {
    step: "04",
    title: "Ship & Observe",
    description:
      "Deploy via CI/CD to AWS, app stores, or web stores with crash reporting, monitoring, and clean docs.",
    icon: "rocket",
  },
] as const;

export const coreTechStack = [
  { name: "TypeScript", category: "Language & Safety" },
  { name: "React", category: "Web Frontend" },
  { name: "React Native", category: "Mobile Apps" },
  { name: "Next.js", category: "Full-Stack Web" },
  { name: "Node.js", category: "Backend & APIs" },
  { name: "OpenAI API", category: "AI & LLMs" },
  { name: "Gemini API", category: "AI & LLMs" },
  { name: "AWS", category: "Cloud & Infra" },
  { name: "PostgreSQL", category: "Relational DB" },
  { name: "MongoDB", category: "NoSQL DB" },
  { name: "Firebase", category: "BaaS & Sync" },
  { name: "Docker", category: "Containers" },
  { name: "Playwright", category: "E2E Testing" },
  { name: "Vitest", category: "Unit Testing" },
  { name: "Socket.io", category: "Real-Time" },
  { name: "Stripe", category: "Payments" },
];

export const workExperience = [
  {
    role: "Senior Software Engineer",
    company: "Jeavio Private Limited",
    companyUrl: "https://jeavio.com",
    logo: "jeavio.png",
    location: "Remote",
    start: "Jan 2025",
    end: "Present",
    responsibilities: [
      "Architecting robust backend systems and designing scalable database schemas for high-concurrency applications.",
      "Implementing and optimizing image analysis and facial recognition features using AWS Rekognition.",
      "Developing microservices and serverless functions to enhance system modularity and efficiency.",
      "Collaborating with stakeholders to translate business requirements into technical architectures.",
      "Leading technical discussions and ensuring code quality through peer reviews and best practices.",
    ],
  },
  {
    role: "Technical Team Leader",
    company: "Webosmotic Pvt. Ltd.",
    companyUrl: "https://webosmotic.com/",
    logo: "webosmotic.png",
    location: "Surat",
    start: "Sept 2022",
    end: "Nov 2024",
    responsibilities: [
      "Led a cross-functional team of developers to deliver web and mobile applications.",
      "Managed client communication, project estimation, timelines, and delivery roadmaps.",
      "Developed and deployed 5+ mobile applications on Google Play Store and Apple App Store.",
      "Managed cloud infrastructure and deployments on AWS.",
    ],
  },
  {
    role: "Senior Software Developer",
    company: "Webosmotic Pvt. Ltd.",
    companyUrl: "https://webosmotic.com/",
    logo: "webosmotic.png",
    location: "Surat",
    start: "Jul 2021",
    end: "Sept 2022",
    responsibilities: [
      "Implemented real-time features such as live streaming and messaging using Socket.io, Firebase, Pusher.js, and Agora.io.",
      "Optimized frontend and backend performance to support production scalability.",
      "Trained interns and mentored junior engineers on architecture and code quality.",
      "Collaborated directly with clients to clarify requirements and ship iterations fast.",
    ],
  },
  {
    role: "Mobile Application Developer",
    company: "Webosmotic Pvt. Ltd.",
    companyUrl: "https://webosmotic.com/",
    logo: "webosmotic.png",
    location: "Surat",
    start: "Jul 2019",
    end: "Jul 2021",
    responsibilities: [
      "Built and deployed cross-platform mobile applications using Ionic and React Native.",
      "Developed Angular dashboards and admin modules for client platforms.",
    ],
  },
  {
    role: "App & Web Developer",
    company: "Bcube Solutions",
    companyUrl: "https://bcubesolutions.com/",
    logo: "bcube.gif",
    location: "Surat",
    start: "Jul 2018",
    end: "Jul 2019",
    responsibilities: [
      "Developed responsive web applications using HTML5, CSS3, Bootstrap, jQuery, and JavaScript.",
      "Built progressive web applications (PWAs) with Capacitor.",
    ],
  },
  {
    role: "Intern",
    company: "Bcube Solutions",
    companyUrl: "https://bcubesolutions.com/",
    logo: "bcube.gif",
    location: "Surat",
    start: "Jan 2018",
    end: "Jul 2018",
    responsibilities: [
      "Assisted in building responsive web applications using HTML5, CSS3, Bootstrap, jQuery, and JavaScript.",
      "Contributed to cross-platform PWA builds with Capacitor.",
    ],
  },
];

export const education = [
  {
    institution: "Bhagwan Mahavir College Of Management, Surat",
    degree: "Master of Computer Applications (Integrated)",
    duration: "March 2013 - March 2018",
  },
  {
    institution: "T & TV Nanpura School, Surat",
    degree: "HSC (Gujarat Board)",
    duration: "March 2011 - March 2013",
  },
];

export const skills = {
  technical: {
    "AI & Developer Velocity": [
      "AI-Assisted Workflows",
      "AWS Bedrock",
      "OpenAI API",
      "Gemini API",
      "Claude / Anthropic",
      "AWS Rekognition",
      "Python",
    ],
    "Security & Privacy": [
      "BYOK Encryption",
      "Local-First Privacy",
      "AWS Cognito",
      "2FA & SSO",
      "Joi Validation",
      "SOC-II Ready Systems",
    ],
    Frontend: [
      "React.js",
      "Next.js",
      "Astro",
      "React Native",
      "Expo",
      "Kotlin",
      "Flutter",
      "Ionic 5",
      "Angular (6)",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    Backend: ["Node.js", "Express.js", "REST API", "Microservices"],
    Database: [
      "PostgreSQL",
      "MongoDB (NoSQL)",
      "SQLite (On Mobile)",
      "Redis (In Memory)",
      "InfluxDB (Analytics)",
      "IndexedDB",
    ],
    Firebase: [
      "Auth",
      "Firestore",
      "Realtime Database",
      "Messaging/Notifications",
      "Storage",
      "Crashlytics",
    ],
    "State Management": [
      "Redux Toolkit",
      "RTK Query",
      "Redux Core",
      "Context API",
      "DVA",
    ],
    "DevOps & Cloud": [
      "AWS (EC2, S3, CloudFront, ECS, Bedrock)",
      "Docker",
      "GitHub Actions",
      "GitLab CI/CD",
    ],
    "Real-Time & Integrations": [
      "Socket.io",
      "Pusher.js",
      "Agora.io",
      "Shopify API",
      "ClickUp API",
    ],
    Payments: [
      "Stripe",
      "Razorpay",
      "Google In-App Purchase",
      "Apple In-App Purchase",
    ],
    "Testing & UI": [
      "Playwright",
      "Vitest",
      "Jest",
      "Storybook",
      "Puppeteer",
      "Axe Core",
      "MUI",
      "AntD",
      "React Native Paper",
    ],
    "Code Quality & A11y": [
      "TypeScript",
      "ESLint",
      "Prettier",
      "WCAG 2.1",
      "i18n",
    ],
  },
  soft: [
    "AI-Native Spec-Driven Delivery",
    "Architecture & Technical Leadership",
    "Agile Execution & Rapid Iteration",
    "Mentoring & Cross-Functional Collaboration",
  ],
};

export const personalProjects: ProjectItem[] = [
  {
    title: "No Buzz",
    description:
      "A calm focus companion and mindful 30-second app pause shield with daily Rule of 3, ambient soundscapes, and a quiet notification digest.",
    categories: ["mobile"],
    tags: ["Local-First", "Privacy-First", "Android"],
    highlights: [
      "30-Second App Pause Shield: Intercepts distracting apps via Android AccessibilityService with your active intention and scheduled Morning Shield.",
      "Calm Focus & Rule of 3: Combines 6 focus modes, ambient soundscapes (Brown/Pink/White/Rain), 4-4-6 breathing, and Mind Parking.",
      "Quiet Digest & Local-First Sync: Groups muted notifications into a post-session digest with SQLite storage and optional Firebase sync.",
    ],
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "SQLite",
      "Firebase",
      "Firestore",
      "Kotlin",
      "Android",
    ],
    thumbnail: "no-buzz.png",
    showFullImage: true,
    backgroundColor: "#141927",
    links: {
      webLink: "https://nobuzz.bhaggat.in",
      playStoreLink:
        "https://play.google.com/store/apps/details?id=nobuzz.bhaggat.in",
    },
  },
  {
    title: "Rewriter AI",
    description:
      "Inline AI text assistant to rewrite, refine, or summarize text on any webpage using your own API keys.",
    categories: ["ai", "extensions"],
    tags: ["AI-Powered", "BYOK Encrypted", "Zero Middleman"],
    highlights: [
      "Inline Text Rewriter: Select text on any webpage (Alt+Shift+R or context menu) to rewrite inline, fix grammar, adjust tone, or run custom AI prompts.",
      "Multi-Model Chat Assistant: Toolbar popup supporting leading AI models (OpenAI, Gemini, Claude, Grok, Groq, Mistral, and OpenRouter).",
      "Privacy-First & BYOK: Operates 100% client-side with no middleman servers; API keys are encrypted and stored locally.",
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Chrome Extension",
      "OpenAI API",
      "Gemini API",
    ],
    thumbnail: "rewriter-ai.png",
    showFullImage: true,
    links: {
      webLink: "https://rewriter.bhaggat.in/",
      githubLink: "https://github.com/bhaggat/rewriter-ai",
      chromeWebStoreLink:
        "https://chromewebstore.google.com/detail/rewriter-ai/dfeikdphcfjnkdeolkcnblpdokkcddlm?authuser=0&hl=en-GB",
    },
  },
  {
    title: "FocusMask",
    description:
      "A Chrome extension that plays one-click focus sounds (brown, pink & white noise, nature) and auto-pauses whenever another tab plays audio.",
    categories: ["extensions"],
    tags: ["Offline & Private", "Zero Trackers", "E2E Tested"],
    highlights: [
      "Smart Auto-Pause: Detects audible tabs and pauses for calls or videos, resuming when they go quiet; also pauses on screen lock.",
      "Offline & Private: 8 procedurally synthesized sounds via Web Audio, custom uploads in IndexedDB, no trackers, 106 KB package.",
      "Focus Tools: Break reminders with chime countdown, sleep timer, toolbar badge, and headphone/media-key control.",
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Chrome Extension",
      "Web Audio API",
      "IndexedDB",
      "Playwright",
    ],
    thumbnail: "focusmask.png",
    showFullImage: true,
    links: {
      webLink: "https://focusmask.bhaggat.in",
      githubLink: "https://github.com/bhaggat/focus-mask-extension",
      chromeWebStoreLink:
        "https://chromewebstore.google.com/detail/focusmask-%E2%80%93-focus-sounds/fbbgelepmidgecbhggehgkldeommhpma?hl=en-GB&authuser=0",
    },
  },
  {
    title: "LoopTube",
    description:
      "A Chrome extension to loop & repeat any YouTube video or A-B section, with per-video localStorage memory, repeat counter, timeline markers, and keyboard shortcuts.",
    categories: ["extensions"],
    tags: ["Manifest V3", "E2E Tested", "Open Source"],
    highlights: [
      "In-Player UI: Seamlessly injected loop button into YouTube's native controls, only visible when controls are shown.",
      "A-B Section Repeat: Dual-handle timeline scrubber with draggable markers drawn directly on YouTube's progress bar.",
      "Smart Memory: Saves up to 5 loops per video in localStorage, auto-restored on revisit with zero config.",
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Chrome Extension",
      "Manifest V3",
      "Playwright",
    ],
    thumbnail: "looptube.png",
    showFullImage: true,
    links: {
      webLink: "https://looptube.bhaggat.in",
      githubLink: "https://github.com/bhaggat/looptube-extension",
    },
  },
  {
    title: "Split Easy",
    description:
      "A sleek expense-sharing web & Android app to easily track shared expenses, split bills, and settle balances with friends & family.",
    categories: ["mobile"],
    tags: ["Web + Android", "Real-Time Sync"],
    highlights: [
      "Expense Tracking: Add, categorize, and monitor shared expenses with real-time analytics and visual charts.",
      "Group Management: Create and organize multiple groups for trips, households, and social circles.",
      "Smart Bill Splitting: Split expenses equally, by percentage, or custom amounts with automated debt simplification.",
    ],
    technologies: ["React.js", "TypeScript", "CSS", "Firebase", "Firestore"],
    thumbnail: "split-easy.svg",
    showFullImage: true,
    links: {
      webLink: "https://split-easy.bhaggat.in/home",
      playStoreLink:
        "https://play.google.com/store/apps/details?id=io.bhagatdhruv.spliteasy",
    },
  },
  {
    title: "Xpenso",
    description:
      "An offline-first personal finance app built with SQLite for instant expense tracking and intelligent spending insights.",
    categories: ["mobile"],
    tags: ["Offline-First", "Local Privacy"],
    highlights: [
      "Offline Storage: High-performance SQLite database for zero-latency local expense storage and privacy.",
      "Intuitive Spending UI: Smart expense categorization, automatic suggestions, and visual spending summaries.",
    ],
    technologies: ["Ionic 4", "React Native", "SQLite"],
    thumbnail: "xpenso.png",
    links: {
      webLink: "https://xpenso.bhaggat.in",
      playStoreLink:
        "https://play.google.com/store/apps/details?id=io.bhagatdhruv.xpenso2",
    },
  },
  {
    title: "Kachuful Score Tracker",
    description:
      "A modern, responsive web & Android app with offline PWA support for tracking scores in the traditional Gujarati card game Kachuful.",
    categories: ["mobile"],
    tags: ["Offline PWA", "Web + Android"],
    highlights: [
      "Multi-Player Support: Track scores for up to 8 players simultaneously with flexible round-based rules.",
      "Progressive Web App: Fully installable PWA featuring offline functionality and instant state recovery.",
      "Smart Score Engine: Automated real-time score calculations, customizable game rules, and game history tracking.",
    ],
    technologies: ["React.js", "TypeScript", "CSS"],
    thumbnail: "kachuful.png",
    showFullImage: true,
    links: {
      webLink: "https://kachuful.bhaggat.in/home",
      playStoreLink:
        "https://play.google.com/store/apps/details?id=io.bhagatdhruv.kachuful",
    },
  },
  {
    title: "Scheduled Website Opener",
    description:
      "A productivity Chrome extension that automates website launching on customizable daily, weekly, or annual schedules.",
    categories: ["extensions", "ai"],
    tags: ["Automation", "Chrome Web Store"],
    highlights: [
      "Flexible Scheduling: Schedule specific URLs to open automatically on recurring times or dates.",
      "Browser Startup Triggers: Configure key dashboards and links to launch automatically upon Chrome startup.",
    ],
    technologies: ["React.js", "Chrome Extension"],
    thumbnail: "chrome-schaduler.png",
    showFullImage: true,
    cropIconBorder: true,
    links: {
      webLink: "https://scheduler.bhaggat.in",
      githubLink: "https://github.com/bhaggat/chrome-scheduler",
      chromeWebStoreLink:
        "https://chromewebstore.google.com/detail/scheduled-website-opener/peimippheccjbhianpahacphickkbbjl?authuser=0&hl=en-GB",
    },
  },
  {
    title: "Git Pull Watched",
    description:
      "A developer productivity VS Code extension that automatically runs database migrations and custom scripts after git pull.",
    categories: ["extensions", "ai"],
    tags: ["DevTool Automation", "VS Code Marketplace"],
    highlights: [
      "Auto File Detection: Detects changes in critical files like schema.prisma or package.json following git pull.",
      "Custom Script Execution: Automatically triggers CLI commands or build scripts to keep dev environments synchronized.",
      "Multi-Environment Support: Flexible per-repository configuration with custom execution rules.",
    ],
    technologies: ["VS Code Extension", "TypeScript", "Node.js"],
    thumbnail: "git-pull-watched.png",
    showFullImage: true,
    cropIconBorder: true,
    links: {
      vscodeLink:
        "https://marketplace.visualstudio.com/items?itemName=DhruvBhagat.git-pull-watched",
    },
  },
  {
    title: "React Native SMS Module",
    description:
      "A modern React Native library for Android to query, filter, and monitor incoming SMS messages with real-time event triggers.",
    categories: ["mobile"],
    tags: ["Open Source", "TurboModule", "npm"],
    highlights: [
      "Real-Time SMS Listener: Subscribes to incoming SMS events with low-latency device event listeners.",
      "Inbox Querying & Filtering: Advanced inbox searching by sender, keywords, date ranges, and read status.",
      "TurboModule Architecture: Built with React Native's New Architecture for maximum native execution speed.",
    ],
    technologies: ["React Native", "NPM Package", "TypeScript"],
    thumbnail: "Npm-logo.svg.png",
    links: {
      npmLink: "https://www.npmjs.com/package/react-native-sms-module",
      githubLink: "https://github.com/bhaggat/react-native-sms-module",
    },
  },
];

export const webosmoticProjects: ProjectItem[] = [
  {
    title: "Guidy Tool",
    description:
      "An accessibility widget and multilingual backend service to enhance website inclusivity.",
    categories: ["enterprise"],
    tags: ["WCAG Compliance", "CI/CD"],
    highlights: [
      "Developed an accessibility widget with screen readers, voice navigation, customizable font/cursor settings, and multilingual support.",
      "Integrated WCAG compliance checks, improving client websites' accessibility scores by 30%.",
      "Managed automated deployments from GitLab to AWS EC2.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "HTML",
      "CSS",
      "Vanilla JavaScript",
      "GitLab Actions (CI/CD)",
      "Accessibility",
      "Puppeteer",
      "AWS S3",
      "AWS EC2",
    ],
    thumbnail: "guidy.png",
    backgroundColor: "#f1f5f9",
  },
  {
    title: "NDA Signed (Component Storybooks)",
    description:
      "Highly customizable components represented in Storybook with comprehensive test coverage.",
    categories: ["enterprise"],
    tags: ["100% Test Coverage", "Design System"],
    highlights: [
      "Highly customizable components for multiple projects represented in Storybook.",
      "Implemented 100% test coverage using Vitest and Playwright.",
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Storybook",
      "Vitest",
      "Playwright",
    ],
    thumbnail: "nda.png",
  },
  {
    title: "NDA Signed (Real-time Q&A Platform)",
    description:
      "A large-scale app enabling real-time customer support and messaging.",
    categories: ["enterprise"],
    tags: ["High Scale", "Real-Time"],
    highlights: [
      "Led development for a platform used by clients like Microsoft and TikTok.",
      "Integrated Pusher.js/Socket.io for real-time data handling, supporting thousands of users.",
    ],

    technologies: [
      "React Native",
      "React.js",
      "Node.js",
      "Socket.io",
      "TypeScript",
    ],
    thumbnail: "pubble.jpeg",
  },
  {
    title: "NDA Signed (Mortgage Loan Platform)",
    description:
      "Enhanced usability for mortgage-related workflows with backend integration.",
    categories: ["enterprise"],
    tags: ["Workflow Automation"],
    highlights: [
      "Refactored complex form fields and integrated ClickUp for backend management.",
      "Enhanced usability and data handling for core workflows.",
    ],
    technologies: ["React.js", "ClickUp API"],
    thumbnail: "lendai-logo.svg",
    backgroundColor: "#f1f5f9",
  },
  {
    title: "Food Detective",
    description:
      "An AI-powered app for instant product categorization and allergen detection.",
    categories: ["ai", "mobile"],
    tags: ["AI-Powered", "Mobile App"],
    highlights: [
      "Built an AI-driven app to scan product ingredients and categorize them as Vegetarian, Non-Vegetarian, or Vegan.",
      "Implemented allergen detection and dietary guidance, enhancing user engagement.",
    ],
    technologies: ["React Native"],
    thumbnail: "Food-Detective-Logo.webp",
  },
  {
    title: "Cultisan",
    description:
      "A marketplace app connecting farmers and makers with end-users.",
    categories: ["mobile"],
    tags: ["Marketplace", "Stripe Payments"],
    highlights: [
      "Developed a marketplace app for connecting farmers and makers.",
      "Implemented video content sharing and integrated Shopify stores with Stripe payments.",
    ],
    technologies: [
      "React Native",
      "Firebase",
      "Firestore",
      "Shopify API",
      "Stripe",
    ],
    thumbnail: "cultisan.png",
  },
  {
    title: "Gorilla Fit / Welnes",
    description:
      "Fitness and wellness apps offering personalized challenges and nutrition plans.",
    categories: ["mobile"],
    tags: ["Secure Payments", "Mobile App"],
    highlights: [
      "Created fitness and wellness apps with personalized challenges and nutrition plans.",
      "Integrated secure payments via Stripe and Apple In-App Purchases.",
    ],
    technologies: [
      "React Native",
      "Firestore",
      "Stripe",
      "Apple In-App Purchases",
    ],
    thumbnail: "welnes.webp",
    backgroundColor: "#0F5171",
  },
  {
    title: "AIoT Toolkit",
    description:
      "An app for streamlined employee and device management with Bluetooth support.",
    categories: ["mobile", "enterprise"],
    tags: ["2FA & SSO", "Bluetooth IoT"],
    highlights: [
      "Developed an app with Bluetooth connectivity and secure login using 2FA and SSO.",
      "Streamlined employee and device management workflows.",
    ],
    technologies: ["React Native", "Bluetooth"],
    thumbnail: "aio-toolkit.webp",
  },
  {
    title: "React Gantt",
    description:
      "A high-performance Gantt chart library for React applications.",
    categories: ["enterprise"],
    tags: ["Zero Dependencies", "Virtualized"],
    highlights: [
      "Built a custom Gantt chart library without third-party dependencies.",
      "Optimized performance for large datasets using virtualization.",
    ],
    technologies: ["React.js", "NPM Package"],
    thumbnail: "gantt.png",
    backgroundColor: "#f1f5f9",
  },
  {
    title: "NDA Signed (B2B Sales App)",
    description: "A sales rep management app with offline capabilities.",
    categories: ["mobile", "enterprise"],
    tags: ["AWS Cognito", "Offline-First"],
    highlights: [
      "Developed an offline-enabled app for sales reps with QR code scanning.",
      "Integrated secure authentication using AWS Cognito.",
    ],
    technologies: ["Ionic 4", "SQLite", "Bluetooth"],
    thumbnail: "nda.png",
  },
  {
    title: "Fiction Friendzy",
    description:
      "A proof-of-concept mobile game exploring user engagement strategies.",
    categories: ["mobile"],
    tags: ["Flutter", "Play Store"],
    highlights: [
      "Developed a POC game app exploring game mechanics and user journeys.",
      "Deployed the first mobile game project to the Play Store.",
    ],
    technologies: ["Flutter", "Firestore"],
    thumbnail: "fiction-frenzy-1-1.png",
  },
];

export const bcubeProjects: ProjectItem[] = [
  {
    title: "Helping Hand Apps",
    description:
      "Assisted in developing multiple utility apps and static websites.",
    categories: ["mobile"],
    tags: ["Web & Mobile"],
    highlights: [
      "Worked on projects like Mansons, Carpenter Guru, Realty Xchange, and RCSR.",
      "Developed admin modules and static websites.",
    ],
    technologies: ["Ionic", "CakePHP", "HTML", "CSS"],
    thumbnail: "misc.webp",
  },
];

export const jeavioProjects: ProjectItem[] = [
  {
    title: "Distinct",
    description:
      "Live Data Intelligence platform for Global Brands. A purpose-built tech infrastructure for live experiences that captures intelligence from every interaction to drive real-time optimization and measurable valuation.",
    categories: ["ai", "enterprise"],
    tags: ["SOC-II Certified", "AWS Rekognition", "Enterprise"],
    highlights: [
      "Live Optimization Data that improves experiences in real-time.",
      "Unified ROI Measurement to quantify activation performance across all touchpoints.",
      "Patent-Pending Tech Process that transforms live data into measurable valuation intelligence.",
      "Enterprise-ready infrastructure that is SOC-II certified and procurement-ready.",
    ],
    backgroundColor: "#FFFFFF",
    links: {
      webLink: "https://distinct.so/",
    },
    technologies: [
      "React.js",
      "Node.js",
      "Storybook",
      "PostgreSQL",
      "MongoDB",
      "Amazon Rekognition",
      "AWS ECS",
      "AWS S3",
      "Python",
    ],
    thumbnail: "distinct.svg",
  },
];
