import Link from "next/link";
import type { ReactNode } from "react";

// bold, `code`, [label](url), bare https URL, *italic*, or a bare site path like /contact
const INLINE = /(\*\*[^*\n]+\*\*|`[^`\n]+`|\[[^\]\n]+\]\([^)\s]+\)|https?:\/\/[^\s)]+|\*[^*\s][^*\n]*\*|(?<![\w/])\/(?:services|our-work|about|contact)\b)/g;

/** Only same-site paths and https links become links; anything else (javascript:, data:, ...) stays plain text. */
function link(href: string, label: ReactNode, key: number) {
  if (href.startsWith("/")) return <Link key={key} href={href}>{label}</Link>;
  if (/^https:\/\//i.test(href)) return <a key={key} href={href} target="_blank" rel="noopener noreferrer">{label}</a>;
  return <span key={key}>{label}</span>;
}

function inline(text: string): ReactNode[] {
  return text.split(INLINE).map((t, i) => {
    if (i % 2 === 0) return t;
    if (t.startsWith("**")) return <strong key={i}>{inline(t.slice(2, -2))}</strong>; // recurse so **/contact** still links
    if (t.startsWith("`")) return <code key={i}>{t.slice(1, -1)}</code>;
    if (t.startsWith("[")) {
      const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(t)!;
      return link(m[2], m[1], i);
    }
    if (t.startsWith("*")) return <em key={i}>{inline(t.slice(1, -1))}</em>;
    const url = /^https?:/.test(t) ? t.replace(/[.,;:!?]+$/, "") : t; // keep sentence punctuation out of the link
    return (
      <span key={i}>
        {link(url, url.replace(/^https:\/\/(www\.)?/, ""), 0)}
        {t.slice(url.length)}
      </span>
    );
  });
}

const LIST = /^\s*(?:[-*•]|\d+[.)])\s+(.*)$/;

/** Small, dependency-free Markdown for chat replies: paragraphs, bullet/numbered lists, headings (as bold), and the inline forms above. Never injects raw HTML. */
export function Markdown({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let para: string[] = [];
  let items: string[] = [];
  const flushPara = () => {
    if (!para.length) return;
    out.push(
      <p key={out.length}>
        {para.map((l, i) => (
          <span key={i}>
            {i > 0 && <br />}
            {inline(l)}
          </span>
        ))}
      </p>,
    );
    para = [];
  };
  const flushList = () => {
    if (!items.length) return;
    out.push(
      <ul key={out.length}>
        {items.map((l, i) => (
          <li key={i}>{inline(l)}</li>
        ))}
      </ul>,
    );
    items = [];
  };
  for (const raw of text.split("\n")) {
    const line = raw.trimEnd();
    const li = LIST.exec(line);
    const h = /^#{1,6}\s+(.*)$/.exec(line);
    if (li) {
      flushPara();
      items.push(li[1]);
    } else if (h) {
      flushPara();
      flushList();
      out.push(<p key={out.length}><strong>{inline(h[1])}</strong></p>);
    } else if (!line.trim()) {
      flushPara();
      flushList();
    } else {
      flushList();
      para.push(line.trim());
    }
  }
  flushPara();
  flushList();
  return <>{out}</>;
}
