"use client";

import { useState } from "react";
import { services } from "@/lib/data";

type State = "idle" | "sending" | "sent" | "error";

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
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" required autoComplete="name" maxLength={100} />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" maxLength={200} />
      </div>
      <div className="field">
        <label htmlFor="service">What do you need?</label>
        <select id="service" name="service" defaultValue="">
          <option value="">Not sure yet</option>
          {services.map((s) => (
            <option key={s.name}>{s.name}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="message">Tell us about your project</label>
        <textarea id="message" name="message" required rows={5} maxLength={2000} />
      </div>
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
