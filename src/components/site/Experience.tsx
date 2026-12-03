"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Credentials } from "./Credentials";
import { BlurFade } from "@/components/ui/blur-fade";
import { path } from "@/content/data";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 55%"] });
  const grow = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const steps = [...path].reverse();

  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-6xl scroll-mt-8 px-5 py-24 sm:px-8 md:py-32">
      <SectionHeading id="experience-title" title="Experience" description="Newest first." />

      <ol ref={list} className="relative ml-2 border-l border-border pl-8 sm:ml-[200px]">
        <motion.span aria-hidden style={{ scaleY: grow }} className="absolute -left-px top-0 h-full w-px origin-top bg-brand" />
        {steps.map((s, i) => (
          <li key={s.title} className="relative pb-14 last:pb-0">
            <span aria-hidden className={`absolute -left-[38px] top-1.5 size-3 rounded-full border-2 border-background ${s.current ? "bg-brand ring-4 ring-brand/20" : "bg-muted-foreground/50"}`} />
            <BlurFade inView delay={i * 0.05}>
              <p className="text-[14px] text-muted-foreground sm:absolute sm:-left-[232px] sm:top-0.5 sm:w-[180px] sm:text-right">{s.when}</p>
              <h3 className="mt-1 text-[22px] font-semibold tracking-[-0.02em] sm:mt-0">{s.title}</h3>
              <p className="text-[16px] text-foreground/75">{s.org}</p>
              {s.note ? <p className="mt-2 text-[15px] text-muted-foreground">{s.note}</p> : null}
            </BlurFade>
          </li>
        ))}
      </ol>

      <Credentials />
    </section>
  );
}
