import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import Intro from "./components/Intro.jsx";
// import RainBackground from "./components/RainBackground.jsx";
import Cursor from "./components/Cursor.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";


export default function App() {
  const [dark, setDark] = useState(() => (localStorage.getItem("theme") || "dark") === "dark");
  const [intro, setIntro] = useState(true);   // black welcome screen
  const [ready, setReady] = useState(false);  // page content mount ho gaya?
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  // Intro ke time scroll band, page hamesha top se shuru
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    document.body.style.overflow = intro ? "hidden" : "";
  }, [intro]);

  // Curtain upar uthte hi content mount hota hai, taaki Hero ki animations dikhein
  const finishIntro = useCallback(() => {
    setReady(true);
    setIntro(false);
  }, []);

  return (
    <>
      <AnimatePresence>{intro && <Intro key="intro" onFinish={finishIntro} />}</AnimatePresence>

      {/* <RainBackground dark={dark} /> */}
      <Cursor />
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-black dark:bg-white" />

      {ready && (
        <>
          <Navbar dark={dark} toggle={() => setDark((d) => !d)} />
          <main>
            <Hero />
            <Marquee />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}