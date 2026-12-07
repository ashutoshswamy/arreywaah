import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ScrollTilt } from "@/components/ui/container-scroll-animation";
import { PageHeader } from "@/components/PageHeader";
import { SocialLinks } from "@/components/SocialLinks";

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
        Ready to elevate your brand? Drop us a message, send a carrier pigeon, or do the funky pigeon dance: we are all ears. Let the creative rendezvous begin!
      </PageHeader>
      <section className="wrap" style={{ paddingBottom: "clamp(80px, 11vw, 160px)" }}>
        <ScrollTilt>
        <div className="contact">
          <ContactForm />
        </div>
        <aside className="soc-side" style={{ marginTop: "clamp(48px, 7vw, 96px)" }}>
          <h2 className="display d-md">Find us</h2>
          <SocialLinks className="soc-rows" labeled />
        </aside>
        </ScrollTilt>
      </section>
    </>
  );
}
