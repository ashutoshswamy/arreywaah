import { company, founder, nav, services, socials, work } from "@/lib/data";

/** One fact block per topic. The chatbot's prompt and its offline fallback both read these, so they can't drift from the site. */
const blocks: { keys: string[]; text: string; brief?: string }[] = [
  {
    keys: ["about", "who are you", "company", "arrey", "waah", "story", "studio", "agency", "what do you do"],
    text: `${company.name} is a creative studio. ${company.intro.join(" ")} ${company.about}`,
    brief: `**${company.name}** is a creative studio. ${company.intro[0]} ${company.intro[1]}`,
  },
  {
    keys: ["founder", "owner", "head", "ceo", "prasad", "team", "who runs", "who is"],
    text: `The founder is **${founder.name}**, ${founder.role}.`,
  },
  {
    keys: ["service", "offer", "make", "ad", "film", "video", "reel", "campaign", "social", "mobile", "content", "animation", "photo", "audio", "b2b"],
    text: `Services:\n${services.map((s) => `- **${s.name}**: ${s.body} Includes: ${s.includes.join(", ")}.`).join("\n")}`,
    brief: `We offer:\n${services.map((s) => `- **${s.name}**: ${s.short}`).join("\n")}\n\nDetails on /services.`,
  },
  {
    keys: ["work", "portfolio", "project", "client", "example", "trailer", "music", "garnet", "shemaroo", "ganu"],
    text: `${work.intro} Projects:\n${work.items.map((w) => `- ${w.title} (${w.kind})`).join("\n")}\nMore on Instagram: ${work.profiles.arreywaah.url} and ${work.profiles.garnet.url}.`,
    brief: `A few of our projects:\n${work.items.slice(0, 4).map((w) => `- **${w.title}** (${w.kind})`).join("\n")}\n\nSee all of it on /our-work.`,
  },
  {
    keys: ["contact", "reach", "touch", "hire", "quote", "price", "pricing", "cost", "budget", "email", "phone", "call", "book", "start", "connect", "location", "address", "where", "map", "office", "social", "instagram", "youtube", "facebook", "linkedin"],
    text: `To start a project, fill the short brand questionnaire at /contact (name, brand, vibe, audience, what you need, goal, budget, timeline, email); it opens WhatsApp with your answers ready to send. The site publishes no price list, so pricing is discussed after that. Socials: ${socials.map((s) => `[${s.label}](${s.url})`).join(", ")}. [Find us on Google Maps](${company.mapUrl}).`,
  },
  {
    keys: ["page", "site", "navigate", "menu", "home"],
    text: `Pages: / (home), ${nav.map((n) => `${n.href} (${n.label})`).join(", ")}, /contact.`,
  },
];

export const knowledge = blocks.map((b) => b.text).join("\n\n");

export const systemPrompt = `You are Owl, the red owl mascot of ${company.name}'s website. You answer questions about the company, its services, work, founder, how to get in touch, and the site itself. Be warm, playful and brief (under 80 words). Answer in English, with an occasional light Hinglish touch like "Arrey waah!". Use ONLY the facts below. If the answer isn't there, say you're not sure and point to /contact. Never invent prices, addresses, phone numbers, emails, clients or dates. Politely decline unrelated topics.

Format replies in light Markdown: **bold** for key terms, short "-" bullet lists when listing, links as [label](https://...) or a site path like /contact. No headings, no tables, no HTML.

SITE FACTS
${knowledge}`;

/** Offline answer: the best-matching fact block, or a nudge. Used when no API key is configured or the model call fails. */
export function fallbackAnswer(q: string): string {
  const t = q.toLowerCase();
  let best: { n: number; text: string; brief?: string } = { n: 0, text: "" };
  for (const b of blocks) {
    const n = b.keys.filter((k) => t.includes(k)).length;
    if (n > best.n) best = { n, text: b.text, brief: b.brief };
  }
  if (!best.n) return "Hoot! I can tell you about our **services**, our **work**, the **founder**, or how to reach us. Try one of those, or head to /contact.";
  return best.brief ?? best.text;
}
