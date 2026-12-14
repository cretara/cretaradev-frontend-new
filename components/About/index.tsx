const About = () => {
  return (
    <section
      id="about"
      className="bg-gray-light py-16 dark:bg-bg-color-dark md:py-20 lg:py-28"
    >
      <div className="container">
        <div className="border-gray-200 pb-16 dark:border-white/15 md:pb-20 lg:pb-28">
          <div className="-mx-4 flex flex-wrap items-center">
            <div className="w-full px-4 lg:w-1/2">
              <div
                className="wow fadeInUp relative mx-auto aspect-25/24 max-w-125 lg:mr-0"
                data-wow-delay=".2s"
              >
                <div className="mx-auto flex h-full w-full items-center justify-center rounded-lg bg-linear-to-br from-primary to-primary/80 text-white">
                  <div className="text-center text-black dark:text-white">
                    <svg
                      className="mx-auto mb-4 h-20 w-20"
                      aria-hidden="true"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    <h3 className="text-xl font-bold">
                      Tech Lead, Architect &amp; Senior Full-Stack Engineer
                    </h3>
                    <p className="text-sm opacity-90">19+ Years Experience</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full px-4 lg:w-1/2">
              <div className="wow fadeInUp max-w-117.5" data-wow-delay=".2s">
                <div className="mb-9">
                  <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                    Full-Stack &amp; Cloud Architecture
                  </h3>
                  <p className="text-base font-medium leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg sm:leading-relaxed">
                    I build scalable web and mobile applications with Java and
                    Spring Boot, Angular, React and AWS. I spent over a decade on
                    Italian public-sector systems, mainly for the Abruzzo and
                    Veneto Regions, and my system administration background helps
                    me deliver reliable and secure services.
                  </p>
                </div>
                <div className="mb-9">
                  <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                    Today
                  </h3>
                  <p className="text-base font-medium leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg sm:leading-relaxed">
                    I lead the design of back-office and front-office
                    applications for the Italian Ministry of Enterprises and Made
                    in Italy (MIMIT). Before that I worked on autonomous driving
                    data platforms for BMW.
                  </p>
                </div>
                <div className="mb-1">
                  <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                    AI Engineer &amp; Agentic Workflows
                  </h3>
                  <p className="text-base font-medium leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg sm:leading-relaxed">
                    I use Claude, GitHub Copilot and agentic workflows in daily
                    development, and help teams adopt them.
                  </p>
                </div>
                                <div className="mb-1">
                  <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                    Open Source Advocate
                  </h3>
                  <p className="text-base font-medium leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg sm:leading-relaxed">
                    Passionate contributor to the open-source ecosystem,
                    believing in the power of collaborative development and
                    knowledge sharing to advance the technology community.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
