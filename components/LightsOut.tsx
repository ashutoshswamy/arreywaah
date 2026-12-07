"use client";

import { Confetti } from "@/components/Confetti";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";

type Phase = "pending" | "dark" | "lit" | "done";

/**
 * Hero opener: the page starts in the dark with an owl's eyes following the pointer, and the pointer is a torch
 * that reveals project stills. Only the button switches the lights on (click or Enter); scrolling is blocked; the hero (children) is then
 * remounted under the fading flash so its own intro plays where it can be seen. Plays on every load of the home page.
 */
export function LightsOut({ images, children }: { images: string[]; children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("pending");
  const [up, setUp] = useState(false); // hero restarts once the flash starts to fade
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // reduced motion only calms the effect (CSS below); the opener itself always plays
    // eslint-disable-next-line react-hooks/set-state-in-effect -- runs after mount on purpose: the opener must not render during SSR/hydration
    setPhase("dark");
  }, []);

  // no scrolling while dark: block wheel, touch drag and scroll keys outright (Lenis would otherwise still move the page)
  useEffect(() => {
    if (phase !== "dark" && phase !== "pending") return;
    const el = document.documentElement;
    const prev = el.style.overflow;
    el.style.overflow = "hidden";
    scrollTo(0, 0);
    const stop = (e: Event) => e.preventDefault();
    const keys = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(e.key)) e.preventDefault();
    };
    addEventListener("wheel", stop, { passive: false });
    addEventListener("touchmove", stop, { passive: false });
    addEventListener("keydown", keys);
    const top = () => scrollTo(0, 0);
    addEventListener("scroll", top);
    return () => {
      el.style.overflow = prev;
      removeEventListener("wheel", stop);
      removeEventListener("touchmove", stop);
      removeEventListener("keydown", keys);
      removeEventListener("scroll", top);
    };
  }, [phase]);

  useEffect(() => {
    if (phase === "dark") btn.current?.focus();
    if (phase === "lit") {
      // hold on the full owl, then restart the hero and fade the flash out
      const a = setTimeout(() => setUp(true), 1750);
      const b = setTimeout(() => setPhase("done"), 3000);
      return () => {
        clearTimeout(a);
        clearTimeout(b);
      };
    }
  }, [phase]);

  const aim = (e: React.PointerEvent) => {
    const el = root.current;
    if (!el) return;
    el.style.setProperty("--x", e.clientX + "px");
    el.style.setProperty("--y", e.clientY + "px");
    // pupils lean toward the pointer, at most 10px
    const dx = e.clientX - innerWidth / 2;
    const dy = e.clientY - innerHeight * 0.42;
    const d = Math.hypot(dx, dy) || 1;
    const k = Math.min(10, d / 20) / d;
    el.style.setProperty("--px", (dx * k).toFixed(1) + "px");
    el.style.setProperty("--py", (dy * k).toFixed(1) + "px");
  };
  const on = () => setPhase((p) => (p === "dark" ? "lit" : p));

  return (
    <>
      {/* the hero restarts when the lights come on so its intro plays on screen */}
      <Fragment key={up || phase === "done" ? "lit" : "dark"}>{children}</Fragment>
      {/* stays true after the flash ends ("done"), so the burst runs its full course instead of being cut off mid-air */}
      <Confetti fire={phase === "lit" || phase === "done"} />
      {phase !== "done" && (
        <div
          ref={root}
          className="lo"
          data-lit={phase === "lit"}
          data-lenis-prevent
          role="dialog"
          aria-label="Switch on the lights"
          onPointerMove={aim}
        >
          <div className="lo-stills" aria-hidden>
            {Array.from({ length: 8 }, (_, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={images[i % images.length]} alt="" draggable={false} />
            ))}
          </div>
          <div className="lo-burst" aria-hidden />
          <div className="lo-body" aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/brand/owl.png" alt="" draggable={false} />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="lo-celebrate" src="/images/owl/celebrating.svg" alt="" draggable={false} />
          <div className="lo-owl" aria-hidden>
            <span className="lo-eye lo-eye-l"><i /></span>
            <span className="lo-eye lo-eye-r"><i /></span>
          </div>
          <div className="lo-copy">
            <p className="display lo-h">Arrey… koi batti laga do bhai!</p>
            <button ref={btn} type="button" className="btn" onClick={on}>
              Switch on the lights
            </button>
          </div>
        </div>
      )}
    </>
  );
}
