import type { Metadata } from "next";
import { profile } from "@/data/profile";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://rahulkumar.dev";

export const siteConfig = {
  name: profile.name,
  title: `${profile.name} — ${profile.title}`,
  description: profile.tagline,
  url: siteUrl,
  ogImage: `${siteUrl}/og-image.svg`,
  creator: "@rahulkumar_dev",
  keywords: [
    "Rahul Kumar",
    "Full Stack Developer",
    "React Developer",
    "Next.js",
    "TypeScript",
    "Software Engineer",
    "Bengaluru",
  ],
};

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${profile.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: profile.name, url: siteConfig.url }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: profile.name,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: profile.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: siteConfig.creator,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: siteConfig.url },
};
