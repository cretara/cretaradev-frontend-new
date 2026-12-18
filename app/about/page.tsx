import SectionLabel from "@/components/Common/SectionLabel";

export default function Page() {
  return (
    <main className="wrap">
      <div aria-hidden="true" className="spine">
        <div className="spine-fill" />
      </div>
      <section id="about" className="pt-24 pb-30">
        <SectionLabel index="00" label="About" tone="start" />
        <h1 className="mt-6 text-display">Cretara Pier Daniele</h1>
        <p className="mt-7 max-w-2xl text-xl leading-8 text-muted">
          I&apos;m a tech lead, architect and senior full-stack engineer with
          19+ years of experience in web, cloud and mobile applications. I
          currently design applications for the Italian Ministry of Enterprises
          and Made in Italy, after working on autonomous driving data platforms
          for BMW and a decade of public-sector systems.
        </p>
      </section>
    </main>
  );
}
