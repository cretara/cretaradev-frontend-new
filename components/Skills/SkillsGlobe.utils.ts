import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { LONGITUDE_JITTER, MAX_LATITUDE } from "@/components/Skills/SkillsGlobe.constants";
import { toTestId } from "@/lib/testId";
import type { GlobePoint } from "@/types/globe.model";
import type { SkillCategory } from "@/types/skill-category";

/** COBE and GSAP are downloaded only when this is first rendered */
export const LazyGlobeStage = dynamic(() => import("@/components/Skills/GlobeStage"), { ssr: false });

/** The longitude in the middle of a category's slice of the globe */
export const categoryLongitude = (index: number, count: number) => (index / count) * Math.PI * 2;

/** One slice of the globe per category, its skills spread from north to south */
export const buildGlobePoints = (categories: SkillCategory[]): GlobePoint[] =>
  categories.flatMap((category, index) =>
    category.skills.map((skill, position) => ({
      id: toTestId(skill.name),
      name: skill.name,
      category: category.title,
      latitude: MAX_LATITUDE * (1 - (2 * position) / Math.max(category.skills.length - 1, 1)),
      longitude:
        categoryLongitude(index, categories.length) + (position % 2 === 0 ? -LONGITUDE_JITTER : LONGITUDE_JITTER),
    })),
  );

/**
 * A ref callback for an element, whether it is on screen right now, and whether
 * it has ever been: no margin, so nothing loads before it is really visible.
 */
export const useOnScreen = () => {
  const [state, setState] = useState({ onScreen: false, seen: false });
  // Returning a cleanup from a ref callback needs React 19
  const ref = useCallback((element: Element | null) => {
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      const onScreen = entry.isIntersecting;
      setState((previous) => ({ onScreen, seen: previous.seen || onScreen }));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return { ref, ...state };
};
