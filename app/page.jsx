import Banner from "../components/Banner";
import Nav from "../components/Navbar";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import Contact from "../components/sections/Contact"

export default function Home() {
  return (
    // Banner is used ONCE, as the background wrapper. It must NOT have h-screen / overflow-* classes.
    <Banner>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </Banner>
  );
}