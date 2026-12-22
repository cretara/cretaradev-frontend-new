import Image from "next/image";
import { PROFILE_PHOTO } from "@/components/Common/Common.constants";
import SectionLabel from "@/components/Common/SectionLabel";
import { ABOUT_SECTION_INDEX, ABOUT_SECTION_LABEL, highlights } from "@/components/About/About.constants";
import HighlightCard from "@/components/About/HighlightCard";

const About = () => {
  return (
    <section id="about" className="grid gap-10 pt-40 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div>
        <Image
          {...PROFILE_PHOTO}
          alt=""
          sizes="128px"
          data-testid="about-photo"
          className="mb-8 h-32 w-32 rounded-full border border-line-strong object-cover object-top"
        />
        <SectionLabel index={ABOUT_SECTION_INDEX} label={ABOUT_SECTION_LABEL} />
        <h2 className="mt-4 text-headline">Built for reliability, from the server room up.</h2>
        <p className="mt-6 text-body text-muted">
          I build scalable web and mobile applications with Java and Spring
          Boot, Angular, React and AWS. I spent over a decade on
          public-sector and large business systems.
          My system administration background helps me deliver reliable and
          secure services.
        </p>
      </div>
      <div className="flex flex-col gap-4">
        {highlights.map((item) => (
          <HighlightCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
};

export default About;
