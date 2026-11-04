import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

const STAR = "M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z";

// Ek click ke liye random sparkles banata hai
function makeBurst(x, y, id) {
  const count = 16;
  const particles = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
    const dist = 50 + Math.random() * 70;
    return {
      id: i,
      dx: Math.cos(angle) * dist,
      dy: Math.sin(angle) * dist,
      size: 6 + Math.random() * 12,
      spin: (Math.random() - 0.5) * 360,
      star: i % 3 !== 0,              // 2/3 stars, 1/3 dots
      delay: Math.random() * 0.06,
    };
  });
  return { id, x, y, particles };
}

export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 400, damping: 30 });
  const sy = useSpring(y, { stiffness: 400, damping: 30 });

  const [big, setBig] = useState(false);
  const [down, setDown] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [bursts, setBursts] = useState([]);
  const counter = useRef(0);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    setEnabled(fine); // ring sirf mouse wale devices par

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setBig(!!e.target.closest?.("a, button, input, textarea"));
    };
    const press = () => setDown(true);
    const release = () => setDown(false);

    // sparkles har click / tap par (mobile par bhi)
    const click = (e) => {
      const id = counter.current++;
      setBursts((b) => [...b, makeBurst(e.clientX, e.clientY, id)]);
      setTimeout(() => setBursts((b) => b.filter((item) => item.id !== id)), 1100);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", press);
    window.addEventListener("mouseup", release);
    window.addEventListener("click", click);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", press);
      window.removeEventListener("mouseup", release);
      window.removeEventListener("click", click);
    };
  }, [x, y]);

  return (
    <>
      {/* Follower ring */}
      {/* Small dot: normal par chhota, hover par bada */}
     {enabled && (
        <motion.div style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[9999]">
          <motion.div
            animate={{ scale: down ? 0.8 : 1 }}
            transition={{ type: "spring", stiffness: 350, damping: 24 }}
            className="h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black dark:bg-white"
          />
        </motion.div>
      )}

      {/* Click sparkles */}
      <div className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden text-black dark:text-white">
        <AnimatePresence>
          {bursts.map((b) => (
            <div key={b.id} className="absolute" style={{ left: b.x, top: b.y }}>
              {/* click point par ek expanding ring */}
              <motion.span
                initial={{ scale: 0, opacity: 0.6 }}
                animate={{ scale: 2.6, opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute -left-5 -top-5 h-10 w-10 rounded-full border-2 border-current"
              />
              {b.particles.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
                  animate={{
                    x: p.dx,
                    y: [0, p.dy - 20, p.dy + 24], // thoda upar jaakar neeche girte hain
                    scale: [0, 1.2, 0],
                    opacity: [1, 1, 0],
                    rotate: p.spin,
                  }}
                  transition={{ duration: 0.95, delay: p.delay, ease: "easeOut" }}
                  className="absolute"
                  style={{ width: p.size, height: p.size, marginLeft: -p.size / 2, marginTop: -p.size / 2 }}
                >
                  {p.star ? (
                    <svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor">
                      <path d={STAR} />
                    </svg>
                  ) : (
                    <span className="block h-full w-full rounded-full bg-current" />
                  )}
                </motion.span>
              ))}
            </div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}