import { MotionConfig } from "framer-motion";
import Backdrop from "./components/Backdrop";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import Engineering from "./components/Engineering";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import CodeProfiles from "./components/CodeProfiles";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Backdrop />
      <div className="grain relative z-10">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <Navbar />
        <main id="main">
          <Hero />
          <Journey />
          <Engineering />
          <Skills />
          <Projects />
          <Experience />
          <CodeProfiles />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
