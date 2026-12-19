import { contactLinks } from "@/components/Contact/Contact.constants";
import { toTestId } from "@/lib/testId";
import type { SocialLink } from "@/types/social-link";

/** The footer lists the same profiles as the contact section */
export const socialLinks: SocialLink[] = contactLinks.map((link) => ({ ...link, id: toTestId(link.name) }));

export const FOOTER_OWNER = "Pier Daniele Cretara";
