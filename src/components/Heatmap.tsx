"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./Motion";

type RGB = [number, number, number];
const STOPS_DARK: RGB[] = [[18, 18, 18], [36, 12, 9], [80, 18, 12], [142, 27, 18], [210, 54, 31], [242, 163, 58], [251, 227, 176]];
const STOPS_LIGHT: RGB[] = [[255, 255, 255], [252, 236, 226], [247, 196, 170], [238, 128, 88], [214, 60, 32], [170, 34, 15], [104, 18, 8]];
const BINS = 40;

function ramp(stops: RGB[]) {
  const out: string[] = [];
  for (let i = 0; i < BINS; i++) {
    const t = (i / (BINS - 1)) * (stops.length - 1);
    const a = Math.floor(t), b = Math.min(stops.length - 1, a + 1), f = t - a;
    const c = stops[a].map((v, k) => Math.round(v + (stops[b][k] - v) * f));
    out.push(`rgb(${c[0]},${c[1]},${c[2]})`);
  }
  return out;
}

/**
 * The hero field: a grid of "activations". The word resolves out of noise on load and
 * the pointer adds a bump of energy. Kept cheap: ≤30 fps, 15 fps when idle, no per-frame
 * allocation, paused offscreen or in a hidden tab.
 */
export function Heatmap({ word = "tejo", className }: { word?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const host = canvas.parentElement!;
    const ctx = canvas.getContext("2d", { alpha: false })!;
    const reduced = prefersReducedMotion();

    let W = 0, H = 0, cols = 0, rows = 0, cell = 15, gap = 1.5, dpr = 1, n = 0;
    let mask = new Float32Array(0), phase = new Float32Array(0), energy = new Float32Array(0);
    let bin = new Uint8Array(0), order = new Int32Array(0);
    const counts = new Int32Array(BINS), starts = new Int32Array(BINS);
    let colors = ramp(STOPS_DARK), bg = "#121212";
    let raf = 0, running = false, onScreen = true, last = 0, lastActive = 0;
    let start = performance.now();
    const ptr = { x: -1e4, y: -1e4, tx: -1e4, ty: -1e4, active: false };

    const readTheme = () => {
      const dark = document.documentElement.classList.contains("dark");
      colors = ramp(dark ? STOPS_DARK : STOPS_LIGHT);
      bg = colors[0];
    };

    const build = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      if (!W || !H) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      const mobile = W < 640;
      cell = mobile ? 10 : 15;
      gap = mobile ? 1 : 1.5;
      cols = Math.ceil(W / cell);
      rows = Math.ceil(H / cell);
      n = cols * rows;

      const off = document.createElement("canvas");
      off.width = cols; off.height = rows;
      const o = off.getContext("2d", { willReadFrequently: true })!;
      o.fillStyle = "#000"; o.fillRect(0, 0, cols, rows);
      let size = Math.floor(rows * 0.78);
      // next/font exposes the real (hashed) family name through the CSS variable.
      const family = getComputedStyle(document.documentElement).getPropertyValue("--font-host").trim() || "system-ui";
      const font = (s: number) => `700 ${s}px ${family}, system-ui, sans-serif`;
      o.font = font(size);
      const maxW = cols * (mobile ? 0.84 : 0.62);
      const mw = o.measureText(word).width;
      if (mw > maxW) { size = Math.floor(size * (maxW / mw)); o.font = font(size); }
      o.fillStyle = "#fff";
      o.textAlign = "center";
      o.textBaseline = "middle";
      o.fillText(word, cols / 2, rows * 0.5);
      const data = o.getImageData(0, 0, cols, rows).data;

      mask = new Float32Array(n); phase = new Float32Array(n); energy = new Float32Array(n);
      bin = new Uint8Array(n); order = new Int32Array(n);
      for (let i = 0; i < n; i++) { mask[i] = data[i * 4] / 255; phase[i] = Math.random() * 6.283; }
    };

    const draw = (now: number) => {
      // Reduced motion: freeze the ambient drift, but still answer the cursor.
      const t = reduced ? 10 : (now - start) / 1000;
      const rp = reduced ? 1 : Math.min(1, Math.max(0, (t - 0.15) / 1.8));
      const reveal = 1 - Math.pow(1 - rp, 3);

      ptr.x += (ptr.tx - ptr.x) * 0.25;
      ptr.y += (ptr.ty - ptr.y) * 0.25;
      const pcx = ptr.x / cell, pcy = ptr.y / cell;
      const rad = W < 640 ? 6 : 9, r2 = rad * rad;

      counts.fill(0);
      for (let j = 0; j < rows; j++) {
        const sj = Math.sin(j * 0.17 - t * 0.6);
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i;
          const m = mask[k];
          const n1 = Math.sin(i * 0.21 + t * 0.9 + phase[k] * 0.35) * sj;
          const n2 = Math.sin((i + j) * 0.07 + t * 0.35);
          let noise = 0.5 + 0.5 * (n1 * 0.6 + n2 * 0.4);
          noise = noise * noise * noise * 0.4;

          if (ptr.active) {
            const dx = i - pcx, dy = j - pcy, d2 = dx * dx + dy * dy;
            if (d2 < r2) energy[k] = Math.min(1, energy[k] + (1 - d2 / r2) * 0.3);
          }
          energy[k] *= 0.9;

          let v = noise * (1 - 0.55 * m * reveal) + m * reveal * 0.88 + energy[k] * (0.55 + 0.4 * m);
          if (rp < 1 && m > 0.3) v *= 0.35 + 0.65 * (Math.sin(phase[k] * 7 + t * 9) * 0.5 + 0.5) * (1 - reveal) + reveal;
          const b = v < 0.05 ? 0 : Math.min(BINS - 1, (v * BINS) | 0);
          bin[k] = b;
          counts[b]++;
        }
      }
      // counting sort by colour so each colour is one fill call
      let acc = 0;
      for (let b = 0; b < BINS; b++) { starts[b] = acc; acc += counts[b]; }
      for (let k = 0; k < n; k++) order[starts[bin[k]]++] = k;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
      const s = cell - gap;
      let p = counts[0];
      for (let b = 1; b < BINS; b++) {
        const c = counts[b];
        if (!c) continue;
        ctx.fillStyle = colors[b];
        ctx.beginPath();
        for (let q = p; q < p + c; q++) {
          const k = order[q];
          ctx.rect((k % cols) * cell, ((k / cols) | 0) * cell, s, s);
        }
        ctx.fill();
        p += c;
      }
    };

    const loop = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      const idle = now - lastActive > 2500 && now - start > 2500;
      const interval = idle ? 1000 / 15 : 1000 / 30;
      if (now - last < interval) return;
      last = now;
      draw(now);
      // Reduced motion: only animate while the cursor's trail is fading, then stop.
      if (reduced && now - lastActive > 1500) stop();
    };
    const play = () => {
      if (running || !onScreen || document.hidden) return;
      if (reduced && performance.now() - lastActive > 1500) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ptr.tx = e.clientX - r.left; ptr.ty = e.clientY - r.top;
      if (!ptr.active) { ptr.x = ptr.tx; ptr.y = ptr.ty; }
      ptr.active = true;
      lastActive = performance.now();
      play();
    };
    const onLeave = () => { ptr.active = false; };

    let resizeT = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeT);
      resizeT = window.setTimeout(() => { build(); draw(performance.now()); }, 100);
    });
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) play(); else stop(); });
    const onVis = () => (document.hidden ? stop() : play());
    const themeObs = new MutationObserver(() => { readTheme(); draw(performance.now()); });

    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      readTheme();
      build();
      start = performance.now();
      lastActive = start;
      draw(reduced ? start + 1e4 : start);
      play();
    });
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    io.observe(canvas);
    ro.observe(canvas);

    return () => {
      stop();
      io.disconnect(); ro.disconnect(); themeObs.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [word]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
