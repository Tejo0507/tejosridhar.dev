"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "motion/react";
import { ArrowUpRight, BookPlus, GitCommitHorizontal, GitMerge, GitPullRequest, Tag } from "lucide-react";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { NumberTicker } from "@/components/ui/number-ticker";
import { BlurFade } from "@/components/ui/blur-fade";
import type { Activity, ActivityKind, Contributions, Day } from "@/lib/github";
import { cn } from "@/lib/utils";

type Data = { contributions: Contributions | null; activity: Activity[] | null; fetchedAt: string };

const USER = "Tejo0507";
const BASE = ["#1b1b1d", "#4a1a10", "#8a2a14", "#d2361f", "#f2a33a"];
const HOT = ["#3a1a12", "#b8301a", "#e8552c", "#f6b25a", "#fde7bd"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function ago(iso: string, now: number) {
  const s = Math.max(0, (now - new Date(iso).getTime()) / 1000);
  if (s < 60) return "just now";
  const m = s / 60, h = m / 60, d = h / 24;
  if (m < 60) return `${Math.floor(m)} min ago`;
  if (h < 24) return `${Math.floor(h)} h ago`;
  if (d < 30) return `${Math.floor(d)} d ago`;
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

const fmtDay = (date: string) => {
  const d = new Date(date + "T00:00:00");
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};

/** Split the year into week columns, Sunday on top, padding the first week. */
function toWeeks(days: Day[]) {
  if (!days.length) return [];
  const first = new Date(days[0].date + "T00:00:00").getDay();
  const cells: (Day | null)[] = [...Array(first).fill(null), ...days];
  const weeks: (Day | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

function Graph({ c }: { c: Contributions }) {
  const weeks = useMemo(() => toWeeks(c.days), [c.days]);
  const wrap = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { once: true, margin: "-80px" });
  const [tip, setTip] = useState<{ d: Day; x: number; y: number; align: "left" | "center" | "right" } | null>(null);

  // On narrow screens the graph scrolls; start at the most recent weeks.
  useEffect(() => {
    const s = scroller.current;
    if (s) s.scrollLeft = s.scrollWidth;
  }, []);

  const months = useMemo(() => {
    const out: { col: number; label: string }[] = [];
    let prev = -1;
    weeks.forEach((w, i) => {
      const d = w.find(Boolean);
      if (!d) return;
      const m = new Date(d.date + "T00:00:00").getMonth();
      if (m !== prev && i < weeks.length - 1) out.push({ col: i, label: MONTHS[m] });
      prev = m;
    });
    return out.filter((m, i, a) => i === 0 || m.col - a[i - 1].col > 2);
  }, [weeks]);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const grid = (palette: string[], hot = false) => (
    <div className="grid grid-flow-col gap-[3px]" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(10px, 1fr))`, gridTemplateRows: "repeat(7, auto)" }}>
      {weeks.map((w, i) =>
        Array.from({ length: 7 }, (_, j) => {
          const d = w[j];
          return (
            <span
              key={`${i}-${j}`}
              data-on={inView || undefined}
              onPointerEnter={!hot && d ? (e) => {
                const host = wrap.current!.getBoundingClientRect();
                const r = e.currentTarget.getBoundingClientRect();
                const x = r.left - host.left + r.width / 2;
                // Near either edge, anchor the tooltip to that side so it never gets cut off.
                const align = x < 130 ? "left" : x > host.width - 130 ? "right" : "center";
                setTip({ d, x, y: r.top - host.top, align });
              } : undefined}
              className={cn("gh-cell aspect-square rounded-[3px]", !d && "invisible")}
              style={{ backgroundColor: d ? palette[d.level] : "transparent", animationDelay: `${i * 14 + j * 22}ms` }}
            />
          );
        })
      )}
    </div>
  );

  return (
    <div ref={scroller} className="-mx-2 overflow-x-auto px-2 pb-2 [scrollbar-width:thin]">
      <div ref={wrap} className="relative min-w-[680px]" onPointerLeave={() => setTip(null)}>
        <div className="relative mb-2 h-4 text-[12px] text-neutral-500">
          {months.map((m) => (
            <span key={m.col} className="absolute" style={{ left: `${(m.col / weeks.length) * 100}%` }}>{m.label}</span>
          ))}
        </div>
        <div className="group/g relative" onPointerMove={onMove} style={{ "--mx": "-999px", "--my": "-999px" } as React.CSSProperties}>
          {grid(BASE)}
          {/* the same grid, hotter, visible only around the cursor */}
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 [mask-image:radial-gradient(110px_circle_at_var(--mx)_var(--my),black,transparent)] group-hover/g:opacity-100">
            {grid(HOT, true)}
          </div>
        </div>
        {tip ? (
          <div
            className={cn(
              "pointer-events-none absolute z-10 -translate-y-full whitespace-nowrap rounded-lg border border-white/10 bg-neutral-900 px-2.5 py-1.5 text-[12.5px] text-neutral-100 shadow-lg",
              tip.align === "center" && "-translate-x-1/2",
              tip.align === "left" && "-translate-x-3",
              tip.align === "right" && "-translate-x-[calc(100%-0.75rem)]"
            )}
            style={{ left: tip.x, top: tip.y - 6 }}
          >
            <b className="font-semibold">{tip.d.count === 0 ? "No" : tip.d.count} contribution{tip.d.count === 1 ? "" : "s"}</b>
            <span className="text-neutral-400"> · {fmtDay(tip.d.date)}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}

const KIND: Record<ActivityKind, { Icon: typeof GitMerge; verb: string; tone: string }> = {
  commit: { Icon: GitCommitHorizontal, verb: "Committed", tone: "text-foreground/70" },
  "pr-merged": { Icon: GitMerge, verb: "Merged PR", tone: "text-[#8b5cf6] dark:text-[#a78bfa]" },
  "pr-opened": { Icon: GitPullRequest, verb: "Opened PR", tone: "text-[#16a34a] dark:text-[#4ade80]" },
  release: { Icon: Tag, verb: "Released", tone: "text-brand" },
  repo: { Icon: BookPlus, verb: "New repo", tone: "text-brand" },
};

function Feed({ items, now }: { items: Activity[]; now: number }) {
  return (
    <ol className="relative min-w-0">
      <span aria-hidden className="absolute bottom-4 left-[19px] top-4 w-px bg-border" />
      {items.map((a) => {
        const k = KIND[a.kind];
        return (
          <li key={a.id}>
            <a href={a.url} target="_blank" rel="noopener noreferrer" className="group relative flex gap-4 rounded-2xl py-3 pr-2 transition-colors hover:bg-muted/60">
              <span className={cn("relative z-10 grid size-10 shrink-0 place-items-center rounded-full border bg-background", k.tone)}>
                <k.Icon className="size-[18px]" />
              </span>
              <span className="min-w-0 flex-1 pt-0.5">
                <span className="flex items-baseline gap-x-2 text-[13px] text-muted-foreground">
                  <span className={cn("shrink-0 font-medium", k.tone)}>{k.verb}</span>
                  <span className="min-w-0 truncate">
                    {a.private ? "in a private repo" : `in ${a.repo.split("/")[1]}`}
                    {a.ref ? <span className="hidden tabular-nums sm:inline"> · {a.ref}</span> : null}
                  </span>
                  <span className="ml-auto shrink-0 whitespace-nowrap tabular-nums">{ago(a.at, now)}</span>
                </span>
                <span className="mt-0.5 line-clamp-2 text-[15.5px] leading-snug text-foreground group-hover:text-brand">
                  {a.title}
                  {a.extra ? <span className="text-muted-foreground"> +{a.extra} more</span> : null}
                </span>
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}

export function GitHubLive({ initial }: { initial: Data }) {
  const [data, setData] = useState(initial);
  const [now, setNow] = useState(() => new Date(initial.fetchedAt).getTime());
  const host = useRef<HTMLElement>(null);
  const visible = useInView(host);

  // Keep the data fresh while the section is on screen.
  useEffect(() => {
    setNow(Date.now());
    if (!visible) return;
    const tick = setInterval(() => setNow(Date.now()), 30_000);
    const pull = async () => {
      if (document.hidden) return; // no polling from background tabs
      try {
        const r = await fetch("/api/github", { cache: "no-store" });
        if (!r.ok) return;
        const next = (await r.json()) as typeof data;
        // A failed upstream fetch comes back as null: keep what is already on screen.
        setData((prev) => ({
          ...prev,
          contributions: next.contributions ?? prev.contributions,
          activity: next.activity ?? prev.activity,
          fetchedAt: next.fetchedAt ?? prev.fetchedAt,
        }));
      } catch {}
    };
    // Pull once on arrival (this also wakes the server cache), once more when that refresh has landed, then every minute.
    pull();
    const again = setTimeout(pull, 8_000);
    const poll = setInterval(pull, 60_000);
    return () => { clearInterval(tick); clearTimeout(again); clearInterval(poll); };
  }, [visible]);

  const c = data.contributions;
  const items = data.activity ?? [];

  return (
    <section ref={host} id="github" aria-labelledby="github-title" className="mx-auto max-w-6xl scroll-mt-8 px-5 py-20 sm:px-8 md:py-28">
      <BlurFade inView>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="github-title" className="text-[clamp(2rem,4.4vw,3.2rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
              What I&rsquo;m shipping
            </h2>
          </div>
          <a
            href={`https://github.com/${USER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[14px] font-medium transition-colors hover:border-foreground/30"
          >
            <GitHubLogoIcon className="size-4" /> @{USER} <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </BlurFade>

      {c ? (
        <BlurFade inView delay={0.05}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b0c] p-5 text-neutral-100 sm:p-8">
            <Graph c={c} />
            <div className="mt-3 flex items-center justify-end gap-1.5 text-[12px] text-neutral-500">
              Less
              {BASE.map((col) => <span key={col} className="size-[11px] rounded-[3px]" style={{ backgroundColor: col }} />)}
              More
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-6 border-t border-white/10 pt-6 sm:grid-cols-4">
              {[
                { v: c.total, l: "contributions in the last year" },
                { v: c.activeDays, l: "days with at least one" },
                { v: c.longestStreak, l: "day longest streak" },
                { v: c.best.count, l: `on my busiest day, ${fmtDay(c.best.date)}` },
              ].map((s) => (
                <div key={s.l}>
                  <dd className="font-[family-name:var(--font-heading)] text-[30px] font-semibold leading-none tracking-[-0.03em] text-white">
                    <NumberTicker value={s.v} className="text-white" />
                  </dd>
                  <dt className="mt-2 text-[13px] leading-snug text-neutral-400">{s.l}</dt>
                </div>
              ))}
            </dl>
          </div>
        </BlurFade>
      ) : null}

      {items.length ? (
        <BlurFade inView delay={0.1}>
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[0.8fr_2fr] [&>*]:min-w-0">
            <div>
              <h3 className="text-[22px] font-semibold tracking-[-0.02em]">Latest activity</h3>
              <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-muted-foreground">
                Commits, pull requests and releases from my repositories, with private ones left unnamed. This list refreshes on its own.
              </p>
            </div>
            <Feed items={items} now={now} />
          </div>
        </BlurFade>
      ) : null}
    </section>
  );
}
