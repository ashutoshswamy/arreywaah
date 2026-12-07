const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) return Response.json({ ok: false }, { status: 400 });
  if (clip(body.website, 10)) return Response.json({ ok: true }); // honeypot: pretend success

  const msg = {
    name: clip(body.name, 100),
    email: clip(body.email, 200),
    phone: clip(body.phone, 30),
    brand: clip(body.brand, 300),
    personality: clip(body.personality, 120),
    audience: clip(body.audience, 300),
    services: clip(body.services, 300),
    goal: clip(body.goal, 50),
    inspiration: clip(body.inspiration, 400),
    budget: clip(body.budget, 50),
    timeline: clip(body.timeline, 50),
    story: clip(body.story, 2000),
    source: clip(body.source, 50),
  };
  if (!msg.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(msg.email)) {
    return Response.json({ ok: false }, { status: 422 });
  }

  // CONTACT_WEBHOOK_URL: any endpoint that accepts JSON (Formspree, Slack, Zapier...). Unset = log only.
  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (hook) {
    const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(msg) });
    if (!r.ok) return Response.json({ ok: false }, { status: 502 });
  } else {
    console.log("[contact]", msg);
  }
  return Response.json({ ok: true });
}
