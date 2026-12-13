import { contactLinks } from "@/components/Contact/data";
import { toTestId } from "@/lib/testId";
import Link from "next/link";

const Contact = () => {
  return (
    <section id="contact" className="bg-gray-light py-16 dark:bg-bg-color-dark md:py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto max-w-127.5 text-center">
          <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl md:text-[40px]">
            Let&apos;s Work Together
          </h2>
          <p className="mb-8 text-base font-medium leading-relaxed text-gray-600 dark:text-gray-300">
            I&apos;m always interested in discussing new opportunities,
            innovative projects or potential collaborations. Get in touch.
          </p>
          <ul className="flex flex-wrap justify-center gap-4">
            {contactLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  data-testid={`contact-link-${toTestId(link.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-md border border-gray-200 bg-white px-8 py-3 text-base font-semibold text-gray-900 shadow-one duration-200 hover:border-primary dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Contact;
