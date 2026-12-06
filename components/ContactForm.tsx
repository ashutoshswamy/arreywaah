"use client";

import { useState } from "react";
import { services } from "@/lib/data";

type State = "idle" | "sending" | "sent" | "error";

const budgets = ["Under ₹1 lakh", "₹1–3 lakh", "₹3–5 lakh", "₹5–10 lakh", "₹10 lakh+"];
const timelines = ["As soon as possible", "Within a month", "1–3 months", "Flexible"];
const sources = ["Instagram", "YouTube", "Google", "Referral", "Other"];

function Select({ id, label, options, blank }: { id: string; label: string; options: readonly string[]; blank: string }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} name={id} defaultValue="">
        <option value="">{blank}</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

export function ContactForm() {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      if (!res.ok) throw new Error();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="panel panel-yellow form" role="status">
        <h2 className="display d-md">Arrey waah! Message sent.</h2>
        <p className="lead">We’ll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form className="panel form" onSubmit={onSubmit}>
      <div className="field-row">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" required autoComplete="name" maxLength={100} />
        </div>
        <div className="field">
          <label htmlFor="company">Company / brand</label>
          <input id="company" name="company" autoComplete="organization" maxLength={120} />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" maxLength={200} />
        </div>
        <div className="field">
          <label htmlFor="phone">Phone / WhatsApp</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} />
        </div>
      </div>
      <Select id="service" label="What do you need?" options={services.map((s) => s.name)} blank="Not sure yet" />
      <div className="field-row">
        <Select id="budget" label="Budget" options={budgets} blank="Not sure yet" />
        <Select id="timeline" label="Timeline" options={timelines} blank="Flexible" />
      </div>
      <div className="field">
        <label htmlFor="message">Tell us about your project</label>
        <textarea id="message" name="message" required rows={5} maxLength={2000} />
      </div>
      <Select id="source" label="How did you hear about us?" options={sources} blank="Select one" />
      {/* honeypot: hidden from people, bots fill it */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hp" />
      {state === "error" && (
        <p role="alert" className="form-err">
          Couldn’t send that. Try again in a moment.
        </p>
      )}
      <div>
        <button className="btn" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending" : "Send it"}
        </button>
      </div>
    </form>
  );
}
