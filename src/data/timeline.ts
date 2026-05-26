import type { TimelineEvent } from "@/types";

export const timelineEvents: TimelineEvent[] = [
  {
    id: "t1",
    year: "2024 — Present",
    title: "Senior Full-Stack Engineer",
    organization: "NovaScale Technologies",
    description:
      "Leading the customer platform squad — owning architecture for the merchant dashboard, design system adoption, and performance budgets across 40+ micro-frontends.",
    highlights: [
      "Reduced LCP from 4.2s to 1.4s on core flows",
      "Introduced feature flags & progressive rollout framework",
      "Mentored 4 engineers to mid-level promotion",
    ],
    type: "work",
  },
  {
    id: "t2",
    year: "2022 — 2024",
    title: "Full-Stack Engineer II",
    organization: "CloudBridge Systems",
    description:
      "Built real-time collaboration features and internal developer tooling. Drove migration from Pages Router to App Router across three products.",
    highlights: [
      "Shipped StreamSync notification platform",
      "Led React Native field app to production",
      "Established frontend guild & RFC process",
    ],
    type: "work",
  },
  {
    id: "t3",
    year: "2021",
    title: "Open Source Maintainer",
    organization: "Aurora Design System",
    description:
      "Released and maintained an accessible component library adopted by external teams. 2.4K GitHub stars, featured in React Status newsletter.",
    highlights: [
      "40+ production-ready components",
      "Automated visual regression in CI",
      "Community contributions from 28 developers",
    ],
    type: "milestone",
  },
  {
    id: "t4",
    year: "2019 — 2022",
    title: "Software Engineer",
    organization: "Innovent Labs",
    description:
      "Full-stack development on B2B SaaS products. Owned billing module rewrite and PostgreSQL query optimization initiative.",
    highlights: [
      "LedgerFlow accounting service from zero to prod",
      "Cut API p95 latency by 62%",
      "On-call rotation lead for payments squad",
    ],
    type: "work",
  },
  {
    id: "t5",
    year: "2019",
    title: "B.Tech Computer Science",
    organization: "National Institute of Technology, Warangal",
    description:
      "Graduated with distinction. Thesis on distributed caching strategies for edge CDNs. Teaching assistant for Data Structures course.",
    highlights: [
      "GPA 8.7 / 10",
      "Google Summer of Code contributor",
      "Hackathon winner — Smart India Hackathon regional",
    ],
    type: "education",
  },
  {
    id: "t6",
    year: "2017",
    title: "First Production Deploy",
    organization: "Freelance · Campus Projects",
    description:
      "Built booking systems for local businesses while studying. Learned that shipping beats perfection — and that users always find edge cases.",
    highlights: [
      "5 client projects delivered",
      "Discovered love for DX tooling",
      "Started daily coding journal",
    ],
    type: "milestone",
  },
];
