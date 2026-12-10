import Link from "next/link";
import { LangWord } from "@/components/LangWord";
import { SocialLinks } from "@/components/SocialLinks";
import { company, nav, services } from "@/lib/data";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <LangWord />
        </div>

        <div className="foot-grid">
          <div className="foot-brand">
            <p className="foot-title">{company.name}</p>
            <p className="muted">Brand ko next level pe le jaana hai? Let’s connect!</p>
            <Link href="/contact" className="btn btn-sm">
              Let’s connect
            </Link>
          </div>

          <nav aria-label="Explore" className="foot-col">
            <p className="foot-title">Explore</p>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Services" className="foot-col">
            <p className="foot-title">Services</p>
            <ul>
              {services.map((s) => (
                <li key={s.name}>
                  <Link href="/services">{s.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="foot-col">
            <p className="foot-title">Follow us</p>
            <SocialLinks />
            <a className="foot-map" href={company.mapUrl} target="_blank" rel="noopener noreferrer">
              Find us on Maps
            </a>
          </div>
        </div>

        <div className="foot-base">
          <p className="muted">© {company.name}. All rights reserved.</p>
          <p className="muted">Made by Anahat Entertainment, Pune</p>
        </div>
      </div>
    </footer>
  );
}
