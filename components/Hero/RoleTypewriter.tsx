"use client";

import { useEffect, useState } from "react";

export const roles = [
  "AI Engineer",
  "Tech Lead",
  "Cloud Architect",
  "Full Stack Engineer",
  "Open Source Advocate",
  "Husband",
  "Father",
] as const;

const TYPE_MS = 85;
const DELETE_MS = 45;
const HOLD_MS = 1400;
const GAP_MS = 350;

/**
 * Types and erases each role in order, looping. The full list stays in the DOM
 * as screen-reader text; the animated copy is aria-hidden. With reduced motion
 * the roles are shown statically instead of animating.
 */
const RoleTypewriter = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const role = roles[roleIndex];
    let delay: number;
    let next: () => void;

    if (!deleting && length < role.length) {
      delay = TYPE_MS;
      next = () => setLength(length + 1);
    } else if (!deleting) {
      delay = HOLD_MS;
      next = () => setDeleting(true);
    } else if (length > 0) {
      delay = DELETE_MS;
      next = () => setLength(length - 1);
    } else {
      delay = GAP_MS;
      next = () => {
        setDeleting(false);
        setRoleIndex((roleIndex + 1) % roles.length);
      };
    }

    const timer = window.setTimeout(next, delay);
    return () => window.clearTimeout(timer);
  }, [reduced, roleIndex, length, deleting]);

  return (
    <>
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden="true" data-testid="role-typewriter" className="block min-h-[2em] sm:min-h-[1em]">
        {reduced ? (
          roles.join(" · ")
        ) : (
          <>
            {roles[roleIndex].slice(0, length)}
            <span className="ml-1 inline-block h-[0.85em] w-[0.08em] translate-y-[0.08em] animate-pulse bg-current" />
          </>
        )}
      </span>
    </>
  );
};

export default RoleTypewriter;
