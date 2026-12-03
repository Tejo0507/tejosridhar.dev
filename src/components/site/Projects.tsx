import Image, { type StaticImageData } from "next/image";
import securederm from "../../../public/projects/securederm-hero.webp";
import neuralrag from "../../../public/projects/neuralrag-hero.webp";
import hallucina from "../../../public/projects/hallucina-hero.webp";
import is95 from "../../../public/projects/is95-hero.webp";
import { ArrowUpRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { cn } from "@/lib/utils";
import { projects } from "@/content/data";

// Card size and hero image per project. Each frame takes the image's own shape, so nothing is cropped.
const layout: Record<string, { span: string; image: StaticImageData; alt: string; ratio: string; wide?: boolean }> = {
  securederm: { span: "lg:col-span-2", image: securederm, ratio: "aspect-[2000/776]", alt: "SecureDerm AI landing page: hospitals training together with differential privacy" },
  neuralrag: { span: "lg:col-span-1", image: neuralrag, ratio: "aspect-[1400/1064]", alt: "NeuralRAG landing page: a query routed to learned index clusters" },
  hallucina: { span: "lg:col-span-1", image: hallucina, ratio: "aspect-[1400/1064]", alt: "Hallucina landing page: prompt bar and generated image tiles" },
  is95: { span: "lg:col-span-2", image: is95, ratio: "aspect-[2000/776]", alt: "IS-95 Signal Explorer landing page: an 8 by 8 Walsh code matrix and channel labels" },
};

export function Projects() {
  return (
    <div>
      <BlurFade inView>
        <h3 className="mb-6 text-[22px] font-semibold tracking-[-0.02em]">More projects</h3>
      </BlurFade>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {projects.map((p, i) => {
          const l = layout[p.id];
          if (!l) return null;
          const live = p.links.find((x) => x.label === "Live");
          const link = live ?? p.links[0];
          return (
            <BlurFade key={p.id} inView delay={(i % 3) * 0.05} className={cn("col-span-1", l.span)}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group flex h-full flex-col overflow-hidden rounded-3xl border bg-card transition-colors hover:border-foreground/25",
                  l.wide && "lg:flex-row"
                )}
              >
                <div className={cn("relative w-full shrink-0 overflow-hidden border-b bg-muted", l.ratio, l.wide && "lg:order-2 lg:h-auto lg:min-h-72 lg:w-[56%] lg:border-b-0 lg:border-l")}>
                  <Image
                    src={l.image}
                    alt={l.alt}
                    fill
                    placeholder="blur"
                    sizes={l.wide ? "(min-width: 1024px) 640px, 100vw" : l.span === "lg:col-span-2" ? "(min-width: 1024px) 760px, 100vw" : "(min-width: 1024px) 380px, 100vw"}
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="flex items-center justify-between gap-3 text-[13.5px] text-muted-foreground">
                    <span>{p.kind}</span>
                    <span>{p.year}</span>
                  </p>
                  <h4 className="mt-2 text-[22px] font-semibold tracking-[-0.02em]">{p.name}</h4>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-muted-foreground">{p.line}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-full border px-2.5 py-0.5 text-[12.5px] text-muted-foreground">{t}</li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[14.5px] font-medium">
                    {live ? "Open the live demo" : "View on GitHub"}
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            </BlurFade>
          );
        })}
      </div>
    </div>
  );
}
