"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/ui/blur-fade";
import { person } from "@/content/data";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = card.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const onLeave = () => {
    card.current?.style.setProperty("--mx", "50%");
    card.current?.style.setProperty("--my", "0%");
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl scroll-mt-8 px-5 pb-36 pt-24 sm:px-8 md:pt-32">
      <BlurFade inView>
        <div
          ref={card}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          style={{ "--mx": "50%", "--my": "0%" } as React.CSSProperties}
          className="group/contact relative isolate overflow-hidden rounded-3xl border bg-card px-6 py-14 text-center sm:px-12 sm:py-20 dark:border-white/10 dark:bg-[#0d0d0e]"
        >
          {/* spotlight that follows the cursor */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 transition-[background] duration-300 [background:radial-gradient(520px_circle_at_var(--mx)_var(--my),rgba(214,60,32,0.13),transparent_65%)] dark:[background:radial-gradient(520px_circle_at_var(--mx)_var(--my),rgba(210,54,31,0.32),rgba(120,24,12,0.12)_40%,transparent_70%)]"
          />
          {/* dot grid, visible only near the cursor */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 opacity-70 [background-image:radial-gradient(circle_at_1px_1px,rgba(214,60,32,0.55)_1px,transparent_0)] [background-size:18px_18px] [mask-image:radial-gradient(260px_circle_at_var(--mx)_var(--my),black,transparent)] dark:[background-image:radial-gradient(circle_at_1px_1px,rgba(242,163,58,0.6)_1px,transparent_0)]"
          />
          <h2 id="contact-title" className="relative mx-auto max-w-3xl text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            Building something in agentic AI? Let&rsquo;s talk.
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-muted-foreground">
            Or if you just want to talk multi-agent systems, write to me. I read every message.
          </p>

          <div className="relative mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="h-12 rounded-full px-6 text-[15px]">
              <a href={`mailto:${person.email}`}>{person.email}</a>
            </Button>
            <Button size="lg" variant="outline" onClick={copy} className="h-12 rounded-full px-5 text-[15px]" aria-live="polite">
              {copied ? <><Check className="size-4" /> Copied</> : <><Copy className="size-4" /> Copy email</>}
            </Button>
          </div>
          <div className="relative mt-4 flex flex-wrap items-center justify-center gap-2">
            <Button asChild variant="ghost" className="rounded-full">
              <a href={person.resume} download><Download className="size-4" /> Résumé (PDF)</a>
            </Button>
            <Button asChild variant="ghost" className="rounded-full">
              <a href={person.links.github} target="_blank" rel="noopener noreferrer"><GitHubLogoIcon className="size-4" /> GitHub <ArrowUpRight className="size-3.5" /></a>
            </Button>
            <Button asChild variant="ghost" className="rounded-full">
              <a href={person.links.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInLogoIcon className="size-4" /> LinkedIn <ArrowUpRight className="size-3.5" /></a>
            </Button>
          </div>
        </div>
      </BlurFade>
      <footer className="mt-10 flex flex-col items-center justify-between gap-2 text-[13.5px] text-muted-foreground sm:flex-row">
        <span>© 2026 {person.name}</span>
        <span>Chennai, India</span>
      </footer>
    </section>
  );
}
