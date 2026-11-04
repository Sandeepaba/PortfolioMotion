import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = ["About", "Skills", "Experience", "Projects", "Contact"];

export default function Navbar({ dark, toggle }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => { const el = document.getElementById(l.toLowerCase()); el && obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-5 z-50 mx-auto w-[92%] max-w-3xl"
    >
      <nav className="flex items-center justify-between rounded-full border border-black/10 bg-white/70 py-2 pl-5 pr-2 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-black/60 dark:shadow-soft-dark">
        <a href="#top" className="text-lg font-extrabold tracking-tight">Sandeep.</a>
        <ul className="hidden items-center md:flex">
          {links.map((l) => {
            const on = active === l.toLowerCase();
            return (
              <li key={l} className="relative">
                <a href={`#${l.toLowerCase()}`} className={`relative z-10 block px-4 py-2 text-sm font-semibold transition-colors ${on ? "text-white dark:text-black" : "opacity-60 hover:opacity-100"}`}>{l}</a>
                {on && <motion.span layoutId="pill" transition={{ type: "spring", stiffness: 380, damping: 30 }} className="absolute inset-0 rounded-full bg-black dark:bg-white" />}
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-2">
          <motion.button whileTap={{ scale: 0.85, rotate: 180 }} onClick={toggle} aria-label="Toggle theme"
            className="grid h-9 w-9 place-items-center rounded-full border border-black/10 dark:border-white/15">{dark ? "☀" : "☾"}</motion.button>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="grid h-9 w-9 place-items-center rounded-full bg-black text-white dark:bg-white dark:text-black md:hidden">{open ? "✕" : "☰"}</button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="mt-3 rounded-3xl border border-black/10 bg-white/90 p-4 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-black/90 dark:shadow-soft-dark md:hidden">
            {links.map((l) => (
              <li key={l}><a onClick={() => setOpen(false)} href={`#${l.toLowerCase()}`} className="block py-2 text-2xl font-bold">{l}</a></li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
