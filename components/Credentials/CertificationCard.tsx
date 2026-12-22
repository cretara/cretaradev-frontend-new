import Image from "next/image";
import Link from "next/link";
import { toTestId } from "@/lib/testId";
import type { Credential } from "@/types/credential";

type CertificationCardProps = { credential: Credential; position: number };

/** A dated certification with its badge and a link to the issuer's page */
const CertificationCard = ({ credential, position }: CertificationCardProps) => (
  <article data-testid={`credential-card-${position}`} className="panel panel-probe rounded-card p-7">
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
    <h3 className="mt-3 text-3xl leading-tight font-semibold tracking-tight">{credential.title}</h3>
    <p className="mt-2 text-sm leading-6 text-muted">Issued by {credential.description}</p>
    <Link
      href={credential.linkHref}
      data-testid={`credential-link-${toTestId(credential.title)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View credential: ${credential.title}`}
      className="btn-ghost mt-6 min-h-11 px-5 text-sm"
    >
      View credential<span aria-hidden="true">↗</span>
    </Link>
  </article>
);

export default CertificationCard;
