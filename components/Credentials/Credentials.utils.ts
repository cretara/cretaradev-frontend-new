import { BADGE_SUFFIX } from "@/components/Credentials/Credentials.constants";
import type { Credential } from "@/types/credential";

/** Certifications carry a date; training badges do not */
export const splitCredentials = (credentials: Credential[]) => ({
  certifications: credentials.filter((credential) => credential.date),
  badges: credentials.filter((credential) => !credential.date),
});

export const formatBadgeTitle = (title: string) => title.replace(BADGE_SUFFIX, "");

/** "1" -> "01" */
export const padIndex = (index: number) => String(index).padStart(2, "0");
