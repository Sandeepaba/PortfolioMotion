import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionTitle from "./SectionTitle.jsx";
import { experience } from "../data.js";

export default function Experience() {
  const [i, setI] = useState(0);
  const job = experience[i];

  return (
    <section id="experience" className="mx-auto max-w-6xl overflow-x-clip px-5 py-20 sm:px-6 sm:py-28">
      <SectionTitle title="Where I've shipped." sub="Two insurance platforms, measurable results on both." />

      {/* min-w-0 zaroori hai, warna grid ke bachche content se bade ho kar screen se bahar jaate hain */}
      <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-8">
        {/* Company selector: mobile par ek ke neeche ek, tablet par side by side, desktop par vertical */}
        <div className="flex min-w-0 flex-col gap-3 sm:flex-row lg:flex-col">
          {experience.map((e, idx) => (
            <button
              key={e.company}
              onClick={() => setI(idx)}
              className={`relative min-w-0 flex-1 rounded-2xl border p-4 text-left transition-colors sm:p-5 ${
                i === idx
                  ? "border-black dark:border-white"
                  : "border-black/10 opacity-60 hover:opacity-100 dark:border-white/10"
              }`}
            >
              {i === idx && (
                <motion.span layoutId="exp" className="absolute inset-0 -z-10 rounded-2xl bg-neutral-100 dark:bg-neutral-900" />
              )}
              <p className="text-xs text-neutral-500 sm:text-sm">{e.period}</p>
              <p className="mt-1 break-words text-sm font-bold leading-snug sm:text-base">{e.company}</p>
            </button>
          ))}
        </div>

        {/* Details card */}
        <div className="min-w-0 rounded-3xl border border-black/10 p-5 shadow-soft dark:border-white/10 dark:shadow-soft-dark sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={job.company}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="break-words text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{job.title}</h3>
              <p className="mt-1 break-words text-sm text-neutral-500 sm:text-base">{job.company}</p>

              <ul className="mt-6 space-y-4 sm:mt-7">
                {job.points.map((p, k) => (
                  <motion.li
                    key={k}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + k * 0.07 }}
                    className="flex gap-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 sm:gap-4 sm:text-base"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black dark:bg-white" />
                    <span className="min-w-0 break-words">{p}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}