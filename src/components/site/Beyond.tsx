import { BlurFade } from "@/components/ui/blur-fade";
import { activities, languages } from "@/content/data";

/** Activities and languages: listed, never featured. */
export function Beyond() {
  return (
    <section aria-label="Activities and languages" className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-2">
      <BlurFade inView>
        <h3 className="text-[18px] font-semibold tracking-[-0.01em]">Activities</h3>
        <ul className="mt-4 divide-y border-y">
          {activities.map((c) => (
            <li key={c.name} className="flex items-baseline justify-between gap-4 py-3 text-[15px]">
              <span>{c.name}</span>
              <span className="shrink-0 text-right text-muted-foreground">{c.role}</span>
            </li>
          ))}
        </ul>
      </BlurFade>
      <BlurFade inView delay={0.05}>
        <h3 className="text-[18px] font-semibold tracking-[-0.01em]">Languages</h3>
        <ul className="mt-4 divide-y border-y">
          {languages.map((l) => (
            <li key={l.name} className="flex items-baseline justify-between gap-4 py-3 text-[15px]">
              <span>{l.name}</span>
              <span className="shrink-0 capitalize text-muted-foreground">{l.level}</span>
            </li>
          ))}
        </ul>
      </BlurFade>
    </section>
  );
}
