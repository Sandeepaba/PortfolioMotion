import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionTitle from "./SectionTitle.jsx";
import { skills } from "../data.js";

export default function Skills() {
  const groups = Object.keys(skills);
  const [tab, setTab] = useState(groups[0]);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28">
      <SectionTitle title="A toolkit built for production." sub="Pick a category to explore what I use and how deep it goes." />
      <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
        <div className="flex gap-2 overflow-x-auto lg:flex-col">
          {groups.map((g) => (
            <button key={g} onClick={() => setTab(g)} className="relative whitespace-nowrap rounded-2xl px-5 py-3 text-left font-bold">
              {tab === g && <motion.span layoutId="skilltab" transition={{ type: "spring", stiffness: 350, damping: 30 }} className="absolute inset-0 rounded-2xl bg-black dark:bg-white" />}
              <span className={`relative ${tab === g ? "text-white dark:text-black" : "opacity-60"}`}>{g}</span>
            </button>
          ))}
        </div>
        <div className="min-h-[260px] rounded-3xl border border-black/10 p-8 shadow-soft dark:border-white/10 dark:shadow-soft-dark">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial="hidden" animate="show" exit={{ opacity: 0, y: -10 }}
              transition={{ staggerChildren: 0.06 }} className="flex flex-wrap gap-3">
              {skills[tab].map((s) => (
                <motion.span key={s} variants={{ hidden: { opacity: 0, y: 20, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1 } }}
                  whileHover={{ y: -4 }} className="rounded-2xl border border-black/10 px-5 py-3 text-lg font-semibold dark:border-white/15">{s}</motion.span>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
