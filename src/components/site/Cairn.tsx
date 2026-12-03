import { Badge } from "@/components/ui/badge";
import { BorderBeam } from "@/components/ui/border-beam";
import { BlurFade } from "@/components/ui/blur-fade";
import { LazyVideo } from "@/components/LazyVideo";
import { cairn } from "@/content/data";

export function Cairn() {
  return (
    <BlurFade inView>
      <article className="grid items-center gap-10 rounded-3xl border bg-card p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <div className="relative overflow-hidden rounded-2xl border bg-black">
          <LazyVideo src={cairn.video} label="CairnLM launch teaser, muted" className="aspect-video w-full object-cover" />
          <BorderBeam size={120} duration={9} colorFrom="#f2a33a" colorTo="#d2361f" />
        </div>
        <div>
          <Badge variant="outline" className="rounded-full">Coming soon</Badge>
          <h3 className="mt-4 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold leading-[1.05] tracking-[-0.035em]">CairnLM + tombstone-kv</h3>
          <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">{cairn.line}</p>
          <ol className="mt-6 space-y-3">
            {cairn.how.map((h, i) => (
              <li key={h} className="flex gap-3 text-[14.5px] leading-relaxed text-foreground/80">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-soft text-[12px] font-semibold text-brand">{i + 1}</span>
                {h}
              </li>
            ))}
          </ol>
        </div>
        <dl className="grid gap-3 sm:grid-cols-3 lg:col-span-2">
          {cairn.results.map((r) => (
            <div key={r.k} className="flex flex-col rounded-2xl border bg-background p-5">
              <dt className="order-2 mt-1.5 text-[13px] leading-snug text-muted-foreground">{r.v}</dt>
              <dd className="order-1 font-[family-name:var(--font-heading)] text-[28px] font-semibold tracking-[-0.03em]">{r.k}</dd>
            </div>
          ))}
        </dl>
      </article>
    </BlurFade>
  );
}
