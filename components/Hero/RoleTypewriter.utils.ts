import { useEffect, useState } from "react";
import {
  DELETE_MS,
  GAP_MS,
  HOLD_MS,
  roles,
  TYPE_MS,
} from "@/components/Hero/RoleTypewriter.constants";

type TypewriterState = { roleIndex: number; length: number; deleting: boolean };

/** The next state of the typewriter and how long to wait before moving to it */
const getNextStep = ({ roleIndex, length, deleting }: TypewriterState) => {
  const role = roles[roleIndex];
  if (!deleting && length < role.length) {
    return { delay: TYPE_MS, next: { roleIndex, length: length + 1, deleting } };
  }
  if (!deleting) {
    return { delay: HOLD_MS, next: { roleIndex, length, deleting: true } };
  }
  if (length > 0) {
    return { delay: DELETE_MS, next: { roleIndex, length: length - 1, deleting } };
  }
  return { delay: GAP_MS, next: { roleIndex: (roleIndex + 1) % roles.length, length, deleting: false } };
};

export const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return reduced;
};

/** The role being typed, as the part of it typed so far; frozen while `paused` */
export const useTypewriter = (paused: boolean) => {
  const [state, setState] = useState<TypewriterState>({ roleIndex: 0, length: 0, deleting: false });

  useEffect(() => {
    if (paused) return;
    const { delay, next } = getNextStep(state);
    const timer = window.setTimeout(() => setState(next), delay);
    return () => window.clearTimeout(timer);
  }, [paused, state]);

  return roles[state.roleIndex].slice(0, state.length);
};
