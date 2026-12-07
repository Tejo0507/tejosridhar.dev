import { Marquee } from "@/components/ui/marquee";
import { NumberTicker } from "@/components/ui/number-ticker";
import { BlurFade } from "@/components/ui/blur-fade";
import { stack, stats } from "@/content/data";
import { PortraitHeat } from "./PortraitHeat";

const tools = stack.flatMap((g) => g.items);
const half = Math.ceil(tools.length / 2);

function Chip({ name }: { name: string }) {
  return <span className="rounded-full border bg-card px-4 py-2 text-[14.5px] text-foreground/85">{name}</span>;
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-8 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <BlurFade inView className="mx-auto w-full max-w-[420px] lg:max-w-none">
          <PortraitHeat src="/about/tejo.webp" alt="Portrait of Tejo Sridhar" />
          <p className="mt-3 text-center text-[13px] text-muted-foreground">Move your cursor over the photo.</p>
        </BlurFade>

        <div>
          <BlurFade inView>
            <p className="text-[14px] font-medium text-brand">About</p>
            <h2 id="about-title" className="mt-2 text-[clamp(2rem,4.4vw,3.2rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
              AI/ML engineer and researcher, based in&nbsp;Chennai.
            </h2>
          </BlurFade>
          <BlurFade inView delay={0.05} className="mt-6 space-y-4 text-[17px] leading-relaxed text-muted-foreground">
            <p>
              I&rsquo;m Tejo Sridhar M V S, a computer science (AI &amp; ML) student at SRMIST, Chennai. Most of my work is in agentic AI, multi-agent systems and retrieval.
            </p>
            <p>
              I like understanding what happens underneath the abstractions, and I usually learn it by building something. I want to build AI systems that are useful, understandable, and a little harder to fool.
            </p>
          </BlurFade>

          <BlurFade inView delay={0.1}>
            <dl className="mt-10 grid grid-cols-2 gap-y-8 border-t pt-8 sm:grid-cols-4">
              {stats.map((s, i) => (
                <div key={s.label} className={i % 2 ? "pl-5 sm:pl-6" : i ? "sm:pl-6" : ""}>
                  <dd className="font-[family-name:var(--font-heading)] text-[34px] font-semibold leading-none tracking-[-0.03em]">
                    <NumberTicker value={s.value} decimalPlaces={s.decimals} />
                  </dd>
                  <dt className="mt-2 text-[13px] leading-snug text-muted-foreground">{s.label}</dt>
                </div>
              ))}
            </dl>
          </BlurFade>
        </div>
      </div>

      <BlurFade inView className="relative mt-16 flex flex-col gap-3 overflow-hidden">
        <Marquee pauseOnHover className="[--duration:45s] [--gap:0.75rem]">
          {tools.slice(0, half).map((t) => <Chip key={t} name={t} />)}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:45s] [--gap:0.75rem]">
          {tools.slice(half).map((t) => <Chip key={t} name={t} />)}
        </Marquee>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-background" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background" />
      </BlurFade>
    </section>
  );
}
