"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Holds `minHeight` of space painted in `background` (no empty gap) and mounts the children shortly before the block reaches the screen, so their intro has played by the time it arrives. */
export function LazyMount({ minHeight, background, children }: { minHeight: string; background?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { rootMargin: "0px 0px 40% 0px" });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ minHeight, background }}>
      {on && children}
    </div>
  );
}
