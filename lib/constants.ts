// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for every piece of content on the site.
// All facts here are taken from the resume — keep them in sync.
// Copy rule (Guidebook §5): write outcomes, not tools.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Canonical origin. Used by metadata, sitemap, robots and JSON-LD.
 * Change this one line when the custom domain is live.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://portfoilo-ten-alpha.vercel.app';

export const siteConfig = {
  name: 'Anurag Kumar',
  role: 'Full Stack Developer & AI Engineer',
  discipline: 'Full-stack products, payments and applied AI',

  /** The one-line promise. Outcome first, stack second. */
  headline: 'I build full-stack products, and the AI that runs inside them.',

  /** Supporting sentence — what a visitor gets by working with him. */
  subheadline:
    'Full-stack developer and AI engineer. I build the software businesses run on, front to back, and the AI features inside it. The paid membership I shipped for a startup earned Rs. 50,000 on its launch day.',

  /** Short version used in metadata and cards. */
  summary:
    'Full Stack Developer and AI Engineer with hands-on experience building scalable, production-ready applications and contributing to open-source software. Full-stack delivery, payment systems, applied AI and distributed systems.',

  location: 'Sonipat, Haryana, India',
  availability: 'Taking on freelance projects now, and open to full-time roles. Remote or on-site.',

  mainNav: [
    { title: 'Home', href: '#home' },
    { title: 'Experience', href: '#experience' },
    { title: 'Work', href: '#work' },
    { title: 'Open Source', href: '#open-source' },
    { title: 'Skills', href: '#skills' },
    { title: 'About', href: '#about' },
    { title: 'Contact', href: '#contact' },
  ],

  links: {
    github: 'https://github.com/Anuragkumar-687',
    linkedin: 'https://www.linkedin.com/in/anurag-kumar121',
    leetcode: 'https://leetcode.com/u/Anurag_Kumar2005/',
    email: 'mailto:anuragkumar82108@gmail.com',
    emailAddress: 'anuragkumar82108@gmail.com',
    phone: 'tel:+918210816017',
    phoneNumber: '+91 82108 16017',
    resume: '/resume.pdf',
  },
} as const;

// ─── Proof strip ──────────────────────────────────────────────────────────────
// The four numbers a recruiter should register in the first five seconds.
export const proofStats = [
  { value: '2', label: 'Engineering internships', detail: 'Backend & full stack' },
  { value: '450+', label: 'DSA problems solved', detail: '1558 contest rating' },
  { value: '18', label: 'Merged PRs upstream', detail: 'Across 3 open-source projects' },
  { value: '85%', label: 'Manual effort removed', detail: 'StaySync automation' },
] as const;

// ─── Experience ───────────────────────────────────────────────────────────────
export type Experience = {
  id: string;
  role: string;
  company: string;
  companyNote?: string;
  location: string;
  period: string;
  /** Lead with what changed, not what was touched. */
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  // Bizowl leads: it ran longer, finished most recently, and is by far the
  // stronger story of the two.
  {
    id: 'bizowl',
    role: 'Full Stack Developer Intern',
    company: 'Bizowl',
    companyNote: 'WhiteSense Pvt. Ltd.',
    location: 'Remote',
    period: 'May 2026 to November 2026',
    summary:
      'Owned full-stack development across four production apps, shipping 78 merged pull requests to software used by more than a thousand people.',
    highlights: [
      'Owned full-stack development across 4 production apps, shipping 78 merged PRs for 1,000+ users with React and Node.js.',
      'Migrated 3 product areas from React and Firebase to Next.js, TypeScript and MongoDB, writing the data migration scripts myself.',
      'Found and fixed a Razorpay secret key leaking to the browser, booking emails that had been broken for 9+ months, and login and session bugs.',
      'Used AI coding tools daily while reviewing every change myself, and covered booking edge cases with Jest and Supertest.',
    ],
    stack: ['React', 'Node.js', 'Next.js', 'TypeScript', 'MongoDB', 'Firebase', 'Razorpay', 'Jest'],
  },
  {
    id: 'privatevault',
    role: 'Backend Developer Intern',
    company: 'PrivateVault AI',
    location: 'Remote',
    period: 'June 2026 to August 2026',
    summary:
      'Built the backend services and REST APIs behind core product features, and kept production healthy.',
    highlights: [
      'Built backend services in Python and FastAPI, developing REST APIs on SQL databases for core web application features.',
      'Debugged production issues, resolved software defects and optimised application performance through hands-on troubleshooting.',
    ],
    stack: ['Python', 'FastAPI', 'SQL', 'REST APIs'],
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────
export type Project = {
  title: string;
  subtitle: string;
  period?: string;
  /** The problem the project exists to solve. */
  problem?: string;
  /** What was actually engineered. */
  build?: string;
  /** Measurable result. */
  impact?: string;
  /** Exactly what this person did. Kept to three lines so cards stay level. */
  contributions: string[];
  /** Headline numbers for the card. */
  metrics: { value: string; label: string }[];
  image?: string;
  tags: string[];
  link?: string;
  repo?: string;
  /** Marks commissioned work, so a visitor can tell it from a side project. */
  context?: string;
  /** Cards sharing a group render under one heading. */
  group?: string;
  /** For products that ship across several public surfaces. */
  links?: { label: string; href: string }[];
  featured?: boolean;
};

export const projects: Project[] = [
  // ── Bizowl ────────────────────────────────────────────────────────────────
  // Split into its four surfaces rather than one entry: each was a distinct
  // build, and a prospective client scanning the grid should see the breadth.
  {
    title: 'Bizowl Platform',
    group: 'bizowl',
    subtitle: 'The platform Bizowl runs on',
    period: '2026',
    context: 'Client work · Bizowl (WhiteSense Pvt. Ltd.)',
    contributions: [
      'Shipped the entire platform, from first commit to production.',
      'Owned the business logic and API layer behind every page, not just the UI.',
      'Built the architecture and APIs the whole platform runs on.',
    ],
    metrics: [
      { value: '1,000+', label: 'Users served' },
      { value: '3,000+', label: 'Startups helped' },
      { value: '500+', label: 'Providers listed' },
    ],
    image: '/images/bizowl-site.webp',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'SQL', 'Firebase', 'REST APIs'],
    links: [{ label: 'Visit the site', href: 'https://www.bizzowl.com/' }],
    featured: true,
  },
  {
    title: 'Startup Directory',
    group: 'bizowl',
    subtitle: 'Puts member startups in front of investors',
    period: '2026',
    context: 'Client work · Bizowl (WhiteSense Pvt. Ltd.)',
    contributions: [
      'Designed and built the whole directory: data model, search and filtering.',
      'Built the investor view that surfaces startups by sector, stage and funding need.',
      'Replaced a manual listing process with a product founders can self-serve.',
    ],
    metrics: [
      { value: '3,000+', label: 'Founders reached' },
      { value: '120+', label: 'Mentors listed' },
      { value: '500+', label: 'Providers indexed' },
    ],
    image: '/images/bizowl-directory.webp',
    tags: ['React', 'Node.js', 'MongoDB', 'Search & filters', 'REST APIs'],
    links: [{ label: 'Open the directory', href: 'https://www.bizzowl.com/startup-directory' }],
    featured: true,
  },
  {
    title: 'Founder Membership',
    group: 'bizowl',
    subtitle: 'Revenue product, live and taking payments',
    period: 'September 2026',
    context: 'Client work · Bizowl (WhiteSense Pvt. Ltd.)',
    contributions: [
      'Made every payment count exactly once, with Razorpay signed webhooks, idempotent transactions and a reconciliation cron.',
      'Engineered race-free session booking with per-slot locks, so two founders can never take the same slot.',
      'Wired email and calendar invites through BullMQ, Redis and Brevo, so booking confirmations survive a failed send.',
    ],
    metrics: [
      { value: 'Rs. 50,000', label: 'Earned on launch day' },
      { value: '10+', label: 'Founders paid day one' },
      { value: '2', label: 'Pricing tiers' },
    ],
    image: '/images/bizowl-membership.webp',
    tags: ['React', 'Node.js', 'Razorpay', 'MongoDB', 'Payments'],
    links: [
      { label: 'See it live', href: 'https://www.bizzowl.com/founder-membership' },
      { label: 'Case study', href: 'https://github.com/Anuragkumar-687/bizowl-membership-case-study' },
    ],
    featured: true,
  },
  {
    title: 'Client Portal',
    group: 'bizowl',
    subtitle: 'Where members run their work day to day',
    period: '2026',
    context: 'Client work · Bizowl (WhiteSense Pvt. Ltd.)',
    contributions: [
      'Built the logged-in product that members use to run projects day to day.',
      'Shipped 12+ modules: projects, payments, enquiries, meetings and tickets.',
      'Role-aware access, so every member sees exactly what they are entitled to.',
    ],
    metrics: [
      { value: '1,000+', label: 'Member accounts' },
      { value: '12+', label: 'Portal modules' },
    ],
    image: '/images/bizowl-portal.webp',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Firebase Auth', 'RBAC'],
    links: [{ label: 'Bizowl (login required)', href: 'https://www.bizzowl.com/' }],
    featured: true,
  },

  // ── Personal builds ───────────────────────────────────────────────────────
  {
    title: 'StaySync',
    group: 'personal',
    subtitle: 'Role-based hostel management platform',
    period: 'January 2026',
    contributions: [
      'Cut manual administrative work by 85% by digitising paper workflows.',
      'Engineered 10+ modules with JWT-based RBAC, Redis caching and payments.',
      'Built it to be handed over, with a modular backend the institution can extend.',
    ],
    metrics: [
      { value: '85%', label: 'Less manual effort' },
      { value: '10+', label: 'Core modules' },
      { value: '3', label: 'User roles' },
    ],
    image: '/images/staysync.webp',
    tags: ['Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Redis', 'JWT + RBAC'],
    link: 'https://stay-sync-2muq.vercel.app/',
    repo: 'https://github.com/Anuragkumar-687/StaySync',
    featured: true,
  },
  {
    title: 'QuickKart AI',
    group: 'personal',
    subtitle: 'Region-aware intelligent commerce platform',
    period: 'December 2025',
    contributions: [
      'Built 15+ production REST APIs with auth, RBAC, pagination and search.',
      'Wrote a region-aware recommendation engine reading 4+ behavioural signals to drive 5+ personalised modules.',
      'Kept it fast under load with Redis caching and tuned MongoDB indexing.',
    ],
    metrics: [
      { value: '15+', label: 'Production REST APIs' },
      { value: '200+', label: 'Products via ETL' },
      { value: '5+', label: 'Personalisation modules' },
    ],
    image: '/images/quickkart.webp',
    tags: ['Next.js', 'Node.js', 'MongoDB', 'Redis', 'ETL', 'Recommendations'],
    link: 'https://quick-kart-black.vercel.app',
    repo: 'https://github.com/Anuragkumar-687/QuickKart',
    featured: true,
  },
];

// ─── Open source ──────────────────────────────────────────────────────────────
export type OpenSourceProject = {
  name: string;
  /** The owning organisation, where it is a name worth seeing. */
  org?: string;
  description: string;
  period: string;
  /** Merged, not opened. The distinction is the whole point. */
  prs: string;
  /** GitHub stars. The fastest way to show the project is not a toy. */
  stars?: number;
  /** Set when the work spans more than one repository in the org. */
  repos?: string;
  /** The actual fixes. Vague contribution lines persuade nobody. */
  highlights: string[];
  areas: string[];
  href: string;
};

export const openSource: OpenSourceProject[] = [
  {
    name: 'Apicurio Registry',
    org: 'Red Hat',
    description:
      'A datastore for standard event schemas and API designs, used to decouple structure from content in event-driven architectures.',
    period: 'July 2026 to present',
    prs: '5 merged',
    stars: 972,
    highlights: [
      'Fixed contract rulesets and audit logs that skipped the Kafka journal, so they never replicated across registry nodes.',
      'Moved contract events into the storage layer as replay-safe journal messages, so every node publishes and applies them.',
      "Fixed embedded schemas being extracted only on an artifact's first version, and shipped new Java tests with every merged PR.",
    ],
    areas: ['Java', 'Quarkus', 'Kafka', 'Distributed Systems'],
    href: 'https://github.com/Apicurio/apicurio-registry/issues?q=author:Anuragkumar-687',
  },
  {
    name: 'OpenEverest',
    description:
      'An open-source platform for automated database, storage and LLM provisioning on any Kubernetes infrastructure.',
    period: 'August 2026 to present',
    prs: '7 merged',
    stars: 1001,
    repos: 'Across 3 repositories',
    highlights: [
      'Fixed an auth bug where failed token-blocklist writes reported success, leaving revoked access tokens valid until they expired.',
      'Fixed the provider runtime reporting readiness before its manager was ready, and added a regression test for the failure path.',
      'Activated a host version check that never ran, so the UI now blocks incompatible plugins.',
    ],
    areas: ['Go', 'Kubernetes', 'TypeScript', 'Helm'],
    href: 'https://github.com/openeverest/openeverest/issues?q=author:Anuragkumar-687',
  },
  {
    name: 'OpenTrust',
    description:
      'A decentralised trust network that lets open-source projects share contributor reputation and detect coordinated contribution abuse.',
    period: 'October 2026',
    prs: '6 merged',
    highlights: [
      'Built the Tier 2 detector that catches all 8 reworded campaign pull requests in the abuse test set.',
      'Added a fact-checked campaign summary generated by a local model, so the narration cannot invent claims the data does not support.',
      'Reworked the denouncement model so a single report reads as an allegation rather than a verdict.',
    ],
    areas: ['Python', 'Local LLMs', 'Trust & Safety', 'CI'],
    href: 'https://github.com/ABHIGYA0205/OpenTrust/pulls?q=author:Anuragkumar-687',
  },
];

// ─── Skills ───────────────────────────────────────────────────────────────────
export type SkillCategory = {
  id: string;
  label: string;
  /** Why this cluster matters — keeps the section from being a word cloud. */
  note: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    note: 'Typed and untyped, systems and scripting.',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'Go', 'HTML', 'CSS'],
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    note: 'Where most of my work happens.',
    skills: [
      'Node.js',
      'Express.js',
      'FastAPI',
      'Django',
      'REST APIs',
      'Postman',
      'Distributed Systems',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    note: 'Interfaces that ship with the backend.',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'React Native'],
  },
  {
    id: 'data',
    label: 'Databases & Data',
    note: 'Relational, document and managed.',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Supabase', 'Firebase', 'Prisma ORM'],
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    note: 'Getting it running, and keeping it running.',
    skills: ['Docker', 'Kubernetes', 'Helm', 'Kafka', 'Linux', 'Git & GitHub'],
  },
  {
    id: 'ai',
    label: 'AI & ML',
    note: 'Shipped in production.',
    skills: [
      'Generative AI',
      'RAG',
      'LangChain',
      'LangGraph',
      'Hugging Face',
      'Keras',
      'Scikit-learn',
      'NumPy',
      'Pandas',
      'SciPy',
    ],
  },
];

// ─── Achievements ─────────────────────────────────────────────────────────────
export type Achievement = {
  id: string;
  title: string;
  metric?: string;
  description: string;
  href?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'leetcode',
    title: 'LeetCode: 450+ problems, 1558 rating',
    metric: '450+',
    description:
      'Solved 450+ problems and reached a contest rating of 1558, sharpening algorithmic problem-solving, optimisation and debugging.',
    href: 'https://leetcode.com/u/Anurag_Kumar2005/',
  },
  {
    id: 'open-source',
    title: 'Open Source Contributor',
    metric: '18 merged PRs',
    description:
      "Eighteen pull requests merged upstream into OpenEverest (1,001 stars), Red Hat's Apicurio Registry (972 stars) and OpenTrust, fixing Kafka journal replication, a token-blocklist auth bug and a Kubernetes readiness race, each shipped with tests.",
    href: 'https://github.com/Anuragkumar-687',
  },
  {
    id: 'flipkart-grid',
    title: 'Flipkart GRiD 8.0 semifinalist',
    metric: 'Semifinal',
    description:
      "Advanced to the semifinal round of Flipkart's national Software Development Engineering challenge.",
  },
  {
    id: 'hack-the-hunt',
    title: 'Hack the Hunt winner',
    metric: '1st place',
    description:
      'Won a coding-based technical treasure hunt built around Git, Linux, debugging and problem-solving challenges.',
  },
  // Two WeMakeDevs hackathons back to back in November 2026. Both were
  // ship-in-four-days formats on unfamiliar infrastructure, which is the
  // part worth showing: the certificates are for taking part, not winning.
  {
    id: 'toggle-wars',
    title: 'Toggle Wars: Flagsmith Experimentation Hackathon',
    metric: 'Nov 2026',
    description:
      'Built on Flagsmith in a four-day WeMakeDevs hackathon, working with feature flags, staged rollouts and experimentation against a live SDK.',
  },
  {
    id: 'flip-the-switch',
    title: 'Flip the Switch Hackathon',
    metric: 'Nov 2026',
    description:
      'Shipped in four days at the WeMakeDevs and DevTools Academy hackathon powered by Switch AI, building against an unfamiliar AI toolchain under a deadline.',
  },
];

// ─── Education ────────────────────────────────────────────────────────────────
export type Education = {
  degree: string;
  field?: string;
  institution: string;
  location?: string;
  period: string;
  grade: string;
};

export const education: Education[] = [
  {
    degree: 'Bachelor of Technology',
    field: 'Computer Science and AI',
    institution: 'Newton School of Technology, Rishihood University',
    location: 'Sonipat, India',
    period: '2024 to 2028',
    grade: '7.0 / 10.0',
  },
  {
    degree: 'Intermediate (Class XII)',
    institution: 'Montfort Academy',
    period: '2022 to 2023',
    grade: '73.2%',
  },
  {
    degree: 'Matriculation (Class X)',
    institution: "Saint Joseph's School",
    period: '2020 to 2021',
    grade: '85.6%',
  },
];

// ─── What I can be hired for ──────────────────────────────────────────────────
// Guidebook §2: a portfolio is a sales page. State the offer plainly.
export type Service = {
  title: string;
  description: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    title: 'A full-stack product, built and shipped',
    description:
      'You describe the business, I deliver the working software: database, APIs, interface and deployment. The way I built Bizowl and StaySync.',
    deliverables: ['Full product build', 'Database & API design', 'Admin dashboards', 'Deployed and handed over'],
  },
  {
    title: 'Payments that actually collect',
    description:
      'Checkout, subscriptions and memberships wired end to end, with the verification and access logic behind them. Real money has moved through the integrations I have shipped.',
    deliverables: ['Razorpay integration', 'Subscriptions & tiers', 'Entitlement logic', 'Invoices & receipts'],
  },
  {
    title: 'AI features that earn their place',
    description:
      'Recommendations, retrieval and assistants wired into the product itself. I built the region-aware engine behind QuickKart AI, and AI is my degree.',
    deliverables: ['RAG & document Q&A', 'Recommendation engines', 'LLM integration', 'LangChain & LangGraph'],
  },
];

// ─── Positioning quote ────────────────────────────────────────────────────────
// The reference site gives a client testimonial this slot. Without real client
// quotes to show, the honest equivalent is a plain statement of how I work —
// nothing here is attributed to anyone else.
export const positioningQuote = {
  text: 'Anything can be made to work once. The engineering is in what happens on the thousandth request, on the payment that fails halfway, and on the one user who should never have had access.',
  attribution: 'How I think about building',
};

// ─── Toolchain ────────────────────────────────────────────────────────────────
// Shown as a single row, the way the reference site shows its tools.
// `code` is the badge label — slicing the name gives nonsense ("Ty", "No"),
// so the abbreviations are written out.
export const toolchain: { name: string; code: string }[] = [
  { name: 'TypeScript', code: 'TS' },
  { name: 'Python', code: 'PY' },
  { name: 'Go', code: 'GO' },
  { name: 'Node.js', code: 'JS' },
  { name: 'Kubernetes', code: 'K8' },
  { name: 'PostgreSQL', code: 'PG' },
  { name: 'Docker', code: 'DK' },
];
