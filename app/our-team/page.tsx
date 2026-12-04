import type { Metadata } from "next";
import { CTA } from "@/components/CTA";
import { ScrollTilt } from "@/components/ui/container-scroll-animation";
import { PageHeader } from "@/components/PageHeader";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import { team } from "@/lib/data";

export const metadata: Metadata = { title: "Our Team" };

const tones = ["red", "yellow", "ink", "yellow", "red"] as const;

export default function OurTeam() {
  return (
    <>
      <PageHeader title="Our team">{team.intro}</PageHeader>
      <section className="wrap" style={{ paddingBottom: "clamp(64px, 9vw, 120px)" }}>
        <ScrollTilt>
        <ul className="crew">
          {team.members.map((m, i) => (
            <li key={m.name} className={`crew-card crew-${tones[i % tones.length]} reveal`}>
              <ProfilePhoto member={m} sizes={i === 0 ? "(min-width: 900px) 50vw, 100vw" : "(min-width: 900px) 25vw, 100vw"} />
              <div className="crew-info">
                <h2 className="display crew-name">{m.name}</h2>
                <p className="crew-role">{m.role}</p>
              </div>
            </li>
          ))}
        </ul>
        </ScrollTilt>
      </section>
      <CTA owl={false} />
    </>
  );
}
