import type { Metadata, Viewport } from "next";
import "@fontsource/creepster";
import "@fontsource/pirata-one";
import "@fontsource/im-fell-english";
import "@fontsource/im-fell-english/400-italic.css";
import "@fontsource/special-elite";
import "./globals.css";
import { site } from "../lib/content";
import { Haunt } from "../components/Haunt";
import { Sky } from "../components/Sky";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: ["Sukhad Sahay", "Linux", "networking", "DevOps", "homelab", "Bangalore", "C++", "Next.js"],
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { title: site.title, description: site.description, url: site.url, siteName: site.name, locale: "en_IN", type: "profile" },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#08040f" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  homeLocation: { "@type": "Place", name: site.location },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Dayananda Sagar College of Engineering" },
  knowsAbout: ["Linux", "Computer networking", "DevOps", "Server administration", "Backend development", "C++"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-mode="haunted" data-gate="closed" suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript><style>{".gate,.ghost,.spider,.mbox,.banish{display:none!important}html{overflow:auto!important}"}</style></noscript>
        <Sky />
        {children}
        <Haunt />
      </body>
    </html>
  );
}
