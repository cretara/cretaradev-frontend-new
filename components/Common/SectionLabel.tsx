type SectionLabelProps = {
  /** Two-digit section number, shown as §01 */
  index: string;
  label: string;
  /** "start" fills the node with the trace colour (the hero), "live" makes it glow */
  tone?: "default" | "start" | "live";
};

const nodeTone = {
  default: "",
  start: "node-start",
  live: "node-live",
} as const;

/**
 * The section's kicker: §0n, a short rule and its name, with a node on the
 * page spine to its left.
 */
const SectionLabel = ({ index, label, tone = "default" }: SectionLabelProps) => (
  <p className="label-mono relative flex items-center gap-3 text-muted">
    <span aria-hidden="true" className={`node ${nodeTone[tone]}`} />
    <span>§{index}</span>
    <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
    <span>{label}</span>
  </p>
);

export default SectionLabel;
