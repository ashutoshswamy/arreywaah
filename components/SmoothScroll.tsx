"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Site-wide motion plumbing, mounted once in the layout:
 * 1. Lenis eased scrolling, driven by GSAP's ticker so the scrubbed hero stays in step with it.
 * 2. One-shot `.reveal` entrances (IntersectionObserver): a timed ease instead of a scroll-scrubbed one.
 * Reduced motion: neither runs, content is simply visible.
 */
// blocks already revealed, so a route change doesn't replay ones that persist (e.g. in the layout)
const shown = new WeakSet<Element>();

export function SmoothScroll() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // runs on every route change so the new page's .reveal blocks are picked up
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // this can run before the page below the layout has hydrated, so it must not touch attributes React
    // owns (a class change there is a hydration mismatch): the entrance is a Web Animation instead
    document.documentElement.dataset.reveal = "on"; // turns off the CSS fallback; <html> has suppressHydrationWarning
    const ease = getComputedStyle(document.documentElement).getPropertyValue("--ease") || "ease-out";
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          shown.add(e.target);
          e.target.animate([{ opacity: 0, transform: "translateY(32px)" }, { opacity: 1, transform: "none" }], {
            duration: 900,
            easing: ease,
            fill: "forwards",
          });
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => !shown.has(el) && io.observe(el));
    return () => io.disconnect();
  }, [path]);

  return null;
}
