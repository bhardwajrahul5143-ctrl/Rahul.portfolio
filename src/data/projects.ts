import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "orbit-commerce",
    title: "Orbit Commerce",
    description:
      "Headless e-commerce platform processing 12K+ orders daily with sub-200ms checkout.",
    longDescription:
      "Led frontend architecture for a headless commerce stack serving enterprise retailers. Implemented edge-cached product pages, optimistic cart updates, and a plugin-based checkout flow that reduced abandonment by 18%.",
    category: "enterprise",
    tags: ["Next.js", "TypeScript", "Stripe", "Redis", "AWS"],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80&auto=format&fit=crop",
    liveUrl: "https://orbit-commerce-demo.vercel.app",
    githubUrl: "https://github.com/rahulkumar-dev/orbit-commerce",
    year: 2025,
    featured: true,
  },
  {
    id: "pulse-dashboard",
    title: "Pulse Analytics",
    description:
      "Real-time operational dashboard with WebSocket streams and custom charting engine.",
    longDescription:
      "Built a real-time analytics dashboard for operations teams monitoring fleet telemetry. Custom canvas-based charts handle 50K data points without jank. Role-based views and alert routing integrated with PagerDuty.",
    category: "web",
    tags: ["React", "D3.js", "WebSockets", "PostgreSQL"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&auto=format&fit=crop",
    liveUrl: "https://pulse-analytics-demo.vercel.app",
    githubUrl: "https://github.com/rahulkumar-dev/pulse-analytics",
    year: 2024,
    featured: true,
  },
  {
    id: "nexus-assistant",
    title: "Nexus Assistant",
    description:
      "Context-aware AI copilot embedded in enterprise workflows with RAG over internal docs.",
    longDescription:
      "Designed an AI assistant that indexes Confluence, Notion, and GitHub wikis into a vector store. Streaming responses with citation cards increased support ticket resolution speed by 34% in pilot teams.",
    category: "ai",
    tags: ["OpenAI", "Pinecone", "Next.js", "LangChain"],
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80&auto=format&fit=crop",
    liveUrl: "https://nexus-assistant-demo.vercel.app",
    githubUrl: "https://github.com/rahulkumar-dev/nexus-assistant",
    year: 2025,
    featured: true,
  },
  {
    id: "streamsync-api",
    title: "StreamSync API",
    description:
      "Event-sourced notification platform delivering 2M+ messages per day with 99.97% uptime.",
    longDescription:
      "Architected a multi-tenant notification service with Kafka ingestion, idempotent delivery, and per-tenant rate limiting. SDKs for Node and Python reduced integration time from weeks to hours.",
    category: "enterprise",
    tags: ["NestJS", "Kafka", "PostgreSQL", "Docker"],
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80&auto=format&fit=crop",
    githubUrl: "https://github.com/rahulkumar-dev/streamsync-api",
    year: 2024,
    featured: false,
  },
  {
    id: "fieldops-mobile",
    title: "FieldOps Mobile",
    description:
      "Offline-first field service app used by 3,000+ technicians across 12 countries.",
    longDescription:
      "React Native app with SQLite sync, geofenced check-ins, and signature capture. Background sync queue handles intermittent connectivity in rural deployment zones.",
    category: "mobile",
    tags: ["React Native", "Expo", "SQLite", "Maps"],
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80&auto=format&fit=crop",
    liveUrl: "https://expo.dev/@rahulkumar/fieldops-mobile",
    githubUrl: "https://github.com/rahulkumar-dev/fieldops-mobile",
    year: 2023,
    featured: false,
  },
  {
    id: "design-system-kit",
    title: "Aurora Design System",
    description:
      "Open-source component library with 40+ accessible primitives and Figma parity.",
    longDescription:
      "Published an open-source design system adopted by three product squads. Includes Storybook docs, visual regression tests, and automated token sync from Figma via Style Dictionary.",
    category: "opensource",
    tags: ["React", "Storybook", "Radix UI", "Tailwind"],
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&q=80&auto=format&fit=crop",
    githubUrl: "https://github.com/rahulkumar-dev/aurora-design-system",
    year: 2023,
    featured: false,
  },
  {
    id: "docmind-search",
    title: "DocMind Search",
    description:
      "Semantic document search across PDFs, slides, and wikis with highlight previews.",
    longDescription:
      "Hybrid search combining BM25 and vector similarity. Chunking pipeline preserves table structure. Admin console for re-indexing and relevance tuning.",
    category: "ai",
    tags: ["Python", "FastAPI", "OpenAI", "Elasticsearch"],
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&q=80&auto=format&fit=crop",
    githubUrl: "https://github.com/rahulkumar-dev/docmind-search",
    year: 2024,
    featured: false,
  },
  {
    id: "ledgerflow",
    title: "LedgerFlow",
    description:
      "Double-entry accounting microservice with audit trails and multi-currency support.",
    longDescription:
      "Financial ledger service with immutable event log, reconciliation jobs, and SOC2-ready audit exports. Handles INR, USD, and EUR with daily FX rate ingestion.",
    category: "enterprise",
    tags: ["Node.js", "PostgreSQL", "Prisma", "Jest"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80&auto=format&fit=crop",
    githubUrl: "https://github.com/rahulkumar-dev/ledgerflow",
    year: 2022,
    featured: false,
  },
];

export const projectCategories = [
  { id: "all" as const, label: "All Dimensions" },
  { id: "web" as const, label: "Web Platforms" },
  { id: "mobile" as const, label: "Mobile" },
  { id: "ai" as const, label: "AI Systems" },
  { id: "opensource" as const, label: "Open Source" },
  { id: "enterprise" as const, label: "Enterprise" },
];
