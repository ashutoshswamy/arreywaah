import type { Metadata } from "next";
import { CTA } from "@/components/CTA";
import { ScrollTilt } from "@/components/ui/container-scroll-animation";
import { PageHeader } from "@/components/PageHeader";
import { work } from "@/lib/data";

export const metadata: Metadata = { title: "Our Work" };

// one tone per poster, in order (7 items)
const tones = ["red", "yellow", "ink", "yellow", "ink", "red", "yellow"] as const;
const clientName = { arreywaah: "Arrey Waah", garnet: "Garnet Interiors & G Art" } as const;

export default function OurWork() {
  return (
    <>
      <PageHeader title="Our work">{work.intro}</PageHeader>
      <section className="wrap" style={{ paddingBottom: "clamp(80px, 11vw, 160px)" }}>
        <ScrollTilt>
        <ul className="posters">
          {work.items.map((w, i) => {
            const profile = work.profiles[w.client];
            return (
              <li key={w.title} className={`poster poster-${tones[i % tones.length]} reveal`}>
                <a href={profile.url} target="_blank" rel="noopener noreferrer" aria-label={`${w.title}: ${profile.label}`}>
                  <span className="poster-top">
                    <span className="tag">{w.kind}</span>
                    <span className="poster-client">{clientName[w.client]}</span>
                  </span>
                  <span className="display poster-title">{w.title}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginTop: 56 }}>
          {Object.values(work.profiles).map((p) => (
            <a key={p.url} className="btn btn-ghost" href={p.url} target="_blank" rel="noopener noreferrer">
              {p.label}
            </a>
          ))}
        </div>
        </ScrollTilt>
      </section>
      <CTA owl={false} />
    </>
  );
}
