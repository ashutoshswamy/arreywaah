"use client";

import { useEffect, useRef, useState } from "react";
import { Markdown } from "@/components/Markdown";

type Msg = { role: "user" | "assistant"; content: string };

const hello: Msg = { role: "assistant", content: "Arrey waah! I’m Owl. Ask me anything about Arrey Waah: services, work, the team, or how to reach us." };
const ideas = ["What services do you offer?", "Show me your work", "Who is the founder?", "How do I get in touch?"];

/** Floating owl chat, bottom right. Answers come from /api/chat, which is grounded in lib/data.ts. */
export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([hello]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [msgs, busy, open]);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  async function send(q: string) {
    q = q.trim();
    if (!q || busy) return;
    const next = [...msgs, { role: "user" as const, content: q }];
    setMsgs(next);
    setText("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(1) }), // drop the canned greeting
      });
      const data = await res.json().catch(() => null);
      setMsgs([...next, { role: "assistant", content: data?.reply ?? "Hoot, something broke. Try again in a moment." }]);
    } catch {
      setMsgs([...next, { role: "assistant", content: "Hoot, I lost the connection. Try again in a moment." }]);
    }
    setBusy(false);
  }

  return (
    <div className="bot">
      {open && (
        <section className="bot-win panel" role="dialog" aria-label="Chat with Owl">
          <header className="bot-head">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/images/owl/${busy ? "thinking" : "neutral"}.svg`} alt="" width={40} height={34} draggable={false} />
            <div>
              <p className="bot-t">Owl</p>
              <p className="bot-s">Knows all about Arrey Waah</p>
            </div>
            <button type="button" className="bot-x" aria-label="Close chat" onClick={() => setOpen(false)}>
              ×
            </button>
          </header>
          <div className="bot-log" data-lenis-prevent aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className="bot-m" data-role={m.role}>
                {m.role === "assistant" ? <Markdown text={m.content} /> : m.content}
              </div>
            ))}
            {busy && (
              <div className="bot-m" data-role="assistant" aria-label="Owl is typing">
                <span className="bot-dots"><i /><i /><i /></span>
              </div>
            )}
            {msgs.length === 1 && (
              <div className="bot-ideas">
                {ideas.map((q) => (
                  <button key={q} type="button" className="dna-chip" onClick={() => send(q)}>
                    {q}
                  </button>
                ))}
              </div>
            )}
            <div ref={end} />
          </div>
          <form
            className="bot-form"
            onSubmit={(e) => {
              e.preventDefault();
              send(text);
            }}
          >
            <input ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={300} placeholder="Ask Owl…" aria-label="Your question" />
            <button className="btn" type="submit" disabled={busy || !text.trim()}>
              Send
            </button>
          </form>
        </section>
      )}
      {!open && (
        <p className="bot-think" aria-hidden>
          Having a doubt?
        </p>
      )}
      <button type="button" className="bot-fab" aria-label={open ? "Close chat" : "Chat with Owl"} aria-expanded={open} onClick={() => setOpen(!open)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/owl/waving-hello.svg" alt="" width={60} height={50} draggable={false} />
      </button>
    </div>
  );
}
