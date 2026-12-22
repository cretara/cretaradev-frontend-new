import Image from "next/image";
import Link from "next/link";
import { formatBadgeTitle, padIndex } from "@/components/Credentials/Credentials.utils";
import { toTestId } from "@/lib/testId";
import type { Credential } from "@/types/credential";

type BadgeRowProps = {
  credential: Credential;
  /** 1-based place in the badge list */
  order: number;
  /** 1-based place among all credential cards */
  position: number;
};

/** One training badge: a numbered row linking to its Credly page */
const BadgeRow = ({ credential, order, position }: BadgeRowProps) => (
  <li data-testid={`credential-card-${position}`} className="border-b border-line">
    <Link
      href={credential.linkHref}
      data-testid={`credential-link-${toTestId(credential.title)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-h-14 items-center gap-4 py-2"
    >
      <span className="w-5 font-mono text-xs text-faint">{padIndex(order)}</span>
      <Image
        src={credential.iconSrc}
        alt=""
        width={32}
        height={32}
        className="size-8 shrink-0 object-contain"
      />
      <span className="flex-1 group-hover:text-signal">
        {formatBadgeTitle(credential.title)}
        <span className="sr-only"> training badge</span>
      </span>
      <span aria-hidden="true" className="font-mono text-xs text-faint">
        ↗
      </span>
    </Link>
  </li>
);

export default BadgeRow;
