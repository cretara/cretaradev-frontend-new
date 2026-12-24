"use client";

import { useGlobe } from "@/components/Skills/GlobeStage.utils";
import type { GlobeMotion } from "@/types/globe.model";

type GlobeStageProps = GlobeMotion & { picked: string | null };

/** The globe and the names on it; decorative, as the skill list carries the same information */
const GlobeStage = ({ picked, ...motion }: GlobeStageProps) => {
  const { scope, host, layer } = useGlobe(motion);

  return (
    <div ref={scope} aria-hidden="true" data-testid="skills-globe-labels" className="absolute inset-0">
      <div ref={host} className="absolute inset-0" />
      <div ref={layer} className="pointer-events-none absolute inset-0">
        {motion.points.map((point) => {
          let tone = "text-ink-soft";
          if (picked) tone = point.category === picked ? "font-semibold text-signal" : "text-muted";
          return (
            <span
              key={point.id}
              data-testid={`globe-label-${point.id}`}
              className={`invisible absolute top-1/2 left-1/2 w-max max-w-20 rounded-md border border-line bg-ground px-1 text-center text-[0.625rem] leading-tight sm:max-w-28 sm:px-1.5 sm:py-0.5 sm:text-xs ${tone}`}
            >
              {point.name}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default GlobeStage;
