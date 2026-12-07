"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SocialLinks } from "@/components/SocialLinks";
import { nav } from "@/lib/data";

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const cur = (href: string) => (path === href ? "page" : undefined);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="nav" data-open={open}>
        <div className="wrap nav-in">
          <Link href="/" className="nav-logo" aria-label="Arrey Waah home" onClick={close}>
            <Image src="/images/brand/wordmark.png" alt="Arrey Waah.com" width={450} height={95} priority />
          </Link>

          <nav className="nav-links" aria-label="Main">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={cur(n.href)}>
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="nav-right">
            <Link href="/contact" className="btn btn-sm nav-cta" onClick={close}>
              Let’s connect
            </Link>
            <button type="button" className="nav-burger" aria-expanded={open} aria-controls="nav-overlay" onClick={() => setOpen((o) => !o)}>
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <div id="nav-overlay" className="nav-overlay" data-lenis-prevent data-open={open} inert={!open}>
        <nav className="nav-big" aria-label="Menu">
          {nav.map((n, i) => (
            <Link key={n.href} href={n.href} aria-current={cur(n.href)} onClick={close} style={{ ["--i" as string]: i }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="nav-foot">
          <Link href="/contact" className="btn" onClick={close}>
            Let’s connect
          </Link>
          <SocialLinks />
        </div>
      </div>
    </>
  );
}
