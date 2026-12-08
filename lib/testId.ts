/** Normalises a label into a stable `data-testid` suffix, e.g. "Skills & Tools" -> "skills-tools". */
export const toTestId = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
