import Image from "next/image";
import Link from "next/link";
import SectionLabel from "@/components/Common/SectionLabel";
import RoleTypewriter from "@/components/Hero/RoleTypewriter";
import CareerSignal from "@/components/Hero/CareerSignal";
import {experiences} from "@/components/Experience/data";
import {projects} from "@/components/Projects/data";
import {credentials} from "@/components/Credentials/data";

const readout = [
    {label: "Experience", value: "19+", unit: "years"},
    {label: "Roles", value: String(experiences.length), unit: "held"},
    {label: "Projects", value: String(projects.length), unit: "featured"},
    {label: "AWS credentials", value: String(credentials.length), unit: "cert & badges"},
];

const Hero = () => (
    <section id="home" className="relative pt-24">
        <div className="flex gap-2 sm:flex-row sm:items-center sm:gap-8">
            <div className="w-2/3">
                <SectionLabel
                    index="00"
                    label="Pier Daniele Cretara · Tech Lead & Architect at DXC Technology"
                    tone="start"
                />
                <h1 className="mt-6 max-w-6xl text-display">
                    <RoleTypewriter/>
                </h1>
                <p className="mt-7 max-w-2xl text-xl leading-8 text-muted"> More than nineteen years of designing
                    and building large scale business systems for public and large scale business private organizations.
                    I build scalable web and mobile applications with Java and Spring Boot,
                    Angular, React, Python and AWS, today as tech lead in projects for the Italian Ministry of
                    Enterprises and Made in Italy for DXC.
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                    <Link href="/#experience" className="btn-solid">
                        See the work
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                             strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6"/>
                        </svg>
                    </Link>
                    <Link href="/#contact" className="btn-ghost">
                        Get in touch
                    </Link>
                    <Link
                        href="https://github.com/cretara"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-2 flex min-h-11 items-center px-3 font-mono text-sm text-muted hover:text-ink"
                    >
                        GitHub ↗
                    </Link>
                    <Link
                        href="https://www.linkedin.com/in/pier-daniele-cretara"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-11 items-center px-3 font-mono text-sm text-muted hover:text-ink"
                    >
                        LinkedIn ↗
                    </Link>
                </div>
            </div>
            <div className="w-1/3">
                <Image
                    src="/images/about/cretara-photo.png"
                    alt="Portrait of Pier Daniele Cretara"
                    width={1013}
                    height={1000}
                    data-testid="hero-photo"
                    className="mb-6 h-24 w-24 rounded-full border border-line-strong object-cover object-top"
                />
            </div>
        </div>
        <figure className="mt-20">
            <figcaption className="label-mono flex justify-between gap-4 pb-4 text-faint">
                <span>Career signal · 2007 → now</span>
                <span>Scope ↑</span>
            </figcaption>
            <CareerSignal/>
        </figure>

        {/* Hairlines between the cells are the dl's own color showing through gap-px */}
        <dl className="mt-14 grid grid-cols-2 gap-px border-y border-line bg-line lg:grid-cols-4">
            {readout.map((item, index) => (
                <div
                    key={item.label}
                    className={`bg-ground py-7 pr-6 ${index % 2 === 0 ? "pl-0" : "pl-6"} ${index === 2 ? "lg:pl-6" : ""}`}
                >
                    <dt className="label-mono text-faint">{item.label}</dt>
                    <dd className="mt-2.5 text-5xl font-semibold tracking-tight">
                        {item.value}
                        <span className="ml-2 text-lg font-normal tracking-normal text-muted">{item.unit}</span>
                    </dd>
                </div>
            ))}
        </dl>
    </section>
);

export default Hero;
