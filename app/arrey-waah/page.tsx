import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SpinWheel } from "@/components/SpinWheel";

export const metadata: Metadata = { title: "What Arrey Waah means" };

export default function ArreyWaah() {
  return (
    <>
      <PageHeader
        title={
          <>
            What’s your <span className="y">Arrey Waah</span> moment?
          </>
        }
      >
        That little gasp when something just works. Tell us what it means to you and spin the wheel for a discount.
      </PageHeader>
      <section className="wrap" style={{ paddingBottom: "clamp(80px, 11vw, 160px)" }}>
        <SpinWheel />
      </section>
    </>
  );
}
