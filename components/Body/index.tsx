import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Credentials from "@/components/Credentials";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
  
const Body = () => {
  return (
    <>
      <section
        id="home"
        className="relative z-10 overflow-hidden pt-30 pb-16 md:pt-37.5 md:pb-30 xl:pt-45 xl:pb-40 2xl:pt-52.5 2xl:pb-50"
      >
        <div id={"bodyMainSection"}>
          <div className="-mx-4 flex flex-wrap">
            <div className="w-full px-4">
              <div
                className="wow fadeInUp mx-auto max-w-200 text-center"
                data-wow-delay=".2s"
              >
                <h1 className="mb-5 text-3xl font-bold leading-tight text-black dark:text-white sm:text-4xl sm:leading-tight md:text-5xl md:leading-tight">
                  Tech Lead, Architect &amp; Senior Full-Stack Engineer
                </h1>
                <p className="mb-12 text-base font-medium leading-relaxed! text-gray-600 dark:text-white dark:opacity-90 sm:text-lg md:text-xl">
                  19+ years designing and building web, cloud and mobile
                  applications for the public sector, automotive, healthcare,
                  finance and recruiting.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <About />
      <Skills />
      <Experience />
      <Projects />
      <Credentials />
      <Education />
      <Contact />
    </>
  );
};

export default Body;
