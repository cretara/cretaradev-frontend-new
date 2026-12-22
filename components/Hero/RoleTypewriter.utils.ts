import { useEffect, useState, useSyncExternalStore } from "react";
import {
  DELETE_MS,
  GAP_MS,
  HOLD_MS,
  REDUCED_MOTION_QUERY,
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

const subscribeToMotionPreference = (onChange: () => void) => {
  const query = globalThis.window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/** False on the server; CSS covers what a reduced-motion user sees until hydration */
export const usePrefersReducedMotion = () =>
  useSyncExternalStore(
    subscribeToMotionPreference,
    () => globalThis.window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );

/**
 * The role being typed, as the part of it typed so far. While `paused` it snaps
 * to the whole role, so a half-typed word never stays on screen.
 */
export const useTypewriter = (paused: boolean) => {
  const [state, setState] = useState<TypewriterState>({ roleIndex: 0, length: 0, deleting: false });

  const role = roles[state.roleIndex];
  // Adjusted during render: the next frame already shows the whole role, and
  // resuming holds it, then erases, without jumping back to the partial word
  if (paused && (state.length < role.length || state.deleting)) {
    setState({ roleIndex: state.roleIndex, length: role.length, deleting: false });
  }

  useEffect(() => {
    if (paused) return;
    const { delay, next } = getNextStep(state);
    const timer = window.setTimeout(() => setState(next), delay);
    return () => window.clearTimeout(timer);
  }, [paused, state]);

  return role.slice(0, state.length);
};
