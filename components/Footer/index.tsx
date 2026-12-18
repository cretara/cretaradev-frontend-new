import Link from "next/link";

const socialLinks = [
  { id: "github", name: "GitHub", href: "https://github.com/cretara" },
  { id: "linkedin", name: "LinkedIn", href: "https://www.linkedin.com/in/pier-daniele-cretara" },
  { id: "x", name: "X", href: "https://x.com/cretaradev" },
];

const Footer = () => {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5 font-mono text-xs text-faint">
        <p>© {new Date().getFullYear()} Pier Daniele Cretara</p>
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
        <p className="flex items-center gap-2">
          cretara.dev · built with Next.js
          <span aria-hidden="true" className="h-3.5 w-1.75 bg-signal" />
        </p>
      </div>
    </footer>
  );
};

export default Footer;
