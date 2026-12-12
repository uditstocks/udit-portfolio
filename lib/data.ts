/**
 * Single source of truth for the portfolio's written content.
 * Edit values here to change the site; components never hard-code content.
 *
 * Keep it short: this is a portfolio, not a résumé. Roles, education and
 * certifications live in public/resume.pdf.
 *
 * Open-source numbers and pull-request status are NOT here: they come live
 * from GitHub (lib/github.ts), and the one-line story for each fix lives in
 * lib/oss.ts.
 */

export type IconName =
  | "github"
  | "linkedin"
  | "mail"
  | "phone"
  | "fileText"
  | "trendingUp"
  | "fileSearch"
  | "bot"
  | "wallet";

export interface NavLink {
  label: string;
  href: string;
}

export interface Project {
  id: number;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  /** One or two sentences. */
  description: string;
  /** One big number for the card, e.g. { value: "599", label: "tests passing" }. */
  stat?: { value: string; label: string };
  tech: string[];
  github?: string;
  demo?: string;
  icon: IconName;
  accent: string;
}

export interface ContactLink {
  label: string;
  href: string;
  icon: IconName;
  external?: boolean;
}

export const personal = {
  name: "Udit Sharma",
  firstName: "Udit",
  monogram: "US",
  role: "AI Engineer",
  location: "Bhopal, India",
  email: "uditsharma9981@gmail.com",
  phone: "+91 8602049101",
  github: "https://github.com/uditstocks",
  githubHandle: "uditstocks",
  linkedin: "https://www.linkedin.com/in/uditsharma9981",
  linkedinHandle: "uditsharma9981",
  // Drop / overwrite your latest résumé at: public/resume.pdf
  resumeUrl: "/resume.pdf",
  siteUrl: "https://uditsharma.vercel.app",
  availability: "Open to full-time, remote AI engineer roles. Can start right away.",
  /** Working hours: shown in the hero and the contact sheet. */
  hours: "UK, US or any shift your team needs",
  timezoneLabel: "IST",
} as const;

const hireMe = `mailto:${personal.email}?subject=${encodeURIComponent("AI engineer role")}`;

export const hero = {
  status: "open to work",
  nameLine: "AI Engineer · India, remote",
  /** The name, one line each, set huge. */
  nameLines: ["Udit", "Sharma"],
  pitch: {
    lead: "I build AI agents that ",
    highlight: "work in production",
    tail: ", and I fix the frameworks other teams build on.",
  },
  primaryCta: { label: "hire me", href: hireMe },
  secondaryCta: { label: "see the work", href: "#work" },
  /** Shown after the two live open-source numbers. */
  proof: [{ value: "60-70%", label: "lower running cost on a live AI voice assistant" }],
  /** What the hero cat says when tapped: his hype-man. {merged} = live merged-fix count. */
  catLines: [
    "meow. this man ships.",
    "{merged} merges at AI companies. 0 hairballs.",
    "LangChain, Meta and Microsoft merged his code. I just sit here.",
    "hire him before someone else does.",
    "the résumé is one tap away. go on.",
  ],
};

export const receipts = {
  eyebrow: "receipts",
  title: "proof, not promises.",
  mergedLabel: "merged",
  reviewLabel: "in review",
};

export const projects: Project[] = [
  {
    id: 1,
    index: "01",
    title: "AgentGOD",
    subtitle: "Self-extending agent system",
    year: "2026",
    description:
      "One permanent agent that writes the specialist agents each task needs as real Python files, runs them, merges their answers, then deletes them.",
    stat: { value: "599", label: "tests passing" },
    tech: ["Python", "Claude API", "LangChain"],
    github: "https://github.com/uditstocks/AgentGOD",
    demo: "https://agentgod.space",
    icon: "bot",
    accent: "#fbbf24",
  },
  {
    id: 2,
    index: "02",
    title: "Agent wallet",
    subtitle: "Safe USDC payments for AI agents",
    year: "2026",
    description:
      "An AI agent asks to pay; a key that lives only in the user's browser signs, and Solana itself enforces the spending cap.",
    stat: { value: "0", label: "keys on the server" },
    tech: ["TypeScript", "Solana", "Fastify", "Web Crypto"],
    github: "https://github.com/uditstocks/self-custody-agentic-wallet",
    icon: "wallet",
    accent: "#34d399",
  },
  {
    id: 3,
    index: "03",
    title: "Trinetra Capital AI",
    subtitle: "Multi-agent trading assistant",
    year: "2026",
    description:
      "A supervisor and specialist agents research Indian stocks and place orders through Groww, with a hard cap on every order.",
    stat: { value: "100%", label: "of orders wait for a human OK" },
    tech: ["Python", "LangGraph", "NVIDIA NIM"],
    github: "https://github.com/uditstocks/Trinetra-Capital-AI",
    icon: "trendingUp",
    accent: "#60a5fa",
  },
  {
    id: 4,
    index: "04",
    title: "VectorlessRAG",
    subtitle: "RAG with no vector database",
    year: "2026",
    description:
      "Document Q&A where an LLM reads the document's own table of contents to pick the right pages, then answers with page citations.",
    stat: { value: "0", label: "embeddings or vector stores" },
    tech: ["Python", "PageIndex", "LiteLLM"],
    github: "https://github.com/uditstocks/PageIndex",
    icon: "fileSearch",
    accent: "#c084fc",
  },
];

export const openSourceCopy = {
  eyebrow: "proof of work",
  intro:
    "Bugs I found and fixed in the AI frameworks other teams build on, merged by their maintainers. Status comes live from GitHub.",
};

export const contact = {
  eyebrow: "contact",
  headline: "Let's build agents that hold up in production.",
  primaryCta: { label: "email me", href: hireMe },
  /** The spec sheet under the buttons. */
  rows: [
    { label: "status", value: personal.availability, live: true },
    { label: "based in", value: "Bhopal, India", clockZone: "Asia/Kolkata" },
    { label: "hours", value: "UK, US or any shift your team needs. No problem with nights." },
    { label: "now", value: "AI developer at P2P.me, building the Coins.me voice assistant" },
    { label: "focus", value: "agents · RAG · MCP · voice AI" },
  ],
};

export const contactLinks: ContactLink[] = [
  { label: "github", href: personal.github, icon: "github", external: true },
  { label: "linkedin", href: personal.linkedin, icon: "linkedin", external: true },
  { label: "email", href: `mailto:${personal.email}`, icon: "mail" },
  { label: "resume", href: personal.resumeUrl, icon: "fileText", external: true },
  { label: "phone", href: "tel:+918602049101", icon: "phone" },
];

export const navLinks: NavLink[] = [
  { label: "work", href: "#work" },
  { label: "open source", href: "#open-source" },
  { label: "contact", href: "#contact" },
];

export const navCta = { label: "hire me", href: hireMe };

export const sections = {
  work: "selected work",
  openSource: "open source",
  activity: "a year of shipping.",
  contact: "contact",
} as const;

export const activityCopy = {
  eyebrow: "activity",
};
