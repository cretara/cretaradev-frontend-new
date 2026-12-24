import { useGSAP } from "@gsap/react";
import createGlobe, { type Globe } from "cobe";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import {
  GLOBE_ENTRY,
  GLOBE_ENTRY_START,
  GLOBE_OPTIONS,
  GLOBE_PALETTES,
  LABEL_RADIUS,
  MAP_SAMPLES,
  MAX_PIXEL_RATIO,
  MIN_VISIBLE_DEPTH,
  SMALL_MAP_SAMPLES,
  SMALL_STAGE_PX,
  SPIN_SPEED,
  TURN_SECONDS,
} from "@/components/Skills/SkillsGlobe.constants";
import type { GlobeMotion, GlobePoint } from "@/types/globe.model";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Moves each name to where its point is after turning the globe by `phi` */
const placeLabels = (layer: HTMLElement, points: GlobePoint[], phi: number, radius: number) => {
  points.forEach(({ latitude, longitude }, index) => {
    const label = layer.children[index] as HTMLElement;
    const x = Math.cos(latitude) * Math.sin(longitude + phi) * radius;
    const y = -Math.sin(latitude) * radius;
    const depth = Math.cos(latitude) * Math.cos(longitude + phi);
    label.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    label.style.visibility = depth > MIN_VISIBLE_DEPTH ? "inherit" : "hidden";
    label.style.zIndex = String(Math.round((depth + 1) * 100));
  });
};

/** Draws the COBE globe in `host`, keeps the names on it, and animates both with GSAP */
export const useGlobe = ({ points, focus, onScreen, paused, reduced }: GlobeMotion) => {
  const scope = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const globe = useRef<Globe>(null);
  const rotation = useRef({ phi: 0 });
  // Measured by the ResizeObserver, so drawing never reads the layout
  const radius = useRef(0);
  const stale = useRef(true);
  const { resolvedTheme } = useTheme();

  // COBE wraps the canvas in its own element, so React must not own the canvas
  useEffect(() => {
    const element = host.current!;
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "width:100%;height:100%";
    element.append(canvas);
    const size = element.clientWidth;
    radius.current = size * LABEL_RADIUS;
    const created = createGlobe(canvas, {
      ...GLOBE_OPTIONS,
      // Read from the page, so a dark theme never gets a light first frame
      ...GLOBE_PALETTES[document.documentElement.classList.contains("dark") ? "dark" : "light"],
      width: size,
      height: size,
      devicePixelRatio: Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO),
      mapSamples: size < SMALL_STAGE_PX ? SMALL_MAP_SAMPLES : MAP_SAMPLES,
    });
    globe.current = created;
    const resize = new ResizeObserver(() => {
      const side = element.clientWidth; // the globe is square
      created.update({ width: side, height: side });
      radius.current = side * LABEL_RADIUS;
      stale.current = true;
    });
    resize.observe(element);
    return () => {
      resize.disconnect();
      created.destroy();
      element.replaceChildren();
    };
  }, []);

  useEffect(() => {
    globe.current?.update(GLOBE_PALETTES[resolvedTheme === "dark" ? "dark" : "light"]);
  }, [resolvedTheme]);

  useEffect(() => {
    if (!onScreen) return;
    let drawn: number | null = null;
    const draw = (_time: number, elapsed: number) => {
      if (focus === null && !paused && !reduced) rotation.current.phi += elapsed * SPIN_SPEED;
      const { phi } = rotation.current;
      if (phi === drawn && !stale.current) return;
      drawn = phi;
      stale.current = false;
      globe.current?.update({ phi });
      placeLabels(layer.current!, points, phi, radius.current);
    };
    gsap.ticker.add(draw);
    return () => gsap.ticker.remove(draw);
  }, [points, focus, onScreen, paused, reduced]);

  useEffect(() => {
    if (focus === null) return;
    const state = rotation.current;
    const { phi } = state;
    // The shortest way round to the category
    const delta = Math.atan2(Math.sin(-focus - phi), Math.cos(-focus - phi));
    // `void`: GSAP tweens are thenable, and nothing waits for this one
    void gsap.to(state, { phi: phi + delta, duration: reduced ? 0 : TURN_SECONDS });
    return () => gsap.killTweensOf(state);
  }, [focus, reduced]);

  useGSAP(
    () => {
      if (reduced) return;
      void gsap.from(scope.current, {
        ...GLOBE_ENTRY,
        scrollTrigger: { trigger: scope.current, start: GLOBE_ENTRY_START, once: true },
      });
    },
    { scope, dependencies: [reduced] },
  );

  return { scope, host, layer };
};
