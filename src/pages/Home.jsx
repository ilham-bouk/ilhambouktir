import Hero from "../components/sections/Hero.jsx";
import Projects from "../components/sections/Projects.jsx";
import About from "../components/sections/About.jsx";
import Services from "../components/sections/Services.jsx";
import Blogs from "../components/sections/Blogs.jsx";
import Contact from "../components/sections/Contact.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <About />
      <Services />
      <Blogs />
      <Contact />
    </>
  );
}