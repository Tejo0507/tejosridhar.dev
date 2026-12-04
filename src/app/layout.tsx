import type { Metadata, Viewport } from "next";
import { Geist, Host_Grotesk } from "next/font/google";
import "./globals.css";
import { person } from "@/content/data";
import { scrollBody, scrollHead } from "@/lib/scroll";
import { TooltipProvider } from "@/components/ui/tooltip";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const host = Host_Grotesk({ subsets: ["latin"], variable: "--font-host", display: "swap", weight: ["500", "600", "700"] });

const site = "https://www.tejosridhar.dev";
const description =
  "Tejo Sridhar M V S, AI/ML engineer in Chennai. Author of Morphism Engine, a formally verified pipeline engine on PyPI. Research on quantized LLMs, interpretability and trustworthy AI.";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "Tejo Sridhar | AI/ML Engineer", template: "%s · Tejo Sridhar" },
  description,
  authors: [{ name: person.name, url: site }],
  keywords: ["Tejo Sridhar", "AI engineer", "ML engineer", "Morphism Engine", "LLM", "RAG", "multi-agent", "Chennai", "SRMIST"],
  openGraph: { type: "website", url: site, title: "Tejo Sridhar | AI/ML Engineer", description, siteName: "Tejo Sridhar" },
  twitter: { card: "summary_large_image", title: "Tejo Sridhar | AI/ML Engineer", description },
  alternates: { canonical: site },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  alternateName: "Tejo",
  jobTitle: "AI/ML Engineer",
  url: site,
  email: `mailto:${person.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "SRM Institute of Science and Technology" },
  sameAs: [person.links.github, person.links.linkedin],
  knowsAbout: ["Large language models", "Retrieval-augmented generation", "Multi-agent systems", "Formal verification", "Federated learning", "Quantization"],
};

// Runs before paint: stored choice, else the system setting. No flash.
const themeScript = `try{var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${host.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + scrollHead }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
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
