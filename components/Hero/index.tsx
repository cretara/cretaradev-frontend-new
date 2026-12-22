import Image from "next/image";
import { PROFILE_PHOTO } from "@/components/Common/Common.constants";
import SectionLabel from "@/components/Common/SectionLabel";
import CareerSignal from "@/components/Hero/CareerSignal";
import { HERO_INTRO, HERO_LABEL, HERO_SECTION_INDEX } from "@/components/Hero/Hero.constants";
import HeroActions from "@/components/Hero/HeroActions";
import HeroReadout from "@/components/Hero/HeroReadout";
import RoleTypewriter from "@/components/Hero/RoleTypewriter";

const Hero = () => (
  <section id="home" className="relative pt-24">
    <div className="flex gap-2 sm:flex-row sm:items-center sm:gap-8">
      <div className="w-2/3">
        <SectionLabel index={HERO_SECTION_INDEX} label={HERO_LABEL} tone="start" />
        <RoleTypewriter />
        <p className="mt-7 max-w-2xl text-xl leading-8 text-muted">{HERO_INTRO}</p>
        <HeroActions />
      </div>
      <div className="w-1/3">
        <Image
          {...PROFILE_PHOTO}
          alt={PROFILE_PHOTO.alt}
          sizes="(max-width: 600px) 33vw, 200px"
          loading="eager"
          fetchPriority="high"
          data-testid="hero-photo"
          className="mb-6 aspect-square h-auto w-full max-w-50 rounded-full border border-line-strong object-cover object-top"
          width={PROFILE_PHOTO.width}
          height={PROFILE_PHOTO.height}
        />
      </div>
    </div>
    <figure className="mt-20">
      <figcaption className="label-mono flex justify-between gap-4 pb-4 text-faint">
        <span>Career signal · 2007 → now</span>
        <span>Scope ↑</span>
      </figcaption>
      <CareerSignal />
    </figure>
    <HeroReadout />
  </section>
);

export default Hero;
