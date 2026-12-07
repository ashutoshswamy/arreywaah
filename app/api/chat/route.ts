import { fallbackAnswer, systemPrompt } from "@/lib/knowledge";

type Msg = { role: "user" | "assistant"; content: string };

// per-IP sliding window; in-memory, so per server instance (good enough to blunt abuse of a paid API)
const hits = new Map<string, number[]>();
const LIMIT = 20;
const WINDOW = 60_000;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 1000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW)) hits.delete(k);
  return recent.length > LIMIT;
}

function clean(raw: unknown): Msg[] {
  if (!Array.isArray(raw)) return [];
  const out: Msg[] = raw
    .filter((m): m is Msg => !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, 500) }))
    .filter((m) => m.content)
    .slice(-8);
  while (out.length && out[0].role !== "user") out.shift(); // the API needs a user turn first
  return out;
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const messages = clean(body?.messages);
  if (!messages.length || messages[messages.length - 1].role !== "user") return Response.json({ ok: false }, { status: 400 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return Response.json({ reply: "Slow down a little, hoot! Try again in a minute." }, { status: 429 });

  const key = process.env.GROQ_API_KEY;
  if (key) {
    try {
      // Groq's OpenAI-compatible chat endpoint
      const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: process.env.CHAT_MODEL || "openai/gpt-oss-20b",
          reasoning_effort: "low", // gpt-oss is a reasoning model: keep thinking short so the token budget goes to the answer
          max_completion_tokens: 600,
          temperature: 0.6,
          messages: [{ role: "system", content: systemPrompt }, ...messages],
        }),
        signal: AbortSignal.timeout(15_000),
      });
      if (r.ok) {
        const reply = (await r.json())?.choices?.[0]?.message?.content;
        if (typeof reply === "string" && reply.trim()) return Response.json({ reply: reply.trim() });
      }
    } catch {
      // fall through to the offline answer
    }
  }
  return Response.json({ reply: fallbackAnswer(messages[messages.length - 1].content) });
}
