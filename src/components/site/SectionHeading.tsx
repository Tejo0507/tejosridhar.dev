import { BlurFade } from "@/components/ui/blur-fade";
import { cn } from "@/lib/utils";

export function SectionHeading({ id, title, description, className }: { id: string; title: React.ReactNode; description?: React.ReactNode; className?: string }) {
  return (
    <BlurFade inView className={cn("mb-10 max-w-2xl md:mb-14", className)}>
      <h2 id={id} className="text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
        {title}
      </h2>
      {description ? <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">{description}</p> : null}
    </BlurFade>
  );
}
