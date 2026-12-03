"use client";

import { ArrowUpRight } from "lucide-react";
import { LazyVideo } from "@/components/LazyVideo";
import { useIsDark } from "@/components/ThemeToggle";
import { AnimatedSpan, Terminal, TypingAnimation } from "@/components/ui/terminal";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/ui/blur-fade";
import { morphism } from "@/content/data";

export function Morphism() {
  const dark = useIsDark();
  const film = dark ? "dark" : "light";
  return (
    <BlurFade inView>
      <article className="overflow-hidden rounded-3xl border bg-card">
        <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="rounded-full bg-brand-soft text-brand hover:bg-brand-soft">Featured</Badge>
              <Badge variant="outline" className="rounded-full">Open source · v3.1.0 on PyPI</Badge>
            </div>
            <h3 className="mt-5 text-[clamp(2rem,3.6vw,2.9rem)] font-semibold leading-none tracking-[-0.04em]">{morphism.name}</h3>
            <p className="mt-3 text-[19px] text-foreground/80">{morphism.tagline}</p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted-foreground">{morphism.pitch}</p>

            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border">
              <Stat label="warm run from cache, vs ~36 ms cold">
                ~<NumberTicker value={13} /> ms
              </Stat>
              <Stat label="drift on corrupted data, vs 0.678 for a raw pipe">
                <NumberTicker value={0.013} decimalPlaces={3} />
              </Stat>
              <Stat label="automated tests">
                <NumberTicker value={100} />+
              </Stat>
              <Stat label="runs fully local, MIT licence">
                <NumberTicker value={0} /> cloud calls
              </Stat>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              {morphism.links.map((l, i) => (
                <Button key={l.href} asChild variant={i === 0 ? "default" : "outline"} className="rounded-full">
                  <a href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label} <ArrowUpRight className="size-4" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          <Terminal className="min-w-0 w-full max-h-none max-w-none self-start overflow-x-auto bg-neutral-950 text-neutral-200 dark:bg-black">
            <TypingAnimation className="text-neutral-100">{`$ morph "cat orders.csv | parse.csv | stats.mean price"`}</TypingAnimation>
            <AnimatedSpan className="text-neutral-400">building DAG · 3 stages · inferring schemas</AnimatedSpan>
            <AnimatedSpan className="text-[#ff8a75]">✗ mismatch at parse.csv → stats.mean</AnimatedSpan>
            <AnimatedSpan className="text-neutral-400">{`  price: String ("₹1,299")  expected: Float`}</AnimatedSpan>
            <AnimatedSpan className="text-[#f2a33a]">⟳ synthesizing a bridge with a local LLM (Ollama)</AnimatedSpan>
            <AnimatedSpan className="text-[#fbe3b0]">{`  def bridge(s): return float(s.replace("₹","").replace(",",""))`}</AnimatedSpan>
            <AnimatedSpan className="text-neutral-400">  AST sandbox check ............. pass</AnimatedSpan>
            <AnimatedSpan className="text-[#9be38a]">⊢ Z3: ∀ s · bridge(s) ∈ Float ... proved</AnimatedSpan>
            <AnimatedSpan className="text-neutral-400">▶ running pipeline · bridge cached for next run</AnimatedSpan>
            <AnimatedSpan className="text-[#9be38a]">✓ done</AnimatedSpan>
          </Terminal>
        </div>

        <figure className="border-t bg-white p-3 sm:p-5 dark:bg-[#0e0e0f]">
          <LazyVideo
            key={film}
            src={`/media/morphism-${film}.mp4`}
            poster={`/media/morphism-${film}-poster.webp`}
            label="Animation: a pipe breaks on a text price, a local LLM proposes a bridge, Z3 proves it returns a number, and the fixed pipe runs and is cached."
            className="aspect-video w-full rounded-xl"
          />
          <figcaption className="px-1 pt-3 text-[13px] text-muted-foreground">How Morphism repairs a broken pipe: detect, propose, prove, run.</figcaption>
        </figure>
      </article>
    </BlurFade>
  );
}

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col bg-card p-4">
      <dt className="order-2 mt-1.5 text-[12.5px] leading-snug text-muted-foreground">{label}</dt>
      <dd className="order-1 font-[family-name:var(--font-heading)] text-[26px] font-semibold tracking-[-0.03em] tabular-nums">{children}</dd>
    </div>
  );
}
