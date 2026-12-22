import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/** true only after hydration; false on the server and on the first client render */
export const useMounted = () =>
  useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
