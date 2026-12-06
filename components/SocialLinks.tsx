import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa6";
import { socials } from "@/lib/data";

const icons = { Instagram: FaInstagram, Facebook: FaFacebookF, YouTube: FaYoutube, LinkedIn: FaLinkedinIn };

/** Icon-only social buttons (the label is the accessible name); `labeled` shows the label and an arrow as a row. */
export function SocialLinks({ className = "", labeled = false }: { className?: string; labeled?: boolean }) {
  return (
    <ul className={`soc ${className}`}>
      {socials.map((s) => {
        const Icon = icons[s.label];
        return (
          <li key={s.label}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
              <Icon aria-hidden />
              {labeled && (
                <>
                  <span>{s.label}</span>
                  <span aria-hidden className="soc-go">↗</span>
                </>
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
