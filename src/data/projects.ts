export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tag: string;
  tech: string[];
  /** Repository on GitHub, only when it is public. */
  href?: string;
  /** Live site that anyone can open. */
  site?: string;
};

export const projects: Project[] = [
  {
    id: "alra-plastic",
    title: "ALRA ERP",
    description: "QR-based traceability PWA for a plastic recycling plant",
    longDescription:
      "Follows every material lot from receiving through grinding, pelletizing and sale or customer return, with inventory by material state, productivity metrics and automated PDF reports sent by email. The browser generates the reports with jsPDF, and a Supabase Edge Function sends them through Resend. Multi-step inventory operations are atomic via PostgreSQL RPC functions, role-based access is enforced with Row Level Security, and the app was migrated from Expo/React Native to a Next.js PWA with a dependency-free QR generator and camera scanning — backward-compatible with labels already printed on the plant floor.",
    image: "/projects/alra-plastic.svg",
    tag: "Client · Production",
    tech: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Edge Functions", "Resend", "jsPDF"],
  },
  {
    id: "ccecin-erp",
    title: "CCECIN ERP",
    description: "Offline-first field-service PWA with GPS geofencing",
    longDescription:
      "Mobile-first PWA where fire-extinguisher technicians sign service reports at client plants. Reports persist in IndexedDB and sync in the background through a custom Service Worker, with idempotent sync and server-assigned folio numbers to prevent duplicates. GPS geofencing only lets a report start inside a plant's boundary, with admin-editable areas on a Leaflet map and RLS/trigger-based access control.",
    image: "/projects/ccecin-erp.svg",
    tag: "Client · Production",
    tech: ["Next.js 16", "Server Actions", "React 19", "TypeScript", "Supabase", "PostgreSQL", "IndexedDB", "Leaflet"],
  },
  {
    id: "storix",
    title: "Storix",
    description: "Tech apparel store where the print is drawn live on real garment photos",
    longDescription:
      "Online store by Neurovix for t-shirts and hoodies printed with programming-language and tool logos. The product page draws the chosen logo on top of a real photo of the garment, so customers can change its color, size and position before adding it to the cart. A server-side checkout creates the payment with Mercado Pago, a signed webhook confirms it, and shipping quotes come from a courier API. The storefront is live in English and Spanish, and the admin panel is still in development.",
    image: "/projects/storix.svg",
    tag: "Product · In Progress",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Supabase", "Mercado Pago", "Skydropx", "sharp"],
    site: "https://store.neurovix.app",
  },
  {
    id: "hermes-agent",
    title: "Hermes AI Agent",
    description: "Self-hosted AI agent & a portfolio that updates itself",
    longDescription:
      "A persistent AI agent on Fedora Linux (systemd, Telegram gateway, scheduled automations) connected to GitHub through MCP and to Google Workspace, with 68 skills for code review, PR workflows, debugging and testing across Claude Code, Codex and OpenCode. The same server keeps this portfolio up to date on every push: GitHub webhooks travel through a Cloudflare Tunnel to a Go service that removes private details and stores the activity in PostgreSQL. It runs in Docker and the server exposes no public ports.",
    image: "/projects/hermes-agent.svg",
    tag: "AI · In Progress",
    tech: ["Python", "Linux", "Docker", "Go", "PostgreSQL", "Cloudflare Tunnel", "MCP", "Claude Code", "Codex"],
    href: "https://github.com/fernandovmedina/jarvis",
  },
  {
    id: "tindertec",
    title: "TinderTec",
    description: "University social platform — 200+ organic users on launch day",
    longDescription:
      "Social platform for students of TecNM Campus Saltillo. Reached 200+ organic users on its first day with no paid acquisition. After an App Store rejection, the Flutter app was re-engineered as a Next.js, Supabase and Stripe web platform in under three days.",
    image: "/projects/tindertec.svg",
    tag: "Product · Startup",
    tech: ["Flutter", "Next.js", "Supabase", "Stripe"],
    href: "https://github.com/neurovix/tindertec-flutter",
  },
  {
    id: "tax-fraud-detection",
    title: "Invoice Fraud Auditor",
    description: "Hackathon prototype that audits accounting records for invoice fraud",
    longDescription:
      "Built by a team of four at HackMTY 2026 for the Infosys challenge. An auditor uploads a company's accounting tables as CSV files and follows the analysis live. The result is a case file where every finding cites the records that prove it, with a graph of the money trail and the leads that were examined and declined. Detection is rule-based, with 24 SQL detectors for schemes such as kickbacks and round-tripping. A language model is only used in the chatbot that answers questions about the documents.",
    image: "/projects/tax-fraud-detection.svg",
    tag: "Fullstack · Hackathon",
    tech: ["Next.js 16", "TypeScript", "React Flow", "Python", "FastAPI", "PostgreSQL", "LangChain", "Ollama", "ChromaDB"],
  },
  {
    id: "klientra",
    title: "Klientra",
    description: "Offline app in Spanish for the Mexican market to track what clients owe",
    longDescription:
      "Replaces the credit notebook of people who sell on credit and collect in installments: add a client with the total owed, record each payment and see what is left. It is a PWA that runs entirely in the browser, with no account, server or analytics, and every record stays on the phone. The balance is never stored, it is always the total minus the payments, and each change is a single IndexedDB transaction, so two quick taps cannot overwrite each other. Playwright tests shut the server down to prove that it works offline.",
    image: "/projects/klientra.svg",
    tag: "Product · In Progress",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "IndexedDB", "Service Worker", "Playwright", "GitHub Actions"],
  },
  {
    id: "netflix-clone",
    title: "Streaming Platform",
    description: "Streaming platform with a Next.js frontend and a Go backend being rewritten",
    longDescription:
      "Streaming platform built from scratch. The first version had a Go authentication gateway (JWT validation, middleware, protected reverse proxying) in front of Go services behind an NGINX load balancer, workers that converted uploads to HLS, and a PostgreSQL schema for catalog, favorites and per-user watch progress. That backend is now being rewritten, so the hand-crafted Next.js + Tailwind frontend currently runs on placeholder data.",
    image: "/projects/netflix-clone.svg",
    tag: "Fullstack · In Progress",
    tech: ["Next.js", "TypeScript", "Go", "NGINX", "Docker", "PostgreSQL", "HLS"],
    href: "https://github.com/fernandovmedina/netflix-clone",
  },
  {
    id: "xray-diagnosis",
    title: "X-Ray Diagnosis",
    description: "ML model that detects diseases from chest x-ray images",
    longDescription:
      "Medical web app where a doctor chooses an x-ray image and a machine-learning model classifies it as COVID, edema, tuberculosis or normal. The model was trained with Teachable Machine and runs in the browser with TensorFlow.js, so the image never leaves the device. A Next.js API route then asks a language model for general recommendations, and Supabase handles sign-in.",
    image: "/projects/xray-diagnosis.svg",
    tag: "Machine Learning",
    tech: ["Next.js", "TypeScript", "TensorFlow.js", "Teachable Machine", "Supabase", "OpenRouter"],
    href: "https://github.com/fernandovmedina/school-doctor-project",
  },
  {
    id: "car-advisor",
    title: "Car Advisor",
    description: "ML model that tells you if a used car is worth buying",
    longDescription:
      "The user enters the details of a used car and a machine-learning model predicts whether it is a good buy. Built with a FastAPI backend running a scikit-learn random forest and an Astro frontend.",
    image: "/projects/car-advisor.svg",
    tag: "Machine Learning",
    tech: ["Python", "FastAPI", "scikit-learn", "Astro", "NumPy"],
    href: "https://github.com/fernandovmedina/pdatascience",
  },
  {
    id: "portfolio-site",
    title: "fervzqz.tech",
    description: "This portfolio, with project pages and a live activity feed",
    longDescription:
      "The site you are reading. Each project has its own page, with an architecture diagram read from the ARCHITECTURE.md of its repository, so a change in the documentation arrives without a deploy. The list of important commits is checked during the build, and a wrong project id, hash or date stops it before production. The 3D figures are computed from their equations and only drawn while on screen, and visitors who prefer reduced motion get a still frame.",
    image: "/projects/portfolio-site.svg",
    tag: "Fullstack · Production",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "GSAP", "three.js", "Mermaid", "KaTeX", "Vercel"],
    href: "https://github.com/fernandovmedina/fervzqz.tech",
  },
  {
    id: "logic-exercises",
    title: "Algorithms & Data Structures",
    description: "40+ solved problems — LeetCode, Codeforces, Beecrowd & ICPC",
    longDescription:
      "A continuously growing repository of 40+ solutions in Python: LeetCode (27), Amazon-style interview questions (9), Beecrowd, Codeforces and ICPC — covering hash maps, sliding window, two pointers, backtracking and graph/grid traversal.",
    image: "/projects/logic-exercises.svg",
    tag: "Algorithms",
    tech: ["Python", "Algorithms", "Data Structures"],
    href: "https://github.com/fernandovmedina/logic-exercises",
  },
  {
    id: "grandparents-app",
    title: "Grandparents App",
    description: "One-tap photo dialer for elderly people",
    longDescription:
      "Mobile app designed for elderly people who can't read or use phones: a grid with the faces of their family members — tap a face and the phone call starts. Built in the first year I learned to code, with React Native and community libraries for deep linking and calls.",
    image: "/projects/grandparents-app.svg",
    tag: "Mobile",
    tech: ["React Native", "JavaScript"],
    href: "https://github.com/fernandovmedina/grandparents-app",
  },
];
