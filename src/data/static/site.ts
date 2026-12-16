export const site = {
  name: "Akasha Creative",
  domain: "akasha-creative.my.id",
  url: "https://akasha-creative.my.id",
  tagline: "Where Precision Engineering Meets Visual Craft.",
  description:
    "Akasha Creative is a multidisciplinary creative and tech studio delivering end-to-end fullstack systems, visual storytelling, and live broadcast engineering. Based in Indonesia, working worldwide.",
  ogImage: "/og-default.jpg",
  logo: "/logo/logo-only-merah.svg",
  founder: {
    name: "Bayu Agus Nurrudin",
    role: "Founder & Principal",
    whatsapp: "6281511123671",
    quote:
      "Every system we build and every frame we shoot is led directly by the people doing the work. No handoff layers, no vendor lock-in, and documentation you can actually run on your own.",
    photoPath: null as string | null,
  },
  butler: {
    name: "Rexxy",
    role: "AI Professional Butler",
    whatsapp: "6282323094582",
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/what-we-do", label: "What We Do" },
  { href: "/works", label: "Our Works" },
  { href: "/contact", label: "Contact" },
] as const;

export const metrics = [
  { value: "2018", label: "Visual production since" },
  { value: "1,000+", label: "Completed projects" },
  { value: "2025", label: "Enterprise systems since" },
  { value: "6", label: "Production platforms shipped" },
];

export type ServiceSlug = "fullstack-architect" | "photography" | "videography" | "live-streaming";

export interface Service {
  slug: ServiceSlug;
  index: string;
  title: string;
  tagline: string;
  description: string;
  focusAreas: string[];
  stack: string[];
  deliverables: string[];
  workflow: string[];
}

export const services: Service[] = [
  {
    slug: "fullstack-architect",
    index: "01",
    title: "Fullstack Architect",
    tagline: "Systems built to be owned, not rented.",
    description:
      "End-to-end system design and delivery: custom web applications, enterprise portals, cross-platform and native desktop applications, plus the server architecture, self-hosted infrastructure, and deployment automation that keep them running on hardware you control.",
    focusAreas: [
      "Custom web applications & enterprise portals",
      "Cross-platform & native desktop applications",
      "Server architecture & self-hosted infrastructure",
      "Deployment automation",
    ],
    stack: [
      "Rust",
      "C++",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "Linux",
      "Cloudflare Workers",
      "Next.js",
      "React",
      "Tailwind CSS",
    ],
    deliverables: [
      "Architecture diagrams and technical design documents",
      "Typed web, portal, and desktop applications",
      "Versioned APIs and database schemas",
      "Self-hosted infrastructure with deployment automation",
      "Full documentation and clean handover",
    ],
    workflow: [
      "Discovery and requirements mapping",
      "System design and technical spikes",
      "Build in vertical, shippable slices",
      "Hardening, documentation, and handover",
    ],
  },
  {
    slug: "photography",
    index: "02",
    title: "Photography",
    tagline: "Precision light, honest color.",
    description:
      "Documentary and commercial photography with controlled lighting and deliberate color grading, from corporate events and executive documentation to expeditions, weddings, and product work. Every frame is planned, exposed to brief, and delivered ready for print or screen.",
    focusAreas: [
      "Corporate events & executive documentation",
      "Trip & expedition documentation",
      "Weddings & intimate love moments",
      "Commercial & product photography",
    ],
    stack: [],
    deliverables: [
      "Corporate and institutional event coverage",
      "Wedding and couple storytelling",
      "Commercial and product photography",
      "Retouched high-resolution masters",
      "Color-managed delivery for web and print",
    ],
    workflow: [
      "Brief, shot list, and location scout",
      "Lighting design and test frames",
      "Production day with tethered review",
      "Culling, retouching, and color grading",
    ],
  },
  {
    slug: "videography",
    index: "03",
    title: "Videography",
    tagline: "Stories with a cinematic spine.",
    description:
      "Corporate company profiles, event aftermovies, highlight reels, and brand storytelling. We plan the narrative before the first take, then shoot and grade for a consistent, intentional look.",
    focusAreas: [
      "Corporate company profiles",
      "Event aftermovies & highlight reels",
      "Brand & commercial storytelling",
    ],
    stack: [],
    deliverables: [
      "Company profile films",
      "Event aftermovies and highlight reels",
      "Brand and commercial stories",
      "Multi-format cutdowns for social platforms",
      "Color-graded masters with licensed audio",
    ],
    workflow: [
      "Story development and storyboarding",
      "Pre-production and shot planning",
      "Principal photography",
      "Edit, sound design, and color grade",
    ],
  },
  {
    slug: "live-streaming",
    index: "04",
    title: "Live Streaming",
    tagline: "Broadcast-grade, engineered to stay on air.",
    description:
      "Multi-camera live event broadcasts and hybrid seminars, conferences, and webinars, with real-time switching, audio routing, and redundant stream encoding. Live has no second take, so we design the signal path to fail safely.",
    focusAreas: [
      "Multi-camera live event broadcasts",
      "Hybrid seminars, conferences & webinars",
      "Real-time switching, audio routing & redundant encoding",
    ],
    stack: [],
    deliverables: [
      "Multi-camera switched production",
      "Low-latency web and multi-platform delivery",
      "Redundant encoders and backup uplinks",
      "On-screen graphics and lower thirds",
      "Post-event recordings and highlight reels",
    ],
    workflow: [
      "Venue survey and connectivity check",
      "Signal path design with redundancy",
      "Rehearsal and failover testing",
      "Live operation and post-event wrap",
    ],
  },
];

export const principles = [
  {
    title: "You own the keys",
    label: "Zero lock-in",
    description:
      "Clean deployment, full source code and raw asset handover, so your team can run and modify everything without depending on us forever.",
  },
  {
    title: "No mystery invoices",
    label: "Clear pricing",
    description:
      "Itemized scope and cost breakdowns before a single line of code is written or a camera leaves the case.",
  },
  {
    title: "Docs that actually help",
    label: "Written down",
    description:
      "Architecture notes, API contracts, and production rundowns live in plain docs, not locked inside someone's head.",
  },
  {
    title: "No telephone game",
    label: "Practitioner-led",
    description:
      "You talk directly to the engineers writing the code and the crew operating the cameras. Zero middleman layers.",
  },
  {
    title: "Fast without breaking prod",
    label: "Shippable slices",
    description:
      "We ship in small, testable increments so you see real progress early instead of a giant reveal at the deadline.",
  },
  {
    title: "Complex backend, calm UI",
    label: "Built for humans",
    description:
      "Self-hosted ERPs and multi-cam live rigs engineered to feel straightforward for the people using them every day.",
  },
];
