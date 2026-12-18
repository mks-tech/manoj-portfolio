 import { useEffect } from "react";
import Lenis from "lenis";
import "@/App.css";
import { Nav } from "./components/portfolio/Nav";
import { Hero } from "./components/portfolio/Hero";
import { About, Ticker } from "./components/portfolio/About";
import { Experience } from "./components/portfolio/Experience";
import { Achievements } from "./components/portfolio/Achievements";
import { Skills } from "./components/portfolio/Skills";
import { Projects } from "./components/portfolio/Projects";
import { Contact, Footer } from "./components/portfolio/Contact";
import { Chatbot } from "./components/portfolio/Chatbot";

function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <div className="grain min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Experience />
        <Achievements />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}

export default App;
