import type { Achievement, Certificate } from "@/types";

export const achievements: Achievement[] = [
  { id: "a1", label: "Years of Experience", value: 7, suffix: "+" },
  { id: "a2", label: "Production Projects Shipped", value: 48, suffix: "+" },
  { id: "a3", label: "Engineers Mentored", value: 12 },
  { id: "a4", label: "Open Source Stars", value: 2.4, suffix: "K", prefix: "" },
  { id: "a5", label: "Users Impacted", value: 3, suffix: "M+", prefix: "" },
  { id: "a6", label: "Talks & Workshops", value: 9 },
];

export const certificates: Certificate[] = [
  {
    id: "c1",
    title: "AWS Solutions Architect — Associate",
    issuer: "Amazon Web Services",
    year: "2024",
    credentialUrl: "https://aws.amazon.com/certification/",
  },
  {
    id: "c2",
    title: "Professional Scrum Master I",
    issuer: "Scrum.org",
    year: "2023",
  },
  {
    id: "c3",
    title: "Meta Front-End Developer",
    issuer: "Meta · Coursera",
    year: "2022",
  },
  {
    id: "c4",
    title: "Google Cloud Professional Cloud Developer",
    issuer: "Google Cloud",
    year: "2023",
    credentialUrl: "https://cloud.google.com/certification",
  },
];

export const milestones = [
  "Led platform migration serving 3M+ monthly active users",
  "Speaker at React India 2024 — 'Performance as a Feature'",
  "Published 14 technical articles on architecture & DX",
  "Google Summer of Code mentor (2023 cohort)",
  "Patent pending: Real-time collaborative cursor protocol",
];
