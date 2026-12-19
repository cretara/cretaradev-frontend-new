import Image from "next/image";
import SectionLabel from "@/components/Common/SectionLabel";

const highlights = [
  {
    kicker: "01.1 · Today",
    title: "Today",
    body: "I lead the design of back-office and front-office applications for the Italian Ministry of Enterprises and Made in Italy (MIMIT). Before that I worked on autonomous driving data platforms for BMW.",
  },
  {
    kicker: "01.2 · Practice",
    title: "AI Engineer & Agentic Workflows",
    body: "I use Claude, GitHub Copilot and agentic workflows in daily development, and help teams adopt them.",
  },
  {
    kicker: "01.3 · Community",
    title: "Open Source Advocate",
    body: "Passionate contributor to the open-source ecosystem, believing in the power of collaborative development and knowledge sharing to advance the technology community.",
  },
];

const About = () => {
  return (
    <section id="about" className="grid gap-10 pt-40 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div>
        <Image
          src="/images/about/cretara-photo.png"
          alt=""
          data-testid="about-photo"
          width={1013}
          height={1000}
          className="mb-8 h-32 w-32 rounded-full border border-line-strong object-cover object-top"
        />
        <SectionLabel index="01" label="Profile" />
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
          <article key={item.title} className="panel panel-probe rounded-2xl px-7 py-6">
            <p className="label-mono text-faint">{item.kicker}</p>
            <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
            <p className="mt-1.5 leading-relaxed text-muted">{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default About;
