import Link from "next/link";
import SectionLabel from "@/components/Common/SectionLabel";
import {
  CONTACT_SECTION_INDEX,
  CONTACT_SECTION_LABEL,
  contactLinks,
} from "@/components/Contact/Contact.constants";
import { getContactButtonClass } from "@/components/Contact/Contact.utils";
import { toTestId } from "@/lib/testId";

const Contact = () => {
  return (
    <section id="contact" className="pt-40 pb-30">
      <SectionLabel index={CONTACT_SECTION_INDEX} label={CONTACT_SECTION_LABEL} />
      <h2 className="mt-4 max-w-5xl text-closing">Let’s build something that lasts.</h2>
      <p className="mt-6 max-w-2xl text-xl leading-8 text-muted">
        I&apos;m always interested in discussing new opportunities, innovative
        projects or potential collaborations. Get in touch.
      </p>
      <ul className="mt-10 flex flex-wrap gap-3">
        {contactLinks.map((link, index) => (
          <li key={link.name}>
            <Link
              href={link.href}
              data-testid={`contact-link-${toTestId(link.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={getContactButtonClass(index)}
            >
              {link.name}
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Contact;
