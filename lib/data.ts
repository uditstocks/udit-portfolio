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
  | "wallet"
  | "gauge"
  | "plug"
  | "shield"
  | "rocket";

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
  availability: "Taking on full-time AI engineering roles and select projects.",
  /** Working hours: shown in the contact sheet. */
  hours: "Works across UK, US and EU hours.",
  timezoneLabel: "IST",
} as const;

/** Email with a ready subject line; Gmail compose for people with no mail app set up. */
export const mailto = `mailto:${personal.email}?subject=${encodeURIComponent("Let's talk")}`;
export const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${personal.email}&su=${encodeURIComponent("Let's talk")}`;

export const hero = {
  nameLine: "AI Engineer · agents · evals · RAG",
  /** The name, one line each, set huge. */
  nameLines: ["Udit", "Sharma"],
  pitch: {
    lead: "I build AI agents that ",
    highlight: "work in production",
    tail: ", and I fix the frameworks other teams build on.",
  },
  primaryCta: { label: "let's talk" },
  secondaryCta: { label: "see the work", href: "#work" },
  /** Shown after the two live open-source numbers. */
  proof: [{ value: "60-70%", label: "lower running cost on a live AI assistant" }],
  /** What the cat next to the name says when tapped. {merged} = live merged-fix count. */
  catLines: [
    "meow. this man ships.",
    "{merged} merges at AI companies. 0 hairballs.",
    "LangChain, Meta and Microsoft merged his code. I just sit here.",
    "he doesn't do demos. he does production.",
    "I only sit next to senior engineers.",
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
    title: "mcplint",
    subtitle: "Security linter for MCP servers",
    year: "2026",
    description:
      "Checks an MCP server before an agent trusts it: no network calls, no LLM calls, just rules. I wrote four of its rules plus pin and diff, and shipped v0.1.0.",
    stat: { value: "3", label: "merged PRs, v0.1.0 shipped" },
    tech: ["Python", "MCP", "GitHub Actions"],
    github: "https://github.com/node-and-edge/mcplint",
    icon: "shield",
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

export interface Skill {
  title: string;
  icon: IconName;
  /** One line: what I do with it. */
  line: string;
  tools: string[];
  accent: string;
  /** Wide tile in the grid. */
  wide?: boolean;
}

/** From the résumé, strongest first. */
export const skills: Skill[] = [
  {
    title: "AI agents",
    icon: "bot",
    line: "Multi-agent systems with supervisors, tool calling, state that survives a restart, and a human approval step where it matters.",
    tools: ["LangGraph", "LangChain", "Multi-agent systems", "Tool calling", "Human-in-the-loop", "Agentic automation"],
    accent: "#fbbf24",
    wide: true,
  },
  {
    title: "Agent evals",
    icon: "gauge",
    line: "Tracing and evals that show where an agent fails and where the money goes.",
    tools: ["LangSmith", "Tracing", "Evals", "Cost tuning"],
    accent: "#34d399",
  },
  {
    title: "RAG",
    icon: "fileSearch",
    line: "Retrieval that cites its sources.",
    tools: ["pgvector", "PageIndex", "Chunking", "Citations"],
    accent: "#c084fc",
  },
  {
    title: "MCP & tools",
    icon: "plug",
    line: "MCP servers and agent payments with hard limits.",
    tools: ["FastMCP", "OAuth 2.1", "x402"],
    accent: "#60a5fa",
  },
  {
    title: "Guardrails",
    icon: "shield",
    line: "Agents that can't be talked into anything.",
    tools: ["AI guardrails", "Prompt-injection defence", "Spending caps"],
    accent: "#f87171",
  },
  {
    title: "Ship it",
    icon: "rocket",
    line: "From notebook to production, with CI and containers.",
    tools: ["Python", "TypeScript", "FastAPI", "PostgreSQL", "Docker", "Kubernetes (basic)", "GitHub Actions"],
    accent: "#f472b6",
    wide: true,
  },
];

export const skillsCopy = {
  eyebrow: "stack",
};

export const openSourceCopy = {
  eyebrow: "proof of work",
  intro:
    "Bugs I found and fixed in the AI frameworks other teams build on, merged by their maintainers.",
  wallTitle: "the wall.",
  wallIntro: "Every pull request I have opened at an AI company. Live from GitHub.",
};

export const contact = {
  eyebrow: "contact",
  headline: "Let's build agents that hold up in production.",
  primaryCta: { label: "let's talk" },
  /** The spec sheet under the buttons. */
  rows: [
    { label: "status", value: personal.availability, live: true },
    { label: "based in", value: "Bhopal, India", clockZone: "Asia/Kolkata" },
    { label: "hours", value: personal.hours },
    { label: "now", value: "AI developer at P2P.me, building the AI assistant in the Coins.me app" },
    { label: "focus", value: "AI agents · agent evals · RAG · MCP" },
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

export const navCta = { label: "let's talk" };

export const sections = {
  work: "selected work",
  openSource: "open source",
  skills: "what I'm best at.",
  activity: "a year of shipping.",
  contact: "contact",
} as const;

export const activityCopy = {
  eyebrow: "activity",
};
