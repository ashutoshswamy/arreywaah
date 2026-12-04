"use client";

import { useEffect, useRef } from "react";

const CELL = 48; // px per grid cell
const FADE = 0.93; // per-frame decay of a lit cell
const RIPPLE_SPEED = 20; // cells per second the ring travels
const RIPPLE_MAX = 26; // cells before a ripple dies out

/**
 * Site background: a fixed grid whose cells light up under the pointer and fade out,
 * so a moving pointer leaves a coloured trail; a click sends a ring of light rippling outward. The loop sleeps once every cell has faded.
 * Reduced motion keeps the plain grid.
 */
export function GridPulse() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lit = new Map<string, { c: number; r: number; t: number }>();
    let w = 0;
    let h = 0;
    const ripples: { c: number; r: number; t0: number }[] = [];
    let raf = 0;

    const light = (c: number, r: number, t: number) => {
      const k = c + "," + r;
      const cell = lit.get(k);
      if (cell) cell.t = Math.max(cell.t, t);
      else lit.set(k, { c, r, t });
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const [k, cell] of lit) {
        // hue drifts pink to red across the screen, so the trail changes colour as it travels
        const hue = 335 + ((cell.c * CELL) / w) * 35;
        ctx.fillStyle = `hsl(${hue} 85% 58% / ${(cell.t * 0.55).toFixed(3)})`;
        ctx.fillRect(cell.c * CELL, cell.r * CELL, CELL, CELL);
        cell.t *= FADE;
        if (cell.t < 0.02) lit.delete(k);
      }
      ctx.strokeStyle = "rgb(244 238 221 / 0.09)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= w; x += CELL) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
      }
      for (let y = 0; y <= h; y += CELL) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
      }
      ctx.stroke();
    };

    // each ripple lights the ring of cells at its current radius, dimmer as it travels; the fade leaves the wake
    const spread = (now: number) => {
      for (let n = ripples.length - 1; n >= 0; n--) {
        const { c, r, t0 } = ripples[n];
        const rad = ((now - t0) / 1000) * RIPPLE_SPEED;
        if (rad > RIPPLE_MAX) {
          ripples.splice(n, 1);
          continue;
        }
        const strength = 1 - rad / RIPPLE_MAX;
        const R = Math.ceil(rad + 1);
        for (let dc = -R; dc <= R; dc++) {
          for (let dr = -R; dr <= R; dr++) {
            if (Math.abs(Math.hypot(dc, dr) - rad) < 0.75) light(c + dc, r + dr, strength);
          }
        }
      }
    };
    const tick = (now: number) => {
      spread(now);
      draw();
      raf = lit.size || ripples.length ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = innerWidth;
      h = innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const move = (e: PointerEvent) => {
      const c = Math.floor(e.clientX / CELL);
      const r = Math.floor(e.clientY / CELL);
      light(c, r, 1);
      // the pulse: the four neighbours glow softer
      light(c + 1, r, 0.35);
      light(c - 1, r, 0.35);
      light(c, r + 1, 0.35);
      light(c, r - 1, 0.35);
      wake();
    };

    const click = (e: PointerEvent) => {
      ripples.push({ c: Math.floor(e.clientX / CELL), r: Math.floor(e.clientY / CELL), t0: performance.now() });
      wake();
    };

    size();
    addEventListener("resize", size);
    if (!still) {
      addEventListener("pointermove", move, { passive: true });
      addEventListener("pointerdown", click, { passive: true });
    }
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", size);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", click);
    };
  }, []);

  return <canvas ref={ref} aria-hidden style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none" }} />;
}
