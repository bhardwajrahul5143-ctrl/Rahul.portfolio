import type { Metadata, Viewport } from "next";
import { baseMetadata, siteConfig } from "@/lib/seo";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { OrbitalNav } from "@/components/layout/OrbitalNav";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { BackgroundLayers } from "@/components/background/BackgroundLayers";
import "./globals.css";

export const metadata: Metadata = baseMetadata;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#030712" },
    { media: "(prefers-color-scheme: light)", color: "#f1f5f9" },
  ],
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  jobTitle: "Senior Full-Stack Engineer",
  description: siteConfig.description,
  sameAs: [
    "https://github.com/rahulkumar-dev",
    "https://linkedin.com/in/rahulkumar-dev",
    "https://x.com/rahulkumar_dev",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('rk-universe-theme');if(t)document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="grain antialiased">
        <ThemeProvider>
          <BackgroundLayers />
          <ScrollProgress />
          <OrbitalNav />
          <main id="universe-main" className="relative z-[2]">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
