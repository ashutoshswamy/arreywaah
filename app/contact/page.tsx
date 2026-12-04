import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ScrollTilt } from "@/components/ui/container-scroll-animation";
import { PageHeader } from "@/components/PageHeader";
import { SocialLinks } from "@/components/SocialLinks";
import { company } from "@/lib/data";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHeader
       
        title={
          <>
            Let’s <span className="y">connect</span>
          </>
        }
      >
        {company.cta}
      </PageHeader>
      <section className="wrap" style={{ paddingBottom: "clamp(64px, 9vw, 120px)" }}>
        <ScrollTilt>
        <div className="contact">
          <ContactForm />
          <SocialLinks className="soc-lg" />
        </div>
        </ScrollTilt>
      </section>
    </>
  );
}
