import { ArrowUpRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/ui/blur-fade";
import { papers, type Paper } from "@/content/data";
import { SectionHeading } from "./SectionHeading";

const tone: Record<Paper["status"], string> = {
  "in progress": "bg-amber-500/12 text-amber-700 dark:text-amber-300",
  completed: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
};

export function Research() {
  return (
    <section id="research" aria-labelledby="research-title" className="mx-auto max-w-6xl scroll-mt-8 px-5 py-24 sm:px-8 md:py-32">
      <SectionHeading
        id="research-title"
        title="Research"
        description="Studies on how far we can trust what models say, explain and remember."
      />
      <BlurFade inView>
        <Tabs defaultValue={papers[0].id} className="gap-6">
          <TabsList className="flex !h-auto w-full flex-col gap-1 rounded-2xl p-1.5 sm:w-auto sm:flex-row">
            {papers.map((p) => (
              <TabsTrigger key={p.id} value={p.id} className="!h-auto w-full rounded-xl px-4 py-2 text-[14px] sm:w-auto">
                {p.short}
              </TabsTrigger>
            ))}
          </TabsList>
          {papers.map((p) => (
            <TabsContent key={p.id} value={p.id}>
              <article className="rounded-3xl border bg-card p-6 sm:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge className={`rounded-full border-0 capitalize ${tone[p.status]}`}>{p.status}</Badge>
                  <span className="text-[13.5px] text-muted-foreground">{p.venue}</span>
                </div>
                <h3 className="mt-4 max-w-3xl text-[clamp(1.4rem,2.6vw,2rem)] font-semibold leading-[1.15] tracking-[-0.025em]">{p.title}</h3>

                <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-12">
                  <div>
                    <h4 className="text-[13px] font-medium text-muted-foreground">The question</h4>
                    <p className="mt-2 text-[18px] leading-relaxed">{p.question}</p>
                    <h4 className="mt-7 text-[13px] font-medium text-muted-foreground">Setup</h4>
                    <ul className="mt-2 space-y-2">
                      {p.setup.map((s) => (
                        <li key={s} className="flex gap-3 text-[15px] leading-relaxed text-foreground/80">
                          <span aria-hidden className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-brand" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-muted/60 p-6">
                    <h4 className="text-[13px] font-medium text-muted-foreground">{p.status === "in progress" ? "So far" : "Findings"}</h4>
                    <ul className="mt-3 space-y-3">
                      {p.result.map((r, i) => (
                        <li key={r} className={i === 0 ? "text-[19px] font-semibold leading-snug tracking-[-0.01em]" : "text-[15px] leading-relaxed text-foreground/80"}>
                          {r}
                        </li>
                      ))}
                    </ul>
                    {p.href ? (
                      <Button asChild variant="outline" className="mt-5 rounded-full">
                        <a href={p.href} target="_blank" rel="noopener noreferrer">
                          Code, report and artifacts <ArrowUpRight className="size-4" />
                        </a>
                      </Button>
                    ) : null}
                  </div>
                </div>
              </article>
            </TabsContent>
          ))}
        </Tabs>
      </BlurFade>
    </section>
  );
}
