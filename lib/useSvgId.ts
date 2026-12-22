import { useId } from "react";

/** A valid, per-instance SVG id, so two copies of one graphic never share a gradient or filter */
export const useSvgId = (prefix: string) => `${prefix}-${useId().replaceAll(/\W/g, "")}`;
