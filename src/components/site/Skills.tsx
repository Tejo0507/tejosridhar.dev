"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IconCloud } from "@/components/ui/icon-cloud";
import { BlurFade } from "@/components/ui/blur-fade";
import { stack } from "@/content/data";
import { ICON_PATHS } from "@/content/icons";
import { cn } from "@/lib/utils";

/** Draw a bundled logo as an SVG data URL in one colour. */
const icon = (slug: string, color: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#${color}"><path d="${ICON_PATHS[slug]}"/></svg>`)}`;

/** Simple Icons slugs for the tools that have a logo. Everything else shows only as text. */
const LOGO: Record<string, string> = {
  Python: "python", SQL: "postgresql", Java: "openjdk", TypeScript: "typescript",
  LangChain: "langchain", LangGraph: "langgraph", Ollama: "ollama", "Hugging Face": "huggingface",
  PyTorch: "pytorch", "scikit-learn": "scikitlearn", YOLOv8: "ultralytics",
  PostgreSQL: "postgresql", SQLite: "sqlite", MySQL: "mysql",
  FastAPI: "fastapi", Docker: "docker", "GitHub Actions": "githubactions", Pytest: "pytest", Vercel: "vercel",
};
// Logos for the cloud that aren't a skill line of their own, but are tools used across the projects.
const EXTRA = ["git", "github", "nextdotjs", "numpy", "pandas"];

function useDark() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const read = () => setDark(document.documentElement.classList.contains("dark"));
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  return dark;
}

export function Skills() {
  const [active, setActive] = useState(1); // LLMs & agents first
  const dark = useDark();

  const images = useMemo(() => {
    const on = dark ? "f2a33a" : "d2361f";
    const off = dark ? "a3a3a3" : "737373";
    const seen = new Set<string>();
    const out: string[] = [];
    stack.forEach((g, gi) =>
      g.items.forEach((name) => {
        const slug = LOGO[name];
        if (!slug || seen.has(slug) || !ICON_PATHS[slug]) return;
        seen.add(slug);
        out.push(icon(slug, gi === active ? on : off));
      })
    );
    EXTRA.forEach((slug) => ICON_PATHS[slug] && out.push(icon(slug, off)));
    return out;
  }, [active, dark]);

  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl scroll-mt-8 px-5 py-20 sm:px-8 md:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <BlurFade inView>
            <p className="text-[14px] font-medium text-brand">Skills</p>
            <h2 id="skills-title" className="mt-2 text-[clamp(2rem,4.4vw,3.2rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
              What I build with
            </h2>
            <p className="mt-4 max-w-md text-[16.5px] leading-relaxed text-muted-foreground">
              Pick a group to light it up in the sphere. You can also drag the sphere around.
            </p>
          </BlurFade>

          <BlurFade inView delay={0.05}>
            <ul className="mt-8 border-t">
              {stack.map((g, i) => {
                const on = i === active;
                return (
                  <li key={g.group} className="border-b">
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                      aria-expanded={on}
                      className="group flex w-full items-baseline justify-between gap-4 py-4 text-left"
                    >
                      <span
                        className={cn(
                          "font-[family-name:var(--font-heading)] text-[clamp(1.35rem,2.4vw,1.75rem)] font-semibold tracking-[-0.03em] transition-colors",
                          on ? "text-brand" : "text-foreground/45 group-hover:text-foreground/80"
                        )}
                      >
                        {g.group}
                      </span>
                      <span className={cn("text-[13.5px] tabular-nums transition-colors", on ? "text-brand" : "text-muted-foreground")}>
                        {String(g.items.length).padStart(2, "0")}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.ul
                          key="items"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="flex flex-wrap gap-2 overflow-hidden"
                        >
                          {g.items.map((t, k) => (
                            <motion.li
                              key={t}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.03 * k }}
                              className="mb-4 rounded-full border border-brand/30 bg-brand-soft px-3.5 py-1.5 text-[14px] text-foreground/90"
                            >
                              {t}
                            </motion.li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </BlurFade>
        </div>

        <BlurFade inView delay={0.1} className="mx-auto w-full max-w-[460px]">
          <div className="relative aspect-square w-full cursor-grab active:cursor-grabbing [&_canvas]:!size-full">
            <IconCloud images={images} showControl={false} />
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
