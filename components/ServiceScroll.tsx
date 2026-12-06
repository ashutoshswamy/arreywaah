"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { services } from "@/lib/data";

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
  const d = i % 2 ? 1 : -1; // side the text sits on: -1 left, 1 right; image slides in from the other

  return (
    <div ref={track} style={{ height: `${steps.length * 70 + 30}vh` }}>
      <div style={{ position: "sticky", top: 0, height: "100svh", overflow: "hidden" }}>
        <div
          className="wrap"
          style={{ position: "relative", height: "100%", display: "grid", gridTemplateRows: "1fr auto", paddingBlock: "calc(var(--nav-h) + 40px) 28px", gap: 24 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              className={`hero-main${i % 2 ? " hero-flip" : ""}`}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <motion.div
                className="hero-text"
                initial={{ x: d * 120, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                <h1 className="display" style={{ fontSize: "clamp(22px, 4.2vw, 68px)", whiteSpace: "nowrap", padding: "0.08em 0 0.14em" }}>
                  {step.q}
                </h1>
              </motion.div>

              <motion.aside
                className="hero-card"
                initial={{ x: d * -120, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.08 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} alt="" draggable={false} style={{ width: "100%", height: "clamp(180px, 42vh, 460px)", objectFit: "contain" }} />
              </motion.aside>
            </motion.div>
          </AnimatePresence>

          <div style={{ display: "grid", gap: 14 }}>
            <p style={{ fontSize: 13, fontWeight: 600, opacity: 0.8 }}>Scroll ↓</p>
          </div>
        </div>
      </div>
    </div>
  );
}
