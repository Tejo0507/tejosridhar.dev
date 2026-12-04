import type { Metadata, Viewport } from "next";
import { Geist, Host_Grotesk } from "next/font/google";
import "./globals.css";
import { person } from "@/content/data";
import { description, jsonLd, keywords, site, title } from "@/content/seo";
import { scrollBody, scrollHead } from "@/lib/scroll";
import { TooltipProvider } from "@/components/ui/tooltip";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const host = Host_Grotesk({ subsets: ["latin"], variable: "--font-host", display: "swap", weight: ["500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: title, template: "%s · Tejo Sridhar" },
  description,
  applicationName: "Tejo Sridhar",
  authors: [{ name: person.name, url: site }],
  creator: person.name,
  keywords,
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: site,
    title,
    description,
    siteName: "Tejo Sridhar",
    locale: "en_IN",
    firstName: "Tejo Sridhar",
    lastName: "M V S",
    username: "Tejo0507",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

// Runs before paint: stored choice, else the system setting. No flash.
const themeScript = `try{var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}`;

// "<" escaped so the JSON can never close the script tag.
const ld = JSON.stringify(jsonLd()).replace(/</g, "\\u003c");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${host.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + scrollHead }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="Site summary for language models" />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-foreground focus:px-3 focus:py-2 focus:text-background">
          Skip to content
        </a>
        <TooltipProvider delayDuration={150}>{children}</TooltipProvider>
        <script dangerouslySetInnerHTML={{ __html: scrollBody }} />
      </body>
    </html>
  );
}
