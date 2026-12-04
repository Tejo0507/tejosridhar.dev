import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const sections = [
  { href: "/#work", label: "Work" },
  { href: "/#research", label: "Research" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-svh max-w-2xl flex-col justify-center px-5 py-24 sm:px-8">
      <p className="text-[15px] text-muted-foreground">404</p>
      <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.04em]">This page doesn&rsquo;t exist.</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
        The link may be old or mistyped. Everything on this site is on one page.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button asChild size="lg" className="h-11 rounded-full px-6 text-[15px]">
          <Link href="/">
            <ArrowLeft className="size-4" /> Back to the home page
          </Link>
        </Button>
      </div>
      <nav aria-label="Sections" className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
        {sections.map((s) => (
          <a key={s.href} href={s.href} className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
            {s.label}
          </a>
        ))}
      </nav>
    </main>
  );
}
