import { useEffect, useRef, useState } from "react";
import {
  animate, motion, useAnimationFrame, useInView, useMotionTemplate,
  useMotionValue, useScroll, useSpring, useTransform, useVelocity,
} from "framer-motion";
import { profile } from "../data.js";

const NAME = "SANDEEP";
const POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&@$";
const rand = () => POOL[Math.floor(Math.random() * POOL.length)];
const wrap = (min, max, v) => { const r = max - min; return ((((v - min) % r) + r) % r) + min; };

/* ---------- 1) Scroll-speed marquee ---------- */
function VelocityMarquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const smooth = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const dir = useRef(1);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (factor.get() < 0) dir.current = -1;
    else if (factor.get() > 0) dir.current = 1;
    let move = dir.current * 2.5 * (delta / 1000);       // 2.5% per second
    move += dir.current * Math.abs(move) * Math.abs(factor.get());
    baseX.set(baseX.get() + move);
  });

  const item = (k) => (
    <span key={k} className="flex shrink-0 items-center gap-8 text-sm font-bold uppercase tracking-[0.25em]">
      Open for work <span aria-hidden>✦</span> {profile.name} <span aria-hidden>✦</span>
    </span>
  );

  return (
    <div className="overflow-hidden border-b border-black/10 py-4 dark:border-white/10">
      <motion.div style={{ x }} className="flex w-max whitespace-nowrap">
        {[0, 1].map((g) => (
          <div key={g} className="flex shrink-0 gap-8 pr-8">
            {[0, 1, 2, 3].map(item)}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* ---------- 2) Decode (scramble) effect ---------- */
function useDecode(run) {
  const [chars, setChars] = useState(() => NAME.split("").map(rand));
  useEffect(() => {
    if (!run) return;
    let frame = 0;
    const id = setInterval(() => {
      frame++;
      setChars(NAME.split("").map((c, i) => (frame > 10 + i * 4 ? c : rand())));
      if (frame > 10 + NAME.length * 4) clearInterval(id);
    }, 40);
    return () => clearInterval(id);
  }, [run]);
  return chars;
}

// Ek layer: har letter ki chaudai fix hai, isliye scramble ke time layout nahi hilta
function NameLayer({ chars, outline }) {
  return (
    <span
      aria-hidden
      className="flex justify-center whitespace-nowrap"
      style={outline ? { WebkitTextStroke: "0.02em currentColor", color: "transparent", opacity: 0.55 } : undefined}
    >
      {chars.map((c, i) => (
        <span key={i} className="inline-grid">
          <span className="invisible col-start-1 row-start-1">{NAME[i]}</span>
          <span className="col-start-1 row-start-1 justify-self-center">{c}</span>
        </span>
      ))}
    </span>
  );
}

/* ---------- 3) Footer ---------- */
export default function Footer() {
  const nameRef = useRef(null);
  const inView = useInView(nameRef, { once: true, margin: "0px 0px -15% 0px" });
  const chars = useDecode(inView);

  // Flashlight position
  const mx = useMotionValue(-999);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 160, damping: 22 });
  const sy = useSpring(my, { stiffness: 160, damping: 22 });
  const mask = useMotionTemplate`radial-gradient(circle 190px at ${sx}px ${sy}px, #000 0%, rgba(0,0,0,.85) 40%, transparent 100%)`;

  // Cursor na ho tab flashlight apne aap left-right ghoomti hai
  const auto = useRef(null);
  const startAuto = () => {
    const el = nameRef.current;
    if (!el) return;
    const w = el.clientWidth;
    my.set(el.clientHeight / 2);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { mx.set(w / 2); return; }
    auto.current = animate(mx, [w * 0.1, w * 0.9, w * 0.1], { duration: 9, repeat: Infinity, ease: "easeInOut" });
  };
  useEffect(() => { startAuto(); return () => auto.current?.stop(); }, []); // eslint-disable-line

  const move = (e) => {
    const r = nameRef.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <footer className="relative overflow-hidden border-t border-black/10 dark:border-white/10">
      <VelocityMarquee />

       <h2
        ref={nameRef}
        aria-label={NAME}
        onPointerEnter={() => auto.current?.stop()}
        onPointerMove={move}
        onPointerLeave={startAuto}
        className="relative touch-pan-y select-none px-2 pt-10 font-extrabold uppercase leading-[0.9] tracking-tighter sm:pt-14"
        style={{ fontSize: "clamp(3rem, 17.5vw, 15rem)" }}
      >
        {/* Layer 1: outline naam */}
        <NameLayer chars={chars} outline />
        {/* Layer 2: solid naam, sirf flashlight ke andar dikhta hai */}
        <motion.div className="absolute inset-0 px-2 pt-10 sm:pt-14" style={{ maskImage: mask, WebkitMaskImage: mask }}>
          <NameLayer chars={chars} />
        </motion.div>
      </h2>

      {/* Info row ab neeche */}
      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-black/10 px-5 py-8 text-sm text-neutral-500 dark:border-white/10 sm:px-6">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <a href="#top" className="font-semibold text-current hover:underline">Back to top ↑</a>
        <span>Built with React, Tailwind CSS and Framer Motion</span>
      </div>
    </footer>
  );
}