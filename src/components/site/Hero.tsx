import { ArrowDown, Download } from "lucide-react";
import { GitHubLogoIcon, InstagramLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import { Heatmap } from "@/components/Heatmap";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/ui/blur-fade";
import { person } from "@/content/data";

export function Hero() {
  return (
    <section id="home" aria-label="Introduction" className="relative flex min-h-svh flex-col">
      {/* the field: its own band, so the copy never sits on top of the word */}
      <div className="relative h-[46svh] min-h-[300px] w-full sm:h-[54svh] [mask-image:linear-gradient(to_bottom,black_70%,transparent)]">
        <Heatmap className="absolute inset-0 h-full w-full" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 pb-28 pt-2 sm:px-8">
        <h1 className="sr-only">{person.name}, AI/ML engineer</h1>
        <BlurFade delay={0.9}>
          <p className="text-[16px] text-muted-foreground">Hey, I&rsquo;m Tejo Sridhar, an AI/ML engineer.</p>
        </BlurFade>
        <BlurFade delay={1.0}>
          <p className="mt-3 max-w-4xl font-[family-name:var(--font-heading)] text-[clamp(2.1rem,5vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            I don&rsquo;t think AI&rsquo;s biggest problem is intelligence. <span className="text-brand">I think it&rsquo;s trust.</span>
          </p>
        </BlurFade>
        <BlurFade delay={1.1}>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted-foreground">
            So I build systems that check their own work, and research how far we can trust what models say.
          </p>
        </BlurFade>
        <BlurFade delay={1.2}>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-11 rounded-full px-6 text-[15px]">
              <a href="#work">
                See my work <ArrowDown className="size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-11 rounded-full px-6 text-[15px]">
              <a href={person.resume} download>
                Résumé <Download className="size-4" />
              </a>
            </Button>
            <span aria-hidden className="mx-1 hidden h-11 w-px bg-border sm:block" />
            <ul className="flex items-center gap-2" aria-label="Elsewhere">
              {[
                { href: person.links.github, label: "GitHub", Icon: GitHubLogoIcon },
                { href: person.links.linkedin, label: "LinkedIn", Icon: LinkedInLogoIcon },
                { href: person.links.instagram, label: "Instagram", Icon: InstagramLogoIcon },
              ].map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-11 place-items-center rounded-full border text-foreground/80 transition-colors hover:border-brand/50 hover:bg-brand-soft hover:text-brand"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
