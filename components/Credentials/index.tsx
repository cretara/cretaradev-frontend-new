import Image from "next/image";
import Link from "next/link";
import SectionLabel from "@/components/Common/SectionLabel";
import { credentials } from "@/components/Credentials/data";
import { toTestId } from "@/lib/testId";

/** Certifications carry a date; training badges do not */
const certifications = credentials.filter((credential) => credential.date);
const badges = credentials.filter((credential) => !credential.date);

const BADGE_SUFFIX = " - Training Badge";

const Credentials = () => {
  return (
    <section id="credentials" data-testid="credentials-section" className="pt-40">
      <SectionLabel index="05" label="Credentials" />
      <h2 className="mt-4 max-w-4xl text-headline">Always in training.</h2>
      <p className="mt-6 max-w-2xl text-body text-muted">
        Showcasing my professional achievements and certifications.
      </p>

      <div className="mt-14 grid gap-x-16 gap-y-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col gap-4">
          {certifications.map((credential, index) => (
            <article
              key={credential.linkHref}
              data-testid={`credential-card-${index + 1}`}
              className="panel panel-probe rounded-card p-7"
            >
              <div className="flex items-start justify-between gap-6">
                <p className="label-mono text-signal">Certification · {credential.date}</p>
                <Image
                  src={credential.iconSrc}
                  alt=""
                  width={72}
                  height={72}
                  className="size-18 shrink-0 object-contain"
                />
              </div>
              <h3 className="mt-3 text-3xl leading-tight font-semibold tracking-tight">
                {credential.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">Issued by {credential.description}</p>
              <Link
                href={credential.linkHref}
                data-testid={`credential-link-${toTestId(credential.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost mt-6 min-h-11 px-5 text-sm"
              >
                View credential<span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>

        <div>
          <p className="label-mono flex justify-between border-b border-line pb-3 text-faint">
            <span>AWS training badges</span>
            <span>{badges.length}</span>
          </p>
          <ol>
            {badges.map((credential, index) => (
              <li
                key={credential.linkHref}
                data-testid={`credential-card-${certifications.length + index + 1}`}
                className="border-b border-line"
              >
                <Link
                  href={credential.linkHref}
                  data-testid={`credential-link-${toTestId(credential.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-14 items-center gap-4 py-2"
                >
                  <span className="w-5 font-mono text-xs text-faint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Image
                    src={credential.iconSrc}
                    alt=""
                    width={32}
                    height={32}
                    className="size-8 shrink-0 object-contain"
                  />
                  <span className="flex-1 group-hover:text-signal">
                    {credential.title.replace(BADGE_SUFFIX, "")}
                    <span className="sr-only"> training badge</span>
                  </span>
                  <span aria-hidden="true" className="font-mono text-xs text-faint">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Credentials;
