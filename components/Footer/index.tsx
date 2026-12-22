import Link from "next/link";
import { FOOTER_OWNER, socialLinks } from "@/components/Footer/Footer.constants";

const Footer = () => {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5 font-mono text-xs text-faint">
        <p>© {new Date().getFullYear()} {FOOTER_OWNER}</p>
        <ul className="flex flex-wrap items-center gap-1">
          {socialLinks.map((link) => (
            <li key={link.id}>
              <Link
                href={link.href}
                data-testid={`social-link-${link.id}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.name} profile`}
                className="flex min-h-11 items-center px-3 hover:text-ink"
              >
                {link.name} ↗
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
