import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Credentials from "@/components/Credentials";
  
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
                  Senior Full-Stack Developer and Cloud Solution Architect
                </h1>
                <p className="mb-12 text-base font-medium leading-relaxed! text-gray-600 dark:text-white dark:opacity-90 sm:text-lg md:text-xl">
                  Welcome to my portfolio. I&apos;m a passionate full-stack engineer
                  with over 19 years of experience creating scalable web and
                  mobile applications for public administrations and enterprise
                  clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <About />
      <Skills />
      <Experience />
      <Credentials />
    </>
  );
};

export default Body;
