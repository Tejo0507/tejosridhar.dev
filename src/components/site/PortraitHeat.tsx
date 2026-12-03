"use client";

import { useEffect, useRef } from "react";

type RGB = [number, number, number];
const DARK: RGB[] = [[14, 14, 14], [40, 13, 9], [92, 20, 12], [160, 32, 18], [214, 60, 32], [242, 163, 58], [251, 227, 176]];
const LIGHT: RGB[] = [[255, 255, 255], [252, 236, 226], [247, 196, 170], [238, 128, 88], [214, 60, 32], [150, 30, 14], [70, 12, 6]];
const BINS = 32;

function ramp(stops: RGB[]) {
  return Array.from({ length: BINS }, (_, i) => {
    const t = (i / (BINS - 1)) * (stops.length - 1);
    const a = Math.floor(t), b = Math.min(stops.length - 1, a + 1), f = t - a;
    const c = stops[a].map((v, k) => Math.round(v + (stops[b][k] - v) * f));
    return `rgb(${c[0]},${c[1]},${c[2]})`;
  });
}

/**
 * The photograph, with the hero heat grid painted over it wherever the cursor moves.
 * The heat cools off behind the cursor, and the loop stops once it has.
 */
export function PortraitHeat({ src, alt }: { src: string; alt: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = wrap.current!, cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const img = new Image();
    img.src = src;

    let W = 0, H = 0, cols = 0, rows = 0, cell = 9, dpr = 1;
    let lum = new Float32Array(0), phase = new Float32Array(0), energy = new Float32Array(0);
    let colors = ramp(LIGHT), dark = false;
    let raf = 0, running = false, visible = false;
    const ptr = { x: -1e4, y: -1e4, tx: -1e4, ty: -1e4, on: false, r: 0 };

    const readTheme = () => { dark = document.documentElement.classList.contains("dark"); colors = ramp(dark ? DARK : LIGHT); };

    const build = () => {
      const r = host.getBoundingClientRect();
      W = r.width; H = r.height;
      if (!W || !H || !img.complete) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cell = W < 380 ? 7 : 9;
      cols = Math.ceil(W / cell); rows = Math.ceil(H / cell);
      const off = document.createElement("canvas"); off.width = cols; off.height = rows;
      const o = off.getContext("2d", { willReadFrequently: true })!;
      // cover-fit the photo into the grid
      const s = Math.max(cols / img.width, rows / img.height);
      const dw = img.width * s, dh = img.height * s;
      o.drawImage(img, (cols - dw) / 2, (rows - dh) / 2, dw, dh);
      const d = o.getImageData(0, 0, cols, rows).data;
      const n = cols * rows;
      lum = new Float32Array(n); phase = new Float32Array(n); energy = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const l = (d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114) / 255;
        lum[i] = 1 - l; // dark pixels carry the most heat
        phase[i] = Math.random() * 6.283;
      }
    };

    const draw = (now: number) => {
      ptr.x += (ptr.tx - ptr.x) * 0.25; ptr.y += (ptr.ty - ptr.y) * 0.25;
      ptr.r += ((ptr.on ? 130 : 0) - ptr.r) * 0.18;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // the photograph is the resting state
      const sc = Math.max(W / img.width, H / img.height);
      ctx.drawImage(img, (W - img.width * sc) / 2, (H - img.height * sc) / 2, img.width * sc, img.height * sc);

      // the cursor paints heat over it, and the heat cools off behind it
      const s = cell - 1.2;
      const t = now / 1000;
      let peak = 0;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const k = j * cols + i;
        const x = i * cell, y = j * cell;
        if (ptr.r > 1) {
          const dx = x - ptr.x, dy = y - ptr.y;
          const d = Math.sqrt(dx * dx + dy * dy) / ptr.r;
          if (d < 1) energy[k] = Math.min(1, energy[k] + (1 - d * d) * 0.45);
        }
        energy[k] *= 0.94;
        const e = energy[k];
        if (e < 0.03) continue;
        if (e > peak) peak = e;
        const v = Math.max(0.12, Math.min(0.999, lum[k] * 0.9 + 0.08 + 0.05 * Math.sin(t * 2 + phase[k])));
        ctx.globalAlpha = Math.min(1, e * 1.4 * (dark ? 1 : 0.25 + v));
        ctx.fillStyle = dark ? colors[(v * BINS) | 0] : colors[(Math.max(v, 0.3) * BINS) | 0];
        ctx.fillRect(x, y, s, s);
      }
      ctx.globalAlpha = 1;
      return peak;
    };

    let last = 0;
    const loop = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      if (now - last < 1000 / 40) return;
      last = now;
      const peak = draw(now);
      if (!ptr.on && ptr.r < 1 && peak < 0.03) stop();
    };
    const play = () => { if (running || !visible) return; running = true; raf = requestAnimationFrame(loop); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      ptr.tx = e.clientX - r.left; ptr.ty = e.clientY - r.top;
      if (!ptr.on) { ptr.x = ptr.tx; ptr.y = ptr.ty; }
      ptr.on = true; play();
    };
    const onLeave = () => { ptr.on = false; };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!visible) stop();
    }, { threshold: 0.05 });
    const ro = new ResizeObserver(() => { build(); draw(performance.now()); });
    const mo = new MutationObserver(() => { readTheme(); draw(performance.now()); });

    img.onload = () => {
      readTheme(); build(); draw(performance.now());
      io.observe(host); ro.observe(host);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    };
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    return () => {
      stop(); io.disconnect(); ro.disconnect(); mo.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [src]);

  return (
    <div ref={wrap} className="relative aspect-[4/5] w-full cursor-crosshair touch-pan-y overflow-hidden rounded-3xl border bg-card" role="img" aria-label={alt}>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full" />
    </div>
  );
}
