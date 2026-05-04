/**
 * Resume PDF in /public (`Jitendra Vishwakarma_resume_re.pdf`). Spaces are URL-encoded in `publicPath`.
 */
export const cv = {
  publicPath: "/Jitendra%20Vishwakarma_resume_re.pdf",
  downloadFilename: "Jitendra Vishwakarma_resume_re.pdf",
} as const;

/** Hero portrait (file in /public/images — change name when replacing photo to bust caches). */
export const assets = {
  profilePhoto: {
    src: "/images/jitendra-hero.png",
    width: 800,
    height: 750,
    alt: "Jitendra Vishwakarma — professional portrait",
  },
} as const;

export const profile = {
  name: "Jitendra Vishwakarma",
  role: "Full-Stack Web Developer",
  tagline:
    "I build fast, accessible web experiences with React, Next.js, and Node — from editorial-scale platforms to AI-assisted delivery.",
  location: "India",
  email: "jitendra7518888@gmail.com",
  social: {
    github: "https://github.com/Jitu888",
    linkedin: "https://www.linkedin.com/in/jitendra-vishwakarma-036913171",
  },
};

export type Project = {
  id: string;
  title: string;
  org: string;
  description: string;
  stack: string[];
  featured?: boolean;
  highlight?: string;
};

export const projects: Project[] = [
  {
    id: "toi",
    title: "The Times of India",
    org: "Times Internet",
    description:
      "High-traffic news and editorial experience — performance, SEO, and resilient UI patterns for millions of readers daily.",
    stack: ["Next.js", "React", "Node.js", "MongoDB"],
    featured: true,
    highlight: "Flagship publication",
  },
  {
    id: "et",
    title: "The Economic Times",
    org: "Times Internet",
    description:
      "Business and markets platform with real-time data surfaces, paywall flows, and complex article layouts at scale.",
    stack: ["React", "Angular", "Node.js"],
    featured: true,
    highlight: "Business news leader",
  },
  {
    id: "doceree",
    title: "Doceree India",
    org: "Doceree",
    description:
      "Healthcare marketing and physician engagement products — dashboards, targeting workflows, and analytics for campaigns.",
    stack: ["React", "Next.js", "Node.js", "MongoDB"],
    featured: true,
    highlight: "Health-tech ad-tech",
  },
  {
    id: "builder-ai",
    title: "Builder AI Platform",
    org: "Builder AI",
    description:
      "AI-assisted product workflows — integrating LLM tooling into delivery pipelines and developer experience.",
    stack: ["Next.js", "Node.js", "AI APIs"],
    featured: true,
    highlight: "AI-native tooling",
  },
  {
    id: "p1",
    title: "Enterprise Admin Suite",
    org: "SaaS / Internal",
    description:
      "Role-based admin console with audit logs, bulk operations, and CSV pipelines backed by Node services.",
    stack: ["React", "Node.js", "MongoDB"],
  },
  {
    id: "p2",
    title: "Subscription Commerce",
    org: "E-commerce",
    description:
      "Checkout, renewals, and entitlements with webhook-heavy integrations and resilient payment state.",
    stack: ["Next.js", "Node.js"],
  },
  {
    id: "p3",
    title: "Realtime Ops Dashboard",
    org: "Analytics",
    description:
      "Live KPI tiles and alerting over streaming aggregates; optimized for low-latency updates in the browser.",
    stack: ["React", "Node.js", "WebSockets"],
  },
  {
    id: "p4",
    title: "Component Design System",
    org: "Platform team",
    description:
      "Shared UI kit with tokens, documentation, and Angular/React adapters for multi-framework adoption.",
    stack: ["Angular", "React", "Storybook"],
  },
  {
    id: "p5",
    title: "Content API & CMS Bridge",
    org: "Publishing",
    description:
      "Normalized content APIs and migration tooling between CMS and edge delivery for editorial teams.",
    stack: ["Node.js", "MongoDB", "REST"],
  },
  {
    id: "p6",
    title: "Mobile-First PWA",
    org: "Consumer",
    description:
      "Installable web app with offline shells, push hooks, and App Router–friendly routing patterns.",
    stack: ["Next.js", "React", "Service Worker"],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      { name: "React", description: "Hooks, server components mindset, performance tuning" },
      { name: "Next.js", description: "App Router, SSR/SSG, edge-ready architecture" },
      { name: "Angular", description: "Enterprise apps, RxJS, modular NgModules / standalone" },
    ],
  },
  {
    title: "Backend & data",
    items: [
      { name: "Node.js", description: "REST & GraphQL-style APIs, queues, integrations" },
      { name: "MongoDB", description: "Schema design, aggregations, indexing at scale" },
    ],
  },
  {
    title: "AI-assisted development",
    items: [
      { name: "OpenAI Codex", description: "Rapid prototyping, refactors, test scaffolding" },
      { name: "Cursor AI", description: "Agentic edits, codebase-aware assistance" },
      { name: "GitHub Copilot", description: "Inline completions and pair-programming flow" },
    ],
  },
];
