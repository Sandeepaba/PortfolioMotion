import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const WORDS = ["नमस्ते", "सलाम", "Welcome"];

export default function Intro({ onFinish }) {
  const [i, setI] = useState(0);

//   useEffect(() => {
//     // agla shabd dikhao, aur aakhri shabd ke baad curtain upar uthao
//     const wait = i === 0 ? 1100 : 900;
//     if (i < WORDS.length - 1) {
//       const t = setTimeout(() => setI(i + 1), wait);
//       return () => clearTimeout(t);
//     }
//     const t = setTimeout(onFinish, 1100);
//     return () => clearTimeout(t);
//   }, [i, onFinish]);

useEffect(() => {
    if (i < WORDS.length - 1) {
      const t = setTimeout(() => setI(i + 1), i === 0 ? 600 : 450);
      return () => clearTimeout(t);
    }
    const t = setTimeout(onFinish, 550); // aakhri shabd ke baad curtain upar
    return () => clearTimeout(t);
  }, [i, onFinish]);

  return (
    <motion.div
      // niche se upar jaane wali black screen
      exit={{ y: "-110%" }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black text-white"
    >
      <AnimatePresence mode="wait">
        <motion.h1
          key={i}
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -40, filter: "blur(10px)" }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-4 text-5xl font-extrabold tracking-tight sm:text-7xl"
          style={{ fontFamily: "'Noto Sans Devanagari', Manrope, system-ui, sans-serif" }}
        >
          {/* <span aria-hidden className="h-3 w-3  bg-white" /> */}
          {WORDS[i]}
        </motion.h1>
      </AnimatePresence>

      {/* Neeche chhoti progress line */}
      <div className="absolute bottom-12 h-px w-40 overflow-hidden bg-white/20">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
          className="h-full w-full bg-white"
        />
      </div>

      {/* Curtain ka curved kinara */}
      <svg
        aria-hidden
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        className="absolute left-0 top-full h-[10vw] max-h-32 w-full fill-black"
      >
        <path d="M0 0 H100 Q50 10 0 0 Z" />
      </svg>
    </motion.div>
  );
}