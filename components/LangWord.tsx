"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { brandNames } from "@/lib/data";

/**
 * The brand name, scrambling from one script to the next.
 * GSAP owns the visible text after first paint (React renders it once and never re-renders), so there is no state.
 * Reduced motion: stays on English.
 */
export function LangWord() {
  const box = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const name = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = word.current!;
      let i = 0;
      const id = setInterval(() => {
        i = (i + 1) % brandNames.length;
        const n = brandNames[i];
        el.lang = n.lang;
        el.dir = n.dir ?? "ltr";
        name.current!.textContent = n.label;
        // scramble only through the target's own base letters: vowel signs and other combining marks render as stray dotted circles when they land alone
        const chars = n.text.replace(/[\s\p{M}]/gu, "") || n.text;
        gsap.to(el, { duration: 1.1, ease: "none", scrambleText: { text: n.text, chars, speed: 0.8, revealDelay: 0.2 } });
      }, 3000);
      return () => {
        clearInterval(id);
        gsap.killTweensOf(el);
      };
    },
    { scope: box },
  );

  const first = brandNames[0];
  return (
    <div className="lang" ref={box}>
      <span className="sr-only">Arrey Waah</span>
      <div className="lang-clip" aria-hidden>
        <span ref={word} lang={first.lang} className="lang-word">
          {first.text}
        </span>
      </div>
      <span ref={name} aria-hidden className="lang-name muted">
        {first.label}
      </span>
    </div>
  );
}
