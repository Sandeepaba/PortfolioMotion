import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import SectionTitle from "./SectionTitle.jsx";
import { projects } from "../data.js";

function Preview({ i }) {
  const sets = [
    [30, 55, 40, 75, 60, 90],
    [60, 35, 80, 45, 70, 50],
    [45, 70, 35, 85, 55, 75],
  ];
  const h = sets[i % sets.length];
  return (
    <div className="flex h-28 items-end gap-1.5 rounded-xl bg-neutral-100 p-3 dark:bg-neutral-900">
      {h.map((v, k) => (
        <motion.div key={k} initial={{ height: 0 }} whileInView={{ height: `${v}%` }} viewport={{ once: true }}
          transition={{ delay: k * 0.08, duration: 0.8 }} className="flex-1 rounded-t-md bg-black dark:bg-white" style={{ opacity: 0.3 + k * 0.14 }} />
      ))}
    </div>
  );
}

// Scroll ke saath 3D rotate hone wala card
function Card3D({ p, i }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const sp = useSpring(scrollYProgress, { stiffness: 110, damping: 28 });

  const dir = i % 2 === 0 ? 1 : -1;
  const stops = [0, 0.4, 0.6, 1];

  const rotateY = useTransform(sp, stops, reduce ? [0, 0, 0, 0] : [dir * 360, 0, 0, dir * -80]);
  const rotateX = useTransform(sp, stops, reduce ? [0, 0, 0, 0] : [65, 0, 0, -45]);
  const scale   = useTransform(sp, stops, [0.55, 1, 1, 0.8]);
  const y       = useTransform(sp, stops, [120, 0, 0, -70]);
  const opacity = useTransform(sp, [0, 0.25, 0.75, 1], [0, 1, 1, 0]);

  return (
    <div ref={ref} style={{ perspective: 1200 }}>
      <motion.div style={{ rotateY, rotateX, scale, y, opacity, transformStyle: "preserve-3d" }} className="h-full">
        <div className="flex h-full flex-col rounded-2xl border border-black/10 bg-white p-3.5 shadow-soft dark:border-white/10 dark:bg-neutral-950 dark:shadow-soft-dark">
          <Preview i={i} />
          <div className="flex flex-1 flex-col p-2 pt-4">
            <p className="text-xs text-neutral-500">{p.type}</p>
            <h3 className="mt-1 text-xl font-extrabold tracking-tight">{p.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{p.desc}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {p.tech.map((t) => <span key={t} className="rounded-full border border-black/10 px-2.5 py-0.5 text-[11px] font-semibold dark:border-white/15">{t}</span>)}
            </div>
            <div className="mt-auto flex gap-2 pt-5">
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="rounded-full bg-black px-4 py-2 text-xs font-bold text-white dark:bg-white dark:text-black">Live demo</a>
              {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer" className="rounded-full border border-black/15 px-4 py-2 text-xs font-bold dark:border-white/20">Source code</a>}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl overflow-x-clip px-6 py-28">
      <SectionTitle title="Selected projects." sub="Side projects where I own design, code and performance." />
      {/* mobile: 1 | tablet: 2 | desktop: 3 */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => <Card3D key={p.name} p={p} i={i} />)}
      </div>
    </section>
  );
}