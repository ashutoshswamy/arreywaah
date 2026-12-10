import { randomInt } from "node:crypto";
import { prizes } from "@/lib/spin";

const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

// per-IP, in-memory: 3 spins per hour per server instance. The client also remembers a spin in localStorage.
const spins = new Map<string, number[]>();
const HOUR = 3_600_000;

function limited(ip: string) {
  const now = Date.now();
  const recent = (spins.get(ip) ?? []).filter((t) => now - t < HOUR);
  if (recent.length >= 3) return true;
  recent.push(now);
  spins.set(ip, recent);
  return false;
}

/** The server picks the prize so the result can't be rigged from the browser. */
function pick() {
  let n = randomInt(prizes.reduce((s, p) => s + p.weight, 0));
  return prizes.findIndex((p) => (n -= p.weight) < 0);
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const name = clip(body?.name, 100);
  const email = clip(body?.email, 200);
  const meaning = clip(body?.meaning, 2000);
  if (clip(body?.website, 10)) return Response.json({ ok: true, index: 3 }); // honeypot: pretend, no prize
  if (!meaning || !name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ ok: false }, { status: 422 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return Response.json({ ok: false, error: "Too many spins. Try again later." }, { status: 429 });

  const index = pick();
  const prize = prizes[index];
  const code = prize.win ? `AW-${Array.from({ length: 6 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[randomInt(32)]).join("")}` : "";

  // Same webhook as the contact form: the team receives every issued code, which is how a code is later verified.
  const msg = { type: "spin", name, email, meaning, prize: prize.label, code };
  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (hook) {
    const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(msg) }).catch(() => null);
    if (!r?.ok) return Response.json({ ok: false, error: "Couldn’t reach us. Try again." }, { status: 502 });
  } else {
    console.log("[spin]", msg);
  }
  return Response.json({ ok: true, index, code });
}
