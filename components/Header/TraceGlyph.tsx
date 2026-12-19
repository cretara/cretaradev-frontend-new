import { useId } from "react";

/** The cretara.dev mark: a short rising trace (server component, passed to Header) */
const TraceGlyph = () => {
  // useId makes the gradient id unique per instance, so a second glyph can't capture the first's fill
  const gradientId = `glyph-trace-${useId().replaceAll(/\W/g, "")}`;
  return (
    <svg width="22" height="14" viewBox="0 0 22 14" fill="none" aria-hidden="true">
      <path
        d="M1 12H6C7.5 12 7.5 2 9 2H13C14.5 2 14.5 7 16 7H21"
        stroke={`url(#${gradientId})`}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id={gradientId} x1="1" y1="0" x2="21" y2="0" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: "var(--trace)" }} />
          <stop offset="1" style={{ stopColor: "var(--signal)" }} />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default TraceGlyph;
