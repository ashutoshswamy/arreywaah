"use client";

import { useState } from "react";
import { company, services } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error";
type Step =
  | { key: string; q: string; hint?: string; type: "text" | "long"; ph: string; optional?: boolean; max: number }
  | { key: string; q: string; hint?: string; type: "one" | "multi"; options: readonly string[]; optional?: boolean; limit?: number }
  | { key: "contact"; q: string; hint?: string; type: "contact" };

// Each step is one question; together they sketch the client's brand DNA.
const steps: Step[] = [
  { key: "name", q: "First things first. What should we call you?", type: "text", ph: "Your name", max: 100 },
  { key: "brand", q: "And the brand we’re talking about?", hint: "Name it, then say what it does in a line.", type: "long", ph: "e.g. Chai Co. A small-batch chai brand from Pune.", max: 300 },
  {
    key: "personality",
    q: "If your brand walked into a room, how would it feel?",
    hint: "Pick up to three.",
    type: "multi",
    limit: 3,
    options: ["Bold", "Playful", "Premium", "Minimal", "Rebellious", "Warm", "Techy", "Traditional", "Quirky", "Trusted"],
  },
  { key: "audience", q: "Who are you trying to win over?", hint: "Age, city, mindset, whatever you know.", type: "long", ph: "e.g. Gen Z and millennials in metros who skip ads", max: 300 },
  { key: "services", q: "What do you want us to make?", hint: "Pick all that apply.", type: "multi", options: [...services.map((s) => s.name), "Not sure yet"] },
  { key: "goal", q: "What should this achieve?", type: "one", options: ["Get known", "Drive sales", "Launch something", "Refresh the brand", "Fill an event", "Grow social"] },
  { key: "inspiration", q: "Any brands or ads you wish you’d made?", hint: "Helps us read your taste.", type: "long", ph: "Names, links, anything", max: 400, optional: true },
  { key: "budget", q: "What range are we playing in?", type: "one", options: ["Under ₹1 lakh", "₹1–3 lakh", "₹3–5 lakh", "₹5–10 lakh", "₹10 lakh+", "Let’s discuss"] },
  { key: "timeline", q: "When do you need it?", type: "one", options: ["As soon as possible", "Within a month", "1–3 months", "Flexible"] },
  { key: "story", q: "Anything else we should know?", hint: "The backstory, the pain point, the wild idea.", type: "long", ph: "Say it your way", max: 2000, optional: true },
  { key: "contact", q: "Last one. Where do we reach you?", type: "contact" },
];

const dnaRows = [["brand", "Brand"], ["personality", "Vibe"], ["audience", "Audience"], ["services", "Making"], ["goal", "Goal"], ["inspiration", "Taste"], ["budget", "Budget"], ["timeline", "When"]] as const;

type Answers = Record<string, string | string[]>;
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export function ContactForm() {
  const [i, setI] = useState(0);
  const [a, setA] = useState<Answers>({});
  const [status, setStatus] = useState<Status>("idle");
  const step = steps[i];
  const last = i === steps.length - 1;
  const str = (k: string) => (typeof a[k] === "string" ? (a[k] as string) : "");
  const list = (k: string) => (Array.isArray(a[k]) ? (a[k] as string[]) : []);
  const set = (k: string, v: string | string[]) => setA((p) => ({ ...p, [k]: v }));

  const filled =
    step.type === "contact" ? emailOk(str("email").trim()) : step.type === "multi" ? list(step.key).length > 0 : str(step.key).trim() !== "";
  const canNext = filled || ("optional" in step && step.optional);

  /** The enquiry as a WhatsApp message: bold labels, one line per answer, empty answers skipped. */
  function waUrl() {
    const line = (label: string, v: string) => (v.trim() ? `*${label}:* ${v.trim()}\n` : "");
    const v = (k: string) => (Array.isArray(a[k]) ? list(k).join(", ") : str(k));
    const text =
      `*New enquiry from the Arrey Waah website*\n\n` +
      line("Name", v("name")) +
      line("Brand", v("brand")) +
      line("Vibe", v("personality")) +
      line("Audience", v("audience")) +
      line("Looking for", v("services")) +
      line("Goal", v("goal")) +
      line("Inspiration", v("inspiration")) +
      line("Budget", v("budget")) +
      line("Timeline", v("timeline")) +
      line("Anything else", v("story")) +
      "\n" +
      line("Email", v("email")) +
      line("Phone", v("phone")) +
      line("Found us via", v("source"));
    return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text.trim())}`;
  }

  async function submit() {
    setStatus("sending");
    window.open(waUrl(), "_blank", "noopener"); // opened inside the click, before any await, so popup blockers allow it
    try {
      const body = Object.fromEntries(Object.entries(a).map(([k, v]) => [k, Array.isArray(v) ? v.join(", ") : v]));
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (!res.ok) throw new Error();
    } catch {
      // WhatsApp already has the full message, so the enquiry isn't lost; only the server-side copy failed
    }
    setStatus("sent");
  }

  const next = () => {
    if (!canNext || status === "sending") return;
    if (last) submit();
    else setI(i + 1);
  };
  const pick = (opt: string) => {
    if (step.type === "one") {
      set(step.key, opt);
      setTimeout(() => setI((n) => Math.min(n + 1, steps.length - 1)), 220); // single choice answers and moves on
    } else if (step.type === "multi") {
      const cur = list(step.key);
      if (cur.includes(opt)) set(step.key, cur.filter((x) => x !== opt));
      else if (!step.limit || cur.length < step.limit) set(step.key, [...cur, opt]);
    }
  };

  if (status === "sent") {
    const words = list("personality");
    return (
      <div className="panel panel-ink dna-done" role="status">
        <h2 className="display dna-q">Arrey waah, {str("name").split(" ")[0]}! Got it.</h2>
        <p className="dna-hint">
          We’ve got your brand’s DNA{words.length ? `: ${words.join(" · ").toLowerCase()}` : ""}. Your message is ready in WhatsApp: just hit send there.
        </p>
        <div>
          <a className="btn" href={waUrl()} target="_blank" rel="noopener noreferrer">
            Open WhatsApp again →
          </a>
        </div>
      </div>
    );
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !(e.target instanceof HTMLTextAreaElement && e.shiftKey)) {
      e.preventDefault();
      next();
    }
  };

  const val = (k: string) => (Array.isArray(a[k]) ? list(k).join(", ") : str(k).trim());
  const done = steps.filter((x) => x.key !== "contact" && x.key !== "name" && x.key !== "story" && val(x.key)).length;

  return (
    <>
      <div className="dna" onKeyDown={onKey}>
        <div className="dna-dots" role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={i + 1} aria-label="Progress">
          {steps.map((x, n) => (
            <button key={x.key} type="button" aria-label={`Question ${n + 1}`} data-on={n <= i} data-cur={n === i} onClick={() => n < i && setI(n)} />
          ))}
        </div>

        <div key={step.key} className="dna-step" aria-live="polite">
          <h2 className="display dna-q">{step.q}</h2>
          {step.hint && <p className="dna-hint">{step.hint}</p>}

          {step.type === "text" && (
            <input className="dna-in" autoFocus aria-label={step.q} placeholder={step.ph} maxLength={step.max} value={str(step.key)} onChange={(e) => set(step.key, e.target.value)} />
          )}
          {step.type === "long" && (
            <textarea className="dna-in" autoFocus rows={3} aria-label={step.q} placeholder={step.ph} maxLength={step.max} value={str(step.key)} onChange={(e) => set(step.key, e.target.value)} />
          )}
          {(step.type === "one" || step.type === "multi") && (
            <div className="dna-chips">
              {step.options.map((o) => {
                const on = step.type === "one" ? str(step.key) === o : list(step.key).includes(o);
                return (
                  <button key={o} type="button" className="dna-chip" aria-pressed={on} onClick={() => pick(o)}>
                    {o}
                  </button>
                );
              })}
            </div>
          )}
          {step.type === "contact" && (
            <div className="dna-contact">
              <input className="dna-in" autoFocus type="email" autoComplete="email" aria-label="Email" placeholder="Email (required)" maxLength={200} value={str("email")} onChange={(e) => set("email", e.target.value)} />
              <input className="dna-in" type="tel" autoComplete="tel" aria-label="Phone or WhatsApp" placeholder="Phone / WhatsApp" maxLength={30} value={str("phone")} onChange={(e) => set("phone", e.target.value)} />
              <p className="dna-hint">How did you find us?</p>
              <div className="dna-chips">
                {["Instagram", "YouTube", "Google", "Referral", "Other"].map((o) => (
                  <button key={o} type="button" className="dna-chip" aria-pressed={str("source") === o} onClick={() => set("source", o)}>
                    {o}
                  </button>
                ))}
              </div>
              {/* honeypot: hidden from people, bots fill it */}
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hp" value={str("website")} onChange={(e) => set("website", e.target.value)} />
            </div>
          )}
        </div>

        <div className="dna-nav">
          <button type="button" className="btn btn-ghost" onClick={() => setI(i - 1)} disabled={i === 0}>
            Back
          </button>
          <button type="button" className="btn" onClick={next} disabled={!canNext || status === "sending"}>
            {status === "sending" ? "Sending" : last ? "Send it" : "Next →"}
          </button>
          {"optional" in step && step.optional && !filled && <span className="dna-hint">Optional. Enter to skip.</span>}
        </div>
      </div>

      {/* live sheet: fills in as the client answers */}
      <aside className="panel panel-ink dna-card" aria-label="Your brand DNA so far">
        <div className="dna-card-head">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/owl/investigating.svg" alt="" width={64} height={54} draggable={false} />
          <div>
            <p className="dna-card-t">{str("name").trim() ? `${str("name").trim().split(" ")[0]}’s brand DNA` : "Your brand DNA"}</p>
            <p className="dna-hint">{done} of {dnaRows.length} traits decoded</p>
          </div>
        </div>
        <dl className="dna-rows">
          {dnaRows.map(([k, label]) => (
            <div key={k} data-cur={step.key === k}>
              <dt>{label}</dt>
              <dd data-empty={!val(k)}>{val(k) || "—"}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </>
  );
}
