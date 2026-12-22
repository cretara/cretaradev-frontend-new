import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Credentials from "@/components/Credentials";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

const Body = () => {
  return (
    <main className="wrap">
      {/* The spine: a line down the gutter, lit as far as the page has scrolled */}
      <div aria-hidden="true" className="spine">
        <div className="spine-fill" />
      </div>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Credentials />
      <Education />
      <Contact />
    </main>
  );
};

export default Body;
