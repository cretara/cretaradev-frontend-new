import Link from "next/link";
import GitHubIcon from "@/components/Common/GitHubIcon";
import LinkedInIcon from "@/components/Common/LinkedInIcon";
import { SOCIAL_LINK_CLASS as socialLinkClass } from "@/components/Hero/Hero.constants";
import { getContactHref } from "@/components/Hero/Hero.utils";

/** The hero's calls to action and its two profile icons */
const HeroActions = () => (
  <div className="mt-9 flex flex-wrap items-center gap-3">
    <Link href="/#experience" className="btn-solid">
      See the work
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
           strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </Link>
    <Link href="/#contact" className="btn-ghost">
      Get in touch
    </Link>
    <Link
      href={getContactHref("GitHub")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub profile"
      className={`ml-2 ${socialLinkClass}`}
    >
      <GitHubIcon className="h-7 w-7" />
    </Link>
    <Link
      href={getContactHref("LinkedIn")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn profile"
      className={socialLinkClass}
    >
      <LinkedInIcon className="h-7 w-7" />
    </Link>
  </div>
);

export default HeroActions;
