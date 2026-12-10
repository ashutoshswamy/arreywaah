import Link from "next/link";

// Root not-found: Next renders it, inside the root layout, for every unmatched URL.
export default function NotFound() {
  return (
    <section className="nf">
      <div className="nf-in">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/owl/investigating.svg" alt="" draggable={false} />
        <p className="tag">404</p>
        <h1 className="display d-md">Arrey… yeh page kahan gaya?</h1>
        <p className="lead">We looked everywhere. This page doesn’t exist, or it moved.</p>
        <div className="nf-cta">
          <Link href="/" className="btn">Take me home →</Link>
          <Link href="/our-work" className="btn btn-ghost">See our work</Link>
        </div>
      </div>
    </section>
  );
}
