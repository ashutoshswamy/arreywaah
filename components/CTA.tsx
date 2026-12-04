import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/data";

/** `tear`: jagged edge on top, for pages whose content above is dark; the home page passes false because red meets red there. */
export function CTA({ owl = true, tear = true }: { owl?: boolean; tear?: boolean }) {
  return (
    <>
      {tear && <div className="tear" aria-hidden style={{ ["--tear" as string]: "var(--red)" }} />}
      <section className="section" style={{ background: "var(--red)", color: "var(--paper)", paddingBlock: "clamp(64px, 9vw, 120px)" }}>
        <div className="wrap" style={{ display: "grid", gap: 40, gridTemplateColumns: "minmax(0,1fr)" }}>
          <div className="reveal" style={{ display: "grid", gap: 28, maxWidth: 900 }}>
            <h2 className="display d-lg">
              Ready to elevate
              <br />
              your brand?
            </h2>
            <p className="lead" style={{ color: "var(--paper)" }}>
              {company.cta}
            </p>
            <div>
              <Link href="/contact" className="btn btn-on-red">
                Let’s connect
              </Link>
            </div>
          </div>
        </div>
        {owl && (
        <Image
          src="/owl.png"
          alt=""
          width={512}
          height={512}
          aria-hidden
          style={{ position: "absolute", right: "-4%", bottom: "-12%", width: "min(46vw, 520px)", height: "auto", opacity: 0.18, pointerEvents: "none", transform: "rotate(10deg)" }}
        />
        )}
      </section>
    </>
  );
}
