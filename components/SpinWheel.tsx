"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Confetti } from "@/components/Confetti";
import { prizes } from "@/lib/spin";

type Result = { label: string; win: boolean; name: string; date: string };
const KEY = "aw-spin-2";
const N = prizes.length;
const SLICE = 360 / N;
const C = 150; // wheel centre in the 300x300 viewBox
const R = 132; // slice radius (the rim sits outside it)
const FILLS = ["var(--red)", "var(--accent-y)", "var(--bg-3)"] as const;
const INKS = ["var(--paper)", "var(--ink)", "var(--fg)"] as const;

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
    <g transform={`rotate(${mid} ${C} ${C})`} fill={INKS[i % 3]} fontFamily="var(--font-display)" fontWeight="700" textAnchor="middle">
      {pct ? (
        <>
          <text x={C} y={C - 78} fontSize="26">{pct[1]}</text>
          <text x={C} y={C - 62} fontSize="11" letterSpacing="2">OFF</text>
        </>
      ) : (
        lines!.map((l, n) => (
          <text key={n} x={C} y={C - 84 + n * 14} fontSize="12">{l}</text>
        ))
      )}
    </g>
  );
}

/** Floating "Spin & win" tab (bottom left) that opens a prize wheel. The server picks the prize; the wheel just animates to it. */
export function SpinWheel() {
  const [open, setOpen] = useState(false);
  const [rot, setRot] = useState(0);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [celebrate, setCelebrate] = useState(false);
  // read once; only rendered inside the modal, which opens client-side, so no hydration mismatch
  const [result, setResult] = useState<Result | null>(() => {
    try {
      return typeof window === "undefined" ? null : JSON.parse(localStorage.getItem(KEY) || "null");
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && !busy && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open, busy]);

  async function spin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setErr("");
    setBusy(true);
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
      <button type="button" className="spin-tab" onClick={() => setOpen(true)}>
        <span className="spin-tab-dot" aria-hidden /> Spin &amp; win
      </button>
      {open && (
        <div className="spin-back" onClick={() => !busy && setOpen(false)} data-lenis-prevent>
          <div className="panel spin-card" role="dialog" aria-modal="true" aria-label="Spin the wheel for a discount" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="bot-x spin-x" aria-label="Close" onClick={() => setOpen(false)} disabled={busy}>
              ×
            </button>

            <div className="spin-stage">
              <span className="spin-pin" aria-hidden />
              <svg className="spin-wheel" viewBox="0 0 300 300" style={{ transform: `rotate(${rot}deg)` }} aria-hidden>
                <circle cx={C} cy={C} r="146" fill="var(--ink)" />
                {Array.from({ length: 24 }, (_, n) => {
                  const [x, y] = pt(n * 15, 139);
                  return <circle key={n} className="spin-bulb" data-odd={n % 2} cx={x} cy={y} r="3.2" />;
                })}
                {prizes.map((p, i) => (
                  <path key={p.label} d={wedge(i)} fill={FILLS[i % 3]} stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
                ))}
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
                      <Link href="/contact" className="btn" onClick={() => setOpen(false)}>
                        Say hi →
                      </Link>
                    </>
                  )}
                </div>
              ) : (
                <form className="spin-form" onSubmit={spin}>
                  <p className="spin-tag">Lucky draw</p>
                  <h2 className="display spin-h">Spin the wheel. <em>Win a discount.</em></h2>
                  <input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" aria-label="Your name" disabled={busy} />
                  <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="Email" aria-label="Email" disabled={busy} />
                  <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hp" />
                  {err && <p role="alert" className="form-err">{err}</p>}
                  <button className="btn" type="submit" disabled={busy}>
                    {busy ? "Spinning…" : "Spin the wheel"}
                  </button>
                  <p className="spin-note">One spin per person. Your email is only used to send you the offer.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
      <Confetti fire={celebrate && open} />
    </>
  );
}
