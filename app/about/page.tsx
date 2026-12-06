import type { Metadata } from "next";
import { CTA } from "@/components/CTA";
import { PageHeader } from "@/components/PageHeader";
import { ScrollTilt } from "@/components/ui/container-scroll-animation";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import { company, founder } from "@/lib/data";

export const metadata: Metadata = { title: "About Us" };

const [, origin, statement, invite] = company.about.split(/(?<=[.!])\s+/);

export default function About() {
  return (
    <>
      <PageHeader title="About us">{statement}</PageHeader>

      <section className="wrap" style={{ paddingBottom: "clamp(80px, 11vw, 160px)" }}>
        <ScrollTilt>
        <div className="ab-bento">
          <div className="panel panel-red ab-tile ab-a reveal">
            <p className="ab-tag">What drives us</p>
            <p className="ab-big">{company.intro[0]}</p>
          </div>
          <div className="panel panel-ink ab-tile ab-photo ab-b reveal">
            <ProfilePhoto member={founder} sizes="(min-width: 900px) 40vw, 100vw" />
            <div className="ab-photo-info">
              <p className="ab-tag">Founder</p>
              <h2 className="display">{founder.name}</h2>
              <p>{founder.role}</p>
            </div>
          </div>
          <div className="panel panel-ink ab-tile ab-c reveal">
            <p className="ab-tag">Our approach</p>
            <p className="ab-mid">{company.intro[1]}</p>
          </div>
          <div className="panel panel-yellow ab-tile ab-d reveal">
            <p className="ab-tag">Our magic</p>
            <p className="ab-mid">{company.intro[2]}</p>
          </div>
          <div className="panel panel-ink ab-tile ab-e reveal">
            <p className="ab-tag">Our story</p>
            <p className="lead">{origin}</p>
            <p className="lead">{invite}</p>
          </div>
          <div className="panel panel-red ab-tile ab-f reveal">
            <h2 className="display d-md">Our location</h2>
            <a className="btn" href={company.mapUrl} target="_blank" rel="noopener noreferrer">Open in Maps</a>
          </div>
        </div>
        </ScrollTilt>
      </section>
      <CTA owl={false} />
    </>
  );
}
