import type { Metadata } from "next";
import { CTA } from "@/components/CTA";
import { PageHeader } from "@/components/PageHeader";
import { ServiceList } from "@/components/ServiceList";

export const metadata: Metadata = { title: "Services" };

export default function Services() {
  return (
    <>
      <PageHeader title="Services">Five ways to make your brand impossible to scroll past. Here is how we do it.</PageHeader>
      <section className="wrap" style={{ paddingBottom: "clamp(80px, 11vw, 160px)" }}>
        <ServiceList />
      </section>
      <CTA owl={false} />
    </>
  );
}
