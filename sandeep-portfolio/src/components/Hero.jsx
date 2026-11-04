import { motion, useScroll, useTransform } from "framer-motion";
import { profile, stats } from "../data.js";
import Magnetic from "./Magnetic.jsx";
import Counter from "./Counter.jsx";
import Tilt from "./Tilt.jsx";
import DashboardMock from "./DashboardMock.jsx";

const ease = [0.22, 1, 0.36, 1];
const word = { hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 0.9, ease } } };

function Lines({ lines }) {
  return lines.map((line, li) => (
    <span key={li} className="block overflow-hidden pb-1">
      <motion.span initial="hidden" animate="show" transition={{ staggerChildren: 0.08, delayChildren: 0.15 + li * 0.15 }} className="flex flex-wrap gap-x-4">
        {line.split(" ").map((w, i) => <motion.span key={i} variants={word} className="inline-block">{w}</motion.span>)}
      </motion.span>
    </span>
  ));
}

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 140]);
  const fade = useTransform(scrollY, [0, 550], [1, 0]);

  return (
    <section id="top" className="relative overflow-hidden px-6 pb-20 pt-36 lg:pt-40">
      <div className="grid-bg absolute inset-0 -z-10" />
      <motion.div style={{ y, opacity: fade }} className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-1.5 text-sm font-semibold dark:border-white/15">
            <span className="relative flex h-2 w-2"><span className="absolute h-full w-full animate-ping rounded-full bg-current opacity-60" /><span className="h-2 w-2 rounded-full bg-current" /></span>
            Available for new roles
          </motion.p>

          <h1 className="text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
            <Lines lines={["Frontend developer", "building fast, polished", "React products."]} />
          </h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}
            className="mt-7 max-w-lg text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
            I'm {profile.name}. {profile.summary}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25 }} className="mt-9 flex flex-wrap gap-3">
            <Magnetic><a href="#projects" className="block rounded-full bg-black px-7 py-3.5 font-bold text-white shadow-soft dark:bg-white dark:text-black dark:shadow-soft-dark">View my work</a></Magnetic>
            <Magnetic><a href="#contact" className="block rounded-full border border-black/15 px-7 py-3.5 font-bold dark:border-white/20">Get in touch</a></Magnetic>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 60, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.5, duration: 1.1, ease }} className="relative">
          <Tilt max={7}><DashboardMock /></Tilt>
          <div className="absolute -left-6 top-1/3 hidden animate-float rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-soft dark:border-white/10 dark:bg-neutral-900 dark:shadow-soft-dark sm:block">
            <p className="text-xs text-neutral-500">Lighthouse</p><p className="text-2xl font-extrabold">95+</p>
          </div>
          <div className="absolute -right-4 bottom-10 hidden animate-float rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-soft [animation-delay:-3s] dark:border-white/10 dark:bg-neutral-900 dark:shadow-soft-dark sm:block">
            <p className="text-xs text-neutral-500">Quote time</p><p className="text-2xl font-extrabold">-35%</p>
          </div>
        </motion.div>
      </motion.div>

      <div className="mx-auto mt-24 grid max-w-6xl grid-cols-2 gap-8 border-t border-black/10 pt-10 dark:border-white/10 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="text-4xl font-extrabold tracking-tight sm:text-5xl"><Counter to={s.value} suffix={s.suffix} /></div>
            <div className="mt-1 text-sm text-neutral-500">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
