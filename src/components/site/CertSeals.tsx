"use client";

import { useId, useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useSpring, useTransform } from "motion/react";
import { certs } from "@/content/data";
import { cn } from "@/lib/utils";

type Cert = (typeof certs)[number];

/**
 * A certificate as a stamped seal: the issuer and date run around the rim and slowly turn.
 * Hovering spins it up and tilts it towards the cursor.
 */
function Seal({ cert }: { cert: Cert }) {
  const id = useId().replace(/:/g, "");
  const ring = useRef<SVGGElement>(null);
  const angle = useRef(0);
  const speed = useRef(6); // degrees per second
  const target = useRef(6);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [14, -14]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 180, damping: 18 });

  useAnimationFrame((_, delta) => {
    speed.current += (target.current - speed.current) * Math.min(1, delta / 250);
    angle.current = (angle.current + (speed.current * delta) / 1000) % 360;
    ring.current?.setAttribute("transform", `rotate(${angle.current} 100 100)`);
  });

  const rim = `${cert.by} · ${cert.when} · `.repeat(2);
  const initials = cert.by.split(" ").map((w) => w[0]).join("").slice(0, 2);

  return (
    <motion.div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerEnter={() => (target.current = 60)}
      onPointerLeave={() => {
        target.current = 6;
        mx.set(0);
        my.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 700 }}
      className="mx-auto size-44 sm:size-48"
    >
      <svg viewBox="0 0 200 200" className="size-full overflow-visible" aria-hidden>
        <defs>
          <path id={`rim-${id}`} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        {/* scalloped stamp edge */}
        <circle cx="100" cy="100" r="97" fill="none" className="stroke-foreground/15" strokeWidth="1" strokeDasharray="2 4" />
        <circle cx="100" cy="100" r="92" fill="none" className={cert.primary ? "stroke-brand" : "stroke-foreground/70"} strokeWidth="1.5" />
        <circle cx="100" cy="100" r="64" fill="none" className={cert.primary ? "stroke-brand" : "stroke-foreground/70"} strokeWidth="1.5" />
        <g ref={ring}>
          <text className={cn("text-[13.5px] font-medium", cert.primary ? "fill-brand" : "fill-foreground/80")} >
            <textPath href={`#rim-${id}`} textLength={486} lengthAdjust="spacing">{rim}</textPath>
          </text>
        </g>
        <circle cx="100" cy="100" r="56" className={cert.primary ? "fill-brand" : "fill-foreground"} />
        <text
          x="100"
          y="100"
          textAnchor="middle"
          dominantBaseline="central"
          className="fill-background font-[family-name:var(--font-heading)] text-[34px] font-semibold"
          letterSpacing="-1"
        >
          {initials}
        </text>
      </svg>
    </motion.div>
  );
}

export function CertSeals() {
  return (
    <ul className="grid gap-12 sm:grid-cols-3 sm:gap-6">
      {certs.map((c) => (
        <li key={c.name} className="flex flex-col items-center text-center">
          <Seal cert={c} />
          <p className="mt-6 max-w-[16rem] text-[18px] font-semibold leading-snug tracking-[-0.015em]">{c.name}</p>
          <p className="mt-1 text-[14.5px] text-muted-foreground">
            {c.by} · {c.when}
          </p>
          {c.primary ? <span className="mt-3 rounded-full bg-brand-soft px-3 py-1 text-[12.5px] font-medium text-brand">Latest</span> : null}
        </li>
      ))}
    </ul>
  );
}
