"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { company, services } from "@/lib/data";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Hinglish prompt per scroll step; `s` indexes the service whose copy and tags show beside it. */
const steps = [
  { q: "Ad film banani hai?", s: 0 },
  { q: "Video banani hai?", s: 1 },
  { q: "Reel banani hai?", s: 4 },
  { q: "Campaign chalana hai?", s: 2 },
  { q: "Mobile pe chhana hai?", s: 3 },
];

/**
 * Home hero: a pinned full-screen stage. Scroll progress picks the step, so the question (in its yellow box)
 * and the service card change together; 
 */
export function ServiceScroll() {
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setI(Math.min(steps.length - 1, Math.floor(p * steps.length)));
  });
  const step = steps[i];
  const s = services[step.s];

  return (
    <div ref={track} style={{ height: `${steps.length * 70 + 30}vh` }}>
      <div style={{ position: "sticky", top: 0, height: "100svh", overflow: "hidden" }}>
        <div
          className="wrap"
          style={{ position: "relative", height: "100%", display: "grid", gridTemplateRows: "1fr auto", paddingBlock: "calc(var(--nav-h) + 40px) 28px", gap: 24 }}
        >
          <div className="hero-main">
            <div style={{ display: "grid", gap: 28, alignContent: "center", justifyItems: "start" }}>
              <h1 className="display" style={{ fontSize: "clamp(36px, 6.4vw, 92px)" }}>
                <motion.span
                  layout
                  transition={{ duration: 0.5, ease: EASE }}
                  style={{
                    display: "inline-block",
                    position: "relative",
                    overflow: "hidden",
                    background: "var(--red)",
                    color: "var(--paper)",
                    padding: "0.08em 0.28em 0.14em",
                    border: "var(--edge) solid var(--paper)",
                    boxShadow: "8px 8px 0 var(--bg-3)",
                  }}
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={step.q}
                      style={{ display: "inline-block" }}
                      initial={{ y: "70%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: "-70%", opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      {step.q}
                    </motion.span>
                  </AnimatePresence>
                </motion.span>
              </h1>
              <p className="lead" style={{ maxWidth: "46ch" }}>{company.intro[0]}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
                <Link href="/contact" className="btn">Let’s connect</Link>
                <Link href="/our-work" className="btn btn-ghost">See our work</Link>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.aside
                key={s.name}
                className="panel panel-ink hero-card"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} alt="" draggable={false} style={{ width: "100%", height: "clamp(140px, 26vh, 250px)", objectFit: "contain" }} />
                <p className="muted" style={{ fontSize: 14, fontWeight: 600 }}>What we do</p>
                <h2 className="display d-md">{s.name}</h2>
                <p>{s.body}</p>
                <ul style={{ display: "flex", flexWrap: "wrap", gap: 8, listStyle: "none", padding: 0, margin: 0 }}>
                  {s.includes.map((x) => (
                    <li key={x} className="tag">{x}</li>
                  ))}
                </ul>
              </motion.aside>
            </AnimatePresence>
          </div>

          <div style={{ display: "grid", gap: 14 }}>
            <p className="muted" style={{ fontSize: 13, fontWeight: 600 }}>Scroll ↓</p>
          </div>
        </div>
      </div>
    </div>
  );
}
