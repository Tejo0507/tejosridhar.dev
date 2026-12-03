"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { BlurFade } from "@/components/ui/blur-fade";
import { CertSeals } from "./CertSeals";
import { certs, education } from "@/content/data";
import { cn } from "@/lib/utils";

const START = { y: 2024, m: 7 }; // Aug 2024, month index
const YEARS = 4;

/** Which year of the degree we're in, and how far through it (0–1). */
function degreeProgress(now: Date) {
  const months = (now.getFullYear() - START.y) * 12 + (now.getMonth() - START.m);
  const year = Math.min(YEARS, Math.max(1, Math.floor(months / 12) + 1));
  const within = Math.min(1, Math.max(0, (months - (year - 1) * 12) / 12));
  return { year, within };
}

function Ring({ value, max }: { value: number; max: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true });
  const r = 52, c = 2 * Math.PI * r;
  return (
    <svg ref={ref} viewBox="0 0 120 120" className="size-36 -rotate-90" aria-hidden>
      <circle cx="60" cy="60" r={r} fill="none" className="stroke-border" strokeWidth="9" />
      <motion.circle
        cx="60" cy="60" r={r} fill="none" className="stroke-brand" strokeWidth="9" strokeLinecap="round"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        animate={{ strokeDashoffset: inView ? c * (1 - value / max) : c }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

export function Credentials() {
  const e = education[0];
  const [prog, setProg] = useState<{ year: number; within: number } | null>(null);
  useEffect(() => setProg(degreeProgress(new Date())), []);

  return (
    <>
      <BlurFade inView className="mt-20">
        <h3 className="mb-5 text-[22px] font-semibold tracking-[-0.02em]">Education</h3>
        <div className="relative overflow-hidden rounded-3xl border bg-card">
          <div className="relative grid gap-8 p-6 sm:p-10 md:grid-cols-[1fr_auto] md:items-center md:gap-12">
            <div>
              <p className="text-[14px] text-muted-foreground">{e.when}</p>
              <p className="mt-2 text-[clamp(1.6rem,3vw,2.3rem)] font-semibold leading-tight tracking-[-0.03em]">{e.title}</p>
              <p className="mt-1 text-[17px] text-foreground/75">{e.org}</p>

              <div className="mt-8 max-w-md">
                <div className="flex items-baseline justify-between text-[13.5px]">
                  <span className="font-medium">{prog ? `Year ${prog.year} of ${YEARS}` : `${YEARS}-year programme`}</span>
                  <span className="text-muted-foreground">2024 → 2028</span>
                </div>
                <div className="mt-2.5 grid grid-cols-4 gap-1.5">
                  {Array.from({ length: YEARS }, (_, i) => {
                    const fill = !prog ? 0 : i + 1 < prog.year ? 1 : i + 1 === prog.year ? prog.within : 0;
                    return (
                      <span key={i} className="relative h-2 overflow-hidden rounded-full bg-muted">
                        <motion.span
                          className="absolute inset-y-0 left-0 rounded-full bg-brand"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${fill * 100}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.15 * i, ease: "easeOut" }}
                        />
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="relative grid place-items-center justify-self-start md:justify-self-end">
              <Ring value={9.05} max={10} />
              <div className="absolute text-center">
                <p className="font-[family-name:var(--font-heading)] text-[30px] font-semibold leading-none tracking-[-0.03em]">9.05</p>
                <p className="mt-1 text-[12px] text-muted-foreground">CGPA / 10</p>
              </div>
            </div>
          </div>
        </div>
      </BlurFade>

      <BlurFade inView className="mt-14">
        <h3 className="mb-8 text-[22px] font-semibold tracking-[-0.02em]">Certifications</h3>
        <div className="pt-4"><CertSeals /></div>
      </BlurFade>
    </>
  );
}
