import Link from "next/link"

export function Hero() {
  return (
    <section className="hero2">
      <div>
        <h1 className="display hero2-title">
          Ads, films and campaigns that make people say <em>Arrey Waah.</em>
        </h1>
        <p className="hero2-sub">
          You bring the spark of an idea. We sculpt it into ad films, corporate films, creative content, videos, reels and more that people can’t stop watching.
        </p>
        <div className="hero2-cta">
          <Link href="/contact" className="btn">Get in touch →</Link>
          <Link href="/our-work" className="btn btn-ghost">See our work</Link>
        </div>
      </div>
      {/* ponytail: hero visual */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero2-art" src="/images/hero/hero.svg" alt="" draggable={false} />
    </section>
  )
}
