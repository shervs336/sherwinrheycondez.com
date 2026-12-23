// Everything the site says lives here. Edit this file to change copy, links or projects.

export const site = {
  name: "Sherwin Rhey Condez",
  role: "Senior Full Stack Developer",
  url: "https://www.sherwinrheycondez.com",
  location: "Philippines · works remotely worldwide",
  years: "10+",
  // Leave empty to hide the email button; contact then goes through LinkedIn and Upwork.
  email: "sherwin@sherwinrheycondez.com",
  specialty: "PHP & Laravel Specialist",
  headline: "I design, build and ship production web apps, end to end.",
  intro:
    "10+ years building web applications for businesses, from government registration systems to enterprise eLearning, with PHP and Laravel as my specialty. In my own projects I also build with Next.js, Go and Python.",
  socials: [
    { label: "GitHub", href: "https://github.com/shervs336" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sherwinrheycondez/" },
    { label: "Upwork", href: "https://www.upwork.com/freelancers/~0194d23b04e1345379" },
    { label: "X", href: "https://twitter.com/SherwinRhey" },
  ],
} as const;

export const stats = [
  { value: "10+", label: "years building for the web" },
  { value: "18", label: "products shipped and live" },
  { value: "100", label: "Lighthouse scores on desktop" },
  { value: "iOS · Android · npm", label: "beyond the browser" },
];

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  proof: string[];
  stack: string[];
  live: string;
  code: string;
  featured?: boolean;
  /** Hosted on a free tier that sleeps when idle; the first visit takes about a minute. */
  sleeps?: boolean;
};

export const projects: Project[] = [
  {
    slug: "lanternly",
    name: "Lanternly",
    kind: "AI agent · Full stack",
    summary:
      "An AI research agent that plans, searches the web, reads sources and streams a report where every claim links to its source, with a live log of each step.",
    proof: ["Multi-agent deep mode", "Magic-link auth, saved and shareable reports", "Rate limits that keep it on free tiers"],
    stack: ["Next.js", "AI SDK", "Gemini", "Supabase", "Tavily"],
    live: "https://lanternly-research-agent.vercel.app",
    code: "https://github.com/shervs336/lanternly-research-agent",
    featured: true,
  },
  {
    slug: "tillread-api",
    name: "Tillread API",
    kind: "Public API · Backend",
    summary:
      "A public REST API that turns any bank's CSV into clean JSON, built with the parts a production API needs.",
    proof: ["Hashed keys, atomic token-bucket rate limiting", "Async jobs, idempotency keys, signed webhooks", "OpenAPI 3.1 docs and a generated typed SDK"],
    stack: ["Hono", "Zod OpenAPI", "Postgres", "Vitest"],
    live: "https://tillread-api.vercel.app",
    code: "https://github.com/shervs336/tillread-api",
    featured: true,
  },
  {
    slug: "pinfold",
    name: "Pinfold",
    kind: "Realtime · Full stack",
    summary:
      "A collaborative Kanban board with live cursors, presence, drag-and-drop that shows who is moving what, undo/redo and role-based invites.",
    proof: ["Security enforced in Postgres (RLS)", "24-check automated attack script", "Two-browser realtime tests on production"],
    stack: ["Next.js", "Supabase Realtime", "Postgres", "dnd-kit"],
    live: "https://pinfold-realtime-board.vercel.app",
    code: "https://github.com/shervs336/pinfold-realtime-board",
    featured: true,
  },
  {
    slug: "kettlefold",
    name: "Kettlefold Coffee",
    kind: "E-commerce · Full stack",
    summary:
      "A boutique storefront with Stripe checkout, signed webhooks, email receipts and AI taste search. Orders are saved exactly once, even with retries.",
    proof: ["Server-side prices and stock checks", "Idempotent order recording", "pgvector semantic search"],
    stack: ["Next.js", "Stripe", "Supabase", "pgvector", "Resend"],
    live: "https://kettlefold-coffee.vercel.app",
    code: "https://github.com/shervs336/kettlefold-coffee",
    featured: true,
  },
  {
    slug: "groundnote",
    name: "Groundnote",
    kind: "RAG · Evaluation",
    summary:
      "A docs assistant that cites every claim and declines what the docs don't cover, with a published 40-question evaluation.",
    proof: ["Hybrid BM25 + vector search with RRF", "94% facts stated, 97% faithful", "10/10 out-of-scope questions declined"],
    stack: ["Next.js", "AI SDK", "Transformers.js", "Vitest"],
    live: "https://groundnote-docs.vercel.app",
    code: "https://github.com/shervs336/groundnote",
  },
  {
    slug: "ferrypost",
    name: "Ferrypost",
    kind: "Go · Backend",
    summary:
      "A webhook delivery service in Go: signed events, retries with backoff, a circuit breaker per endpoint and a replayable dead-letter queue, with Postgres as the only infrastructure.",
    proof: ["613 deliveries/s on 2 CPUs, 5 ms median", "0 lost or duplicated in 44,000 events", "12 integration tests under the race detector"],
    stack: ["Go", "Postgres", "pgx", "Prometheus", "Docker"],
    live: "https://ferrypost.onrender.com",
    code: "https://github.com/shervs336/ferrypost",
    featured: true,
    sleeps: true,
  },
  {
    slug: "tilltag",
    name: "Tilltag",
    kind: "Python · ML API",
    summary:
      "An API that reads raw bank descriptors and returns the merchant, category, refunds and recurring charges, says why, and abstains instead of guessing.",
    proof: ["99.3% precision on businesses never seen", "98.1% on hand-labelled lines", "~7,600 rows/s on one core"],
    stack: ["Python", "FastAPI", "scikit-learn", "pytest", "Docker"],
    live: "https://tilltag.onrender.com",
    code: "https://github.com/shervs336/tilltag",
    featured: true,
    sleeps: true,
  },
  {
    slug: "tillread",
    name: "Tillread",
    kind: "Open source · npm",
    summary:
      "A zero-dependency TypeScript library that reads CSV exports from any bank, published on npm with a live playground.",
    proof: ["159 unit and property-based tests", "~200k rows per second, 6.3 kB", "Provenance-signed releases"],
    stack: ["TypeScript", "esbuild", "Vitest", "Changesets"],
    live: "https://tillread.vercel.app",
    code: "https://github.com/shervs336/tillread",
  },
  {
    slug: "sumfield",
    name: "Sumfield",
    kind: "Realtime · Multiplayer",
    summary:
      "An original number game for 2–8 players. The server is the referee: simultaneous claims always produce exactly one winner.",
    proof: ["Postgres row lock per move", "Reconnects keep the score", "Phone and desktop tested together"],
    stack: ["Next.js", "Postgres", "Supabase Realtime", "Playwright"],
    live: "https://sumfield.vercel.app",
    code: "https://github.com/shervs336/sumfield",
  },
  {
    slug: "sumwell",
    name: "Sumwell",
    kind: "Dashboard · Data",
    summary:
      "A personal finance dashboard with charts, budgets, private CSV import and plain-English questions that only ever pick filters.",
    proof: ["Bank CSVs stay in the browser", "31/31 browser tests", "Lighthouse 100 on desktop"],
    stack: ["Next.js", "Recharts", "Gemini"],
    live: "https://sumwell-finance-dashboard.vercel.app",
    code: "https://github.com/shervs336/sumwell-finance-dashboard",
  },
  {
    slug: "sumwell-mobile",
    name: "Sumwell Mobile",
    kind: "Mobile · iOS & Android",
    summary:
      "The pocket companion to Sumwell. One Expo codebase on iOS (TestFlight), Android (APK) and the web, with all data on the device.",
    proof: ["Native builds with EAS", "Local-first storage", "Haptics and dark mode"],
    stack: ["Expo", "React Native", "TypeScript"],
    live: "https://sumwell-mobile.vercel.app",
    code: "https://github.com/shervs336/sumwell-mobile",
  },
  {
    slug: "cutloom",
    name: "Cutloom",
    kind: "On-device AI · PWA",
    summary:
      "A background remover and 4× upscaler that runs entirely in the browser on WebGPU. Nothing is uploaded, and it works offline.",
    proof: ["WebGPU with CPU fallback", "Live network panel proves privacy", "Installable offline PWA"],
    stack: ["Transformers.js", "ONNX Runtime Web", "Service worker"],
    live: "https://cutloom-blush.vercel.app",
    code: "https://github.com/shervs336/cutloom",
  },
  {
    slug: "solvane",
    name: "Solvane",
    kind: "3D · Frontend",
    summary:
      "A real-time 3D watch configurator with 17,280 combinations, all generated in code, with live pricing, share links and AR on phones.",
    proof: ["No 3D model files", "Shareable builds in the URL", "AR Quick Look and Scene Viewer"],
    stack: ["Three.js", "React Three Fiber", "drei"],
    live: "https://solvane-watch-configurator.vercel.app",
    code: "https://github.com/shervs336/solvane-watch-configurator",
  },
  {
    slug: "ondra",
    name: "Ondra",
    kind: "SaaS marketing site",
    summary:
      "A premium landing page with an animated product demo, themes and a real waitlist that saves to Postgres and sends a confirmation email.",
    proof: ["Lighthouse 100 ×4 on desktop", "JS cut 22% in a performance pass", "Supabase + Resend waitlist"],
    stack: ["Next.js", "Tailwind CSS", "Supabase", "Resend"],
    live: "https://ondra-saas-landing.vercel.app",
    code: "https://github.com/shervs336/ondra-saas-landing",
  },
];

export const clientWork = [
  {
    name: "A&J Kakanin Co.",
    summary:
      "The website for a Filipino rice-cake catering business: grazing-table packages matched to guest count, a bilao and tub menu with an order cart, and an order builder that writes the customer's message for Messenger or text.",
    stack: ["HTML", "CSS", "JavaScript", "Netlify", "GoatCounter"],
    href: "https://ajkakaninco.netlify.app/",
    linkLabel: "Visit site",
    image: "/work/kakanin.png",
  },
  {
    name: "A&J Kakanin Co.: order system",
    summary:
      "The staff app behind the website, used to run the holiday rush: orders grouped by day with sales, collected and to-collect totals, live updates on every phone, prep lists and delivery runs. Access is enforced in Firestore security rules: Google sign-in, an admin-managed email allowlist, and admin and staff roles.",
    stack: ["JavaScript", "Firebase Auth", "Firestore", "Security rules", "PWA"],
    note: "Private staff app · customer details blurred",
    image: "/work/kakanin-orders.png",
  },
  {
    name: "VertexPoint Technology",
    summary:
      "The company site for a Philippines-based custom software and SaaS studio: service and about pages, a free-consultation funnel, original on-brand illustrations generated in Python, and a privacy-first cookie banner.",
    stack: ["WordPress", "Astra", "Spectra", "Python (SVG)", "CSS"],
    href: "https://vertexpoint.online/",
    linkLabel: "Visit site",
    image: "/work/vertexpoint.png",
  },
  {
    name: "Subic Bay Freeport Zone: e-Registration",
    summary:
      "The official online platform where businesses in the Subic Bay Freeport Zone register, apply for permits, renew certificates and manage transactions.",
    stack: ["Laravel", "PHP", "MySQL", "Bootstrap", "jQuery"],
    href: "https://e-subicbay.com/",
    linkLabel: "Visit site",
  },
  {
    name: "Hello Demo",
    summary:
      "A social platform for the music industry where artists share demos and labels discover new talent, with audio processing on upload.",
    stack: ["Laravel", "MySQL", "AWS", "ffmpeg", "WordPress"],
    href: "https://web.archive.org/web/20220929184754/https://hello-demo.com/",
    linkLabel: "Archived site",
  },
];

// Newest end date first. Overlapping periods are real; keep the dates as they are.
export const workHistory = [
  { company: "Rockwell Information Services", role: "Web App Developer", type: "Independent contractor", period: "Sep 2024 – Oct 2026" },
  { company: "Aspedia Australia", role: "PHP Developer", type: "Part-time", period: "Oct 2024 – Nov 2025" },
  { company: "FishVision Mobile and Web Solutions", role: "Senior Laravel/PHP Developer", type: "Contract", period: "Mar 2024 – Jul 2024" },
  { company: "VidVersity", role: "Full Stack Developer", type: "Part-time", period: "Mar 2023 – Jun 2024" },
  { company: "DEEPCI.com", role: "Software Engineer", type: "Full-time", period: "Aug 2023 – Mar 2024" },
  { company: "SeaLogs", role: "Full-stack Developer", type: "Full-time, then part-time", period: "Jan 2022 – Oct 2023" },
  { company: "Hello Demo LLC", role: "Lead Full Stack Developer", type: "Independent contractor", period: "Jun 2019 – Dec 2022" },
  { company: "Polar Web Design", role: "WordPress Developer", type: "Freelance, part-time", period: "Jun 2019 – Feb 2021" },
];

export const capabilities = [
  {
    title: "Backend & APIs",
    items: ["Laravel / PHP", "Node.js, Hono", "Python, Go", "REST, OpenAPI, webhooks", "Auth, rate limiting, queues & jobs"],
  },
  {
    title: "Frontend",
    items: ["React, Next.js", "TypeScript", "Tailwind CSS", "Three.js, accessibility, performance"],
  },
  {
    title: "Data",
    items: ["PostgreSQL, MySQL", "Supabase (RLS, Realtime)", "pgvector, search", "Migrations & data modelling"],
  },
  {
    title: "AI",
    items: ["Agents and tool use", "RAG with evaluations", "On-device models (WebGPU)", "Guardrails and cost limits"],
  },
  {
    title: "Payments & integrations",
    items: ["Stripe", "Transactional email", "Third-party APIs", "Payment gateways"],
  },
  {
    title: "Shipping",
    items: ["Vercel, AWS, Linux servers", "GitHub Actions CI", "Playwright, Vitest", "Expo / EAS for mobile"],
  },
];

export const principles = [
  {
    title: "Correct under pressure",
    body: "Idempotent webhooks, row locks, server-side prices. I design for retries, races and bad input, then write the test that proves it.",
  },
  {
    title: "Security in the right layer",
    body: "Permissions enforced in the database, keys stored as hashes, inputs validated at the edge, and an attack script in CI.",
  },
  {
    title: "Measured, not guessed",
    body: "Lighthouse budgets, load tests, bundle-size limits and published AI evaluations. If it matters, there is a number for it.",
  },
  {
    title: "Written down",
    body: "Every project ships with a README, an architecture note and a case study, so the next developer (or client) is never guessing.",
  },
];
