import type { Metadata } from "next";
import { CTA } from "@/components/CTA";
import { ScrollTilt } from "@/components/ui/container-scroll-animation";
import { PageHeader } from "@/components/PageHeader";
import { company } from "@/lib/data";

export const metadata: Metadata = { title: "About Us" };

const sentences = company.about.split(/(?<=[.!])\s+/);
const [greeting, origin, statement, invite] = sentences;
const tones = ["panel-red", "panel-yellow", "panel-ink"] as const;

export default function About() {
  return (
    <>
      <PageHeader title="About us">{greeting}</PageHeader>

      <section className="wrap" style={{ paddingBottom: "clamp(56px, 8vw, 104px)" }}>
        <ScrollTilt>
        <div className="ab-page">
          {company.intro.map((t, i) => (
            <p key={t} className={`panel ${tones[i]} ab-panel ab-p${i + 1} reveal`}>
              {t}
            </p>
          ))}
        </div>
        </ScrollTilt>
      </section>

      <section className="wrap" style={{ paddingBottom: "clamp(64px, 9vw, 120px)" }}>
        <ScrollTilt>
        <p className="display ab-statement reveal">{statement}</p>
        <div className="ab-cols">
          <p className="lead">{origin}</p>
          <p className="lead">{invite}</p>
        </div>
        </ScrollTilt>
      </section>

      <section className="wrap" style={{ paddingBottom: "clamp(64px, 9vw, 120px)" }}>
        <ScrollTilt>
        <div className="panel panel-ink ab-loc reveal">
          <h2 className="display d-lg">Our location</h2>
          <a className="btn" href={company.mapUrl} target="_blank" rel="noopener noreferrer">
            Open in Maps
          </a>
        </div>
        </ScrollTilt>
      </section>
      <CTA owl={false} />
    </>
  );
}
