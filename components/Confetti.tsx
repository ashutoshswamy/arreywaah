"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#e50914", "#f6121d", "#e5ca19", "#f1e6c8", "#7c5cbf", "#352b47"];

/** One-shot confetti burst from where the owl sits (centre, 42% down) each time `fire` turns true. No dependency; skipped for reduced motion. */
export function Confetti({ fire }: { fire: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!fire || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = innerWidth;
    const h = innerHeight;
    cv.width = w * dpr;
    cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const bits = Array.from({ length: 170 }, () => {
      const a = Math.random() * Math.PI * 2;
      const v = 5 + Math.random() * 13;
      return {
        x: w / 2,
        y: h * 0.42,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 5, // bias upward
        s: 6 + Math.random() * 8,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.4,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
        round: Math.random() < 0.3,
      };
    });

    let raf = 0;
    let last = performance.now();
    const t0 = last;
    const tick = (now: number) => {
      const k = Math.min(2, (now - last) / 16.7); // frame-rate independent
      last = now;
      const age = (now - t0) / 1000;
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = Math.min(1, Math.max(0, 3.2 - age)); // fade out over the last second
      for (const b of bits) {
        b.vy += 0.32 * k;
        b.vx *= 0.985 ** k;
        b.vy *= 0.985 ** k;
        b.x += b.vx * k;
        b.y += b.vy * k;
        b.rot += b.vr * k;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        ctx.fillStyle = b.c;
        if (b.round) {
          ctx.beginPath();
          ctx.arc(0, 0, b.s / 2, 0, Math.PI * 2);
          ctx.fill();
        } else ctx.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2);
        ctx.restore();
      }
      if (age < 3.2) raf = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, w, h);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ctx.clearRect(0, 0, w, h); // never leave pieces frozen on screen
    };
  }, [fire]);

  return <canvas ref={ref} aria-hidden style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 70, pointerEvents: "none" }} />;
}
