import Link from "next/link";

/** Closing call to action, shared by every page: a dark sticker card with the owl on a yellow disc. */
export function CTA() {
  return (
    <section className="section cta">
      <div className="wrap">
        <div className="panel cta-card reveal">
          <div className="cta-copy">
            <h2 className="display cta-h">
              Brand ko next level pe <em>le jaana hai?</em>
            </h2>
            <p className="cta-p">Drop us a message, send a carrier pigeon, or do the funky pigeon dance. We are all ears.</p>
            <div>
              <Link href="/contact" className="btn">
                Let’s connect →
              </Link>
            </div>
          </div>
          <div className="cta-art" aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/owl/presenting.svg" alt="" width={600} height={500} draggable={false} />
          </div>
        </div>
      </div>
    </section>
  );
}
