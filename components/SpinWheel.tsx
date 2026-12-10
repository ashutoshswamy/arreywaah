"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Confetti } from "@/components/Confetti";
import { ScrollTilt } from "@/components/ui/container-scroll-animation";
import { prizes } from "@/lib/spin";
import { playTick, unlockAudio } from "@/lib/sound";

type Result = { label: string; win: boolean; name: string; date: string };
const KEY = "aw-spin-3"; // bumped when the meaning question was added: older saved spins never answered it
const N = prizes.length;
const SLICE = 360 / N;
const C = 150; // wheel centre in the 300x300 viewBox
const R = 126; // slice radius (the red bulb rim sits outside it)
// candy slices, all light enough for ink lettering
const FILLS = ["#ffd23f", "#29b6f6", "#f15bb5", "#ff9f1c", "#a06cf0", "#fff1cc"] as const;

const pt = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
};
const wedge = (i: number) => {
  const [x0, y0] = pt(i * SLICE, R);
  const [x1, y1] = pt((i + 1) * SLICE, R);
  return `M${C} ${C}L${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}Z`;
};

function Label({ i, text }: { i: number; text: string }) {
  const mid = i * SLICE + SLICE / 2;
  const pct = /^(\d+%) off$/i.exec(text);
  const words = text.split(" ");
  const lines = pct ? null : [words.slice(0, Math.ceil(words.length / 2)).join(" "), words.slice(Math.ceil(words.length / 2)).join(" ")].filter(Boolean);
  return (
    <g transform={`rotate(${mid} ${C} ${C})`} fill="var(--ink)" fontFamily="var(--font-comic)" textAnchor="middle">
      {pct ? (
        <>
          <text x={C} y={C - 74} fontSize="24">{pct[1]}</text>
          <text x={C} y={C - 59} fontSize="11" letterSpacing="2">OFF</text>
        </>
      ) : (
        lines!.map((l, n) => (
          <text key={n} x={C} y={C - 88 + n * 13} fontSize="10" letterSpacing="0.5">{l}</text>
        ))
      )}
    </g>
  );
}

/** Inline prize wheel (lives on /arrey-waah). The server picks the prize; the wheel just animates to it. */
export function SpinWheel() {
  const [rot, setRot] = useState(0);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [celebrate, setCelebrate] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const wheel = useRef<SVGSVGElement>(null);
  const ticking = useRef(0); // rAF id of the peg-tick loop

  useEffect(() => () => cancelAnimationFrame(ticking.current), []);

  // a tick each time a rim bulb (the pegs, every 15deg) passes the pointer, read from the wheel's live rotation
  // so the clicks slow down with the CSS ease-out
  function tickWhileSpinning(ms: number) {
    const el = wheel.current;
    if (!el) return;
    const angle = () => {
      const m = new DOMMatrixReadOnly(getComputedStyle(el).transform);
      return (Math.atan2(m.b, m.a) * 180) / Math.PI;
    };
    const end = performance.now() + ms;
    let prev = angle();
    let turned = 0;
    let pegs = 0;
    const loop = () => {
      const a = angle();
      turned += Math.abs((((a - prev) % 360) + 540) % 360 - 180);
      prev = a;
      const now = Math.floor(turned / 15);
      if (now > pegs) {
        pegs = now;
        playTick();
      }
      if (performance.now() < end) ticking.current = requestAnimationFrame(loop);
    };
    ticking.current = requestAnimationFrame(loop);
  }

  // rendered on the server now, so the saved result loads after hydration
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setResult(saved);
    } catch {}
  }, []);

  async function spin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setErr("");
    setBusy(true);
    unlockAudio(); // inside the submit gesture, so the ticks may play once the server answers
    try {
      const form = Object.fromEntries(new FormData(e.currentTarget));
      const res = await fetch("/api/spin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error || "Something went wrong. Try again.");
      // land inside the winning slice (a little off-centre so it feels real), after 6 full turns
      const jitter = (Math.random() - 0.5) * SLICE * 0.6;
      setRot(360 * 6 - (data.index * SLICE + SLICE / 2 + jitter));
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      tickWhileSpinning(still ? 300 : 5100);
      setTimeout(() => {
        const r = {
          label: prizes[data.index].label,
          win: prizes[data.index].win,
          name: String(form.name).trim(),
          date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
        };
        setResult(r);
        setCelebrate(r.win);
        try {
          localStorage.setItem(KEY, JSON.stringify(r));
        } catch {}
        setBusy(false);
      }, still ? 300 : 5200);
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Something went wrong.");
      setBusy(false);
    }
  }

  const done = result && !busy;
  // the hub owl reacts: curious when idle, thinking while the wheel turns, then celebrating or sleepy
  const pose = busy ? "thinking" : done ? (result.win ? "celebrating" : "sleeping") : "curious";

  return (
    <>
      {/* only the card tilts: the confetti canvas is position: fixed and a transformed ancestor would trap it */}
      <ScrollTilt>
      <div className="panel spin-card" aria-label="Spin the wheel for a discount" role="region">
            <div className="spin-stage">
              <span className="spin-burst" aria-hidden>Spin &amp; win!</span>
              <svg className="spin-pin" viewBox="0 0 40 44" aria-hidden>
                <path d="M6 4 H34 Q40 4 37 10 L23 38 Q20 44 17 38 L3 10 Q0 4 6 4 Z" fill="var(--red)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
                <circle cx="20" cy="13" r="4.5" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
              </svg>
              <svg ref={wheel} className="spin-wheel" viewBox="0 0 300 300" style={{ transform: `rotate(${rot}deg)` }} aria-hidden>
                <defs>
                  {/* comic halftone over the slices */}
                  <pattern id="spin-dots" width="6" height="6" patternUnits="userSpaceOnUse">
                    <circle cx="3" cy="3" r="1.1" fill="#fff" opacity="0.35" />
                  </pattern>
                </defs>
                <circle cx={C} cy={C} r="147" fill="var(--red)" stroke="var(--ink)" strokeWidth="3" />
                {Array.from({ length: 24 }, (_, n) => {
                  const [x, y] = pt(n * 15 + 7.5, 137);
                  return <circle key={n} className="spin-bulb" data-odd={n % 2} cx={x} cy={y} r="4.2" stroke="var(--ink)" strokeWidth="1.5" />;
                })}
                {prizes.map((p, i) => (
                  <path key={p.label} d={wedge(i)} fill={FILLS[i % FILLS.length]} stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
                ))}
                <circle cx={C} cy={C} r={R} fill="url(#spin-dots)" stroke="var(--ink)" strokeWidth="4" />
                {prizes.map((p, i) => (
                  <Label key={p.label} i={i} text={p.label} />
                ))}
              </svg>
              <span className="spin-hub" aria-hidden>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/owl/${pose}.svg`} alt="" draggable={false} />
              </span>
            </div>

            <div className="spin-side">
              {done ? (
                <div className="spin-out" role="status">
                  {result.win ? (
                    <>
                      <p className="spin-tag">Arrey waah!</p>
                      <h2 className="display spin-h">You won <em>{result.label}</em></h2>
                      <div className="spin-ticket">
                        <p>Arrey Waah · Discount voucher</p>
                        <strong>{result.label}</strong>
                        <p>For {result.name} · {result.date}</p>
                      </div>
                      <p className="spin-note"><b>Take a screenshot of this</b> and send it to us when you get in touch, so we can honour your discount.</p>
                    </>
                  ) : (
                    <>
                      <p className="spin-tag">Hoot!</p>
                      <h2 className="display spin-h">Better luck <em>next time</em></h2>
                      <p className="spin-note">No discount this round, but we’d still love to hear your idea.</p>
                      <Link href="/contact" className="btn">
                        Say hi →
                      </Link>
                    </>
                  )}
                </div>
              ) : (
                <form className="spin-form" onSubmit={spin}>
                  <p className="spin-tag">Lucky draw</p>
                  <h2 className="display spin-h">What does <em>Arrey Waah</em> mean to you?</h2>
                  <textarea name="meaning" required maxLength={2000} placeholder="A moment, a feeling, a memory…" aria-label="What Arrey Waah means to you" disabled={busy} />
                  <input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" aria-label="Your name" disabled={busy} />
                  <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="Email" aria-label="Email" disabled={busy} />
                  <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hp" />
                  {err && <p role="alert" className="form-err">{err}</p>}
                  <button className="btn" type="submit" disabled={busy}>
                    {busy ? "Spinning…" : "Share & spin"}
                  </button>
                  <p className="spin-note">Share yours, then spin for a discount. One spin per person.</p>
                </form>
              )}
            </div>
      </div>
      </ScrollTilt>
      <Confetti fire={celebrate} />
    </>
  );
}
