/**
 * Everything the homepage says lives here. Facts come from the job-mission profile
 * (switch-mission/app/config/profile.ts) and the current resume: keep them true, and do not add metrics, clients
 * or tools that are not real. Edit this file, rebuild, done.
 */

export const site = {
  name: "Kunal Kumawat",
  shortName: "Kunal",
  role: "Full-stack engineer",
  focus: "AI agents and pipelines",
  location: "Surat, India",
  timeZone: "Asia/Kolkata",
  email: "kunalkumawat223@gmail.com",
  github: "https://github.com/kunnu223",
  linkedin: "https://www.linkedin.com/in/kunalkumawat-dev/",
  /** The current resume (copy of switch-mission/resume/Kunal_Kumawat_Resume.pdf); null hides the button. */
  resumeUrl: "/resume.pdf" as string | null,
  available: "Open to full-stack + AI roles",
  relocate: "open to relocating",
  url: "https://kunalkumawat.vercel.app",
  /** The code from Google Search Console's "HTML tag" check; null leaves the tag out. */
  googleVerification: null as string | null,
  /** A real photo of me in /public (e.g. "/kunal-kumawat.jpg"), so image search shows the right person; null leaves it out. */
  photo: null as string | null,
};

export const hero = {
  kicker: "Full-stack engineer · Node.js & JavaScript",
  lines: [[{ t: "I build things" }], [{ t: "that fix " }, { t: "real problems.", em: true }]],
  intro:
    "I've been writing code for 3+ years, mostly to fix problems, mine and other people's. These days I'm having the most fun with AI: trying new things and building pipelines that make boring work easy.",
};

export const about = {
  statement:
    "I just like fixing things. If something is slow or annoying, I want to build the thing that makes it go away. So far I've done that for restaurants, online sellers, a chartered-accountants institute and a mental-health helpline. I do it for myself too: Candor is my own app, and it's on Google Play now.",
  facts: [
    { value: "3+", label: "years of building things people use" },
    { value: "10+", label: "platforms and tools built so far, at work and on my own" },
    { value: "3", label: "AI agents I built that are live right now" },
  ],
  /** the line beside the Experience heading */
  experienceNote: "3+ years of building things that fix real problems.",
  education: "B.Tech, Computer Science & Engineering · Sagar Group of Institutions, Bhopal (RGPV) · 2019–2023",
};

export type Role = {
  period: string;
  title: string;
  company: string;
  where: string;
  summary: string;
  points: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    period: "Jun 2026 — Now",
    title: "Full Stack Developer",
    company: "AI-agents startup",
    where: "E-commerce · India",
    summary:
      "I'm a core developer on an AI product that helps sellers on Amazon, Flipkart and Meesho sell more. It checks their listings, rewrites them, studies the market, runs ads and makes product images.",
    points: [
      "Built the flow that scores a listing and rewrites it, with checks so the new copy never says something untrue about the product.",
      "Built Portfolio Insights, where a seller sees how their products are doing against the rest of the category.",
      "Fixed subscription billing so it can be trusted, and built the credit wallet that charges per AI run and refunds the failed ones.",
    ],
    stack: ["Next.js", "Vercel AI SDK", "Cloudflare Workers", "NestJS", "Kafka"],
  },
  {
    period: "Jun 2024 — Jun 2026",
    title: "MERN Stack Developer",
    company: "Knovator Technologies",
    where: "Surat",
    summary: "Took products from start to finish for restaurant, healthcare and job-board businesses.",
    points: [
      "Connected restaurant ordering to the payment, POS and loyalty systems restaurants already use (Olo Pay, Toast POS, OLO, SpendGo, Punchh), and made sure nobody gets charged twice.",
      "Built the admin panels that staff at ICAI and at iCall (the mental-health helpline of TISS) use for their daily work.",
      "Made the slow pages fast, and kept each staff role to its own tools and data.",
    ],
    stack: ["Node.js", "TypeScript", "React", "Next.js", "MongoDB", "Directus"],
  },
  {
    period: "Aug 2023 — Feb 2024",
    title: "React Developer",
    company: "Infogram",
    where: "Ratlam",
    summary: "Built responsive React apps and a set of UI parts we could reuse.",
    points: [],
    stack: ["React", "Redux", "JavaScript"],
  },
];

/** Work is told as problem → what changed for the people using it. Tools live in the Stack section and the resume. */
export type Work = {
  index: string;
  title: string;
  kind: string;
  year: string;
  problem: string;
  solved: string[];
  visual: "agents" | "billing" | "integrations" | "admin";
};

export const work: Work[] = [
  {
    index: "01",
    title: "AI agents for marketplace sellers",
    kind: "Production · AI",
    year: "2026",
    problem:
      "Sellers on Amazon, Flipkart and Meesho lose sales because of weak listings. And every marketplace wants something different.",
    solved: [
      "A seller gets a score for any listing, plus the exact things to fix for that marketplace.",
      "The agent rewrites the listing for them and sticks to the real product facts. Nothing made up goes live.",
      "They can also see how their products are doing against the rest of the category.",
    ],
    visual: "agents",
  },
  {
    index: "02",
    title: "Billing that stays in order",
    kind: "Production · Payments",
    year: "2026",
    problem:
      "Payment updates don't always come in order, and some come late. When that goes wrong, a customer lands on the wrong plan.",
    solved: [
      "Now every subscription ends up in the right state, even when the updates come late or mixed up.",
      "People only pay for what worked. Each AI run is charged, and if a run fails the money goes back.",
    ],
    visual: "billing",
  },
  {
    index: "03",
    title: "Restaurant ordering, wired up",
    kind: "Knovator · Integrations",
    year: "2024–26",
    problem:
      "Restaurants already have their own payment, POS and loyalty systems. If the ordering product doesn't talk to all of them, nobody will use it.",
    solved: [
      "Online orders now go straight into the systems restaurants already use: Olo Pay, Toast POS, OLO, SpendGo and Punchh.",
      "Nobody gets charged twice, even if a payment request is sent again.",
      "New ordering screens and dashboards come together from 20+ shared parts, not from scratch every time.",
    ],
    visual: "integrations",
  },
  {
    index: "04",
    title: "Admin panels for ICAI & iCall",
    kind: "Knovator · SaaS",
    year: "2024–26",
    problem:
      "ICAI (the Institute of Chartered Accountants of India) and iCall, the mental-health helpline of TISS, both needed one simple place where staff could do their daily work.",
    solved: [
      "Both of them now run their daily work on the admin panels I built. Easy to manage, simple to use.",
      "Each staff member sees only the tools for their role, so sensitive records stay with the right people.",
      "The slow pages are fast now, so nobody sits waiting for a list or a report to load.",
    ],
    visual: "admin",
  },
];

/** things I built on my own time; `status` is shown where there is no public link yet */
export type Project = {
  title: string;
  tag: string;
  note: string;
  links: { label: string; href: string }[];
  status?: string;
};

/** my own app, shown bigger than the rest */
export const featured: Project = {
  title: "Candor",
  tag: "My own app · Live on Google Play",
  note: "Stuck between two choices? Ask on Candor. Strangers vote, and once you vote you see the live split. No login, no profile, no followers. I built it and shipped it on my own, and it's been on Google Play since September 2026.",
  links: [
    { label: "Google Play", href: "https://play.google.com/store/apps/details?id=app.candor" },
    { label: "Website", href: "https://candor-beige.vercel.app" },
  ],
};

export const projects: Project[] = [
  {
    title: "Stock Assist",
    tag: "Research tool",
    note: "My research tool for Indian stocks. It tests a momentum strategy on 22 years of NSE data with real costs and tax counted, and puts chart analysis from two AI models side by side.",
    links: [
      { label: "Live app", href: "https://stock-assist-web.vercel.app" },
      { label: "GitHub", href: "https://github.com/kunnu223/stock-assist-nse" },
    ],
  },
  {
    title: "AI Video Studio",
    tag: "Automation",
    note: "Makes the videos for my 3 YouTube channels. I give it a script and data, and it gives back a finished video: AI voice, animated scenes, captions and Shorts, with automatic checks. A second agent reads the ideas I send from my phone, looks for proof of demand and tells me Go or Drop.",
    links: [],
  },
  {
    title: "Job-data tools on Apify",
    tag: "Data tools",
    note: "9 small tools that turn public job boards (Workable, SmartRecruiters, Teamtailor, Personio, Recruitee, Seek, Dice and more) into clean hiring data. A check runs on all of them every day.",
    links: [],
    status: "Apify Store listing in review",
  },
];

export type StackGroup = { name: string; items: { label: string; level: "daily" | "working" }[] };

export const stack: StackGroup[] = [
  {
    name: "AI & LLM",
    items: [
      { label: "OpenAI · Anthropic · Gemini · Groq APIs", level: "daily" },
      { label: "Vercel AI SDK", level: "daily" },
      { label: "AI agents", level: "daily" },
      { label: "Tool calling", level: "working" },
      { label: "Structured output · code checks", level: "daily" },
    ],
  },
  {
    name: "Backend",
    items: [
      { label: "Node.js · TypeScript", level: "daily" },
      { label: "NestJS · Express", level: "daily" },
      { label: "REST APIs · JWT · RBAC", level: "daily" },
      { label: "Webhooks · idempotency", level: "daily" },
      { label: "Microservices · Kafka", level: "working" },
    ],
  },
  {
    name: "Frontend",
    items: [
      { label: "React", level: "daily" },
      { label: "Next.js", level: "daily" },
      { label: "Redux · Context", level: "working" },
    ],
  },
  {
    name: "Data & infra",
    items: [
      { label: "MongoDB", level: "daily" },
      { label: "PostgreSQL · MySQL · Prisma", level: "working" },
      { label: "Directus CMS", level: "working" },
      { label: "Cloudflare Workers · D1 · Vercel", level: "working" },
      { label: "Docker", level: "working" },
    ],
  },
];

export const marquee = [
  "TypeScript",
  "Node.js",
  "NestJS",
  "React",
  "Next.js",
  "Vercel AI SDK",
  "OpenAI",
  "Anthropic",
  "Gemini",
  "Kafka",
  "MongoDB",
  "PostgreSQL",
  "Cloudflare Workers",
  "Razorpay",
  "Toast POS",
];

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];
