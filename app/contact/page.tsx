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
      <section className="wrap" style={{ paddingBottom: "clamp(80px, 11vw, 160px)" }}>
        <ScrollTilt>
        <div className="contact">
          <ContactForm />
          <aside className="soc-side">
            <h2 className="display d-md">Find us</h2>
            <SocialLinks className="soc-rows" labeled />
          </aside>
        </div>
        </ScrollTilt>
      </section>
    </>
  );
}
