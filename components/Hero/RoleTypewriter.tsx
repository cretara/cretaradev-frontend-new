"use client";

import { useState } from "react";
import { PAUSE_LABEL, roles } from "@/components/Hero/RoleTypewriter.constants";
import { useTypewriter } from "@/components/Hero/RoleTypewriter.utils";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * The hero heading: types and erases each role in order, looping until paused.
 * The full list stays in the DOM as screen-reader text; the visible copy is
 * aria-hidden. With reduced motion the roles are shown statically, by CSS until
 * hydration so the first paint never animates.
 */
const RoleTypewriter = () => {
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduced = usePrefersReducedMotion();
  const still = paused || hovered;
  const typed = useTypewriter(still || reduced);

  return (
    <div className="mt-6">
      <h1 className="max-w-6xl text-display">
        <span className="sr-only">{roles.join(", ")}</span>
        <span
          aria-hidden="true"
          data-testid="role-typewriter"
          className="block min-h-[2em] sm:min-h-[1em]"
          // Mouse only: a tap would leave the text frozen until the next tap elsewhere
          onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
          onPointerLeave={() => setHovered(false)}
        >
          <span className="hidden motion-reduce:inline">{roles.join(" · ")}</span>
          {!reduced && (
            <span className="motion-reduce:hidden">
              {typed}
              <span
                className={`ml-1 inline-block h-[0.85em] w-[0.08em] translate-y-[0.08em] bg-current ${
                  still ? "" : "animate-pulse"
                }`}
              />
            </span>
          )}
        </span>
      </h1>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        data-testid="role-typewriter-toggle"
        aria-label={PAUSE_LABEL}
        aria-pressed={paused}
        className="mt-3 flex size-11 cursor-pointer items-center justify-center rounded-full border border-line-strong text-muted hover:border-probe hover:text-ink motion-reduce:hidden"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M7 4l13 8-13 8z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}
        </svg>
      </button>
    </div>
  );
};

export default RoleTypewriter;
