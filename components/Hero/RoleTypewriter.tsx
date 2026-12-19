"use client";

import { roles } from "@/components/Hero/RoleTypewriter.constants";
import { usePrefersReducedMotion, useTypewriter } from "@/components/Hero/RoleTypewriter.utils";

/**
 * Types and erases each role in order, looping. The full list stays in the DOM
 * as screen-reader text; the animated copy is aria-hidden. With reduced motion
 * the roles are shown statically instead of animating.
 */
const RoleTypewriter = () => {
  const reduced = usePrefersReducedMotion();
  const typed = useTypewriter(reduced);

  return (
    <>
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden="true" data-testid="role-typewriter" className="block min-h-[2em] sm:min-h-[1em]">
        {reduced ? (
          roles.join(" · ")
        ) : (
          <>
            {typed}
            <span className="ml-1 inline-block h-[0.85em] w-[0.08em] translate-y-[0.08em] animate-pulse bg-current" />
          </>
        )}
      </span>
    </>
  );
};

export default RoleTypewriter;
