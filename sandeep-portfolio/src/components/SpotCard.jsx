import { motion } from "framer-motion";

export default function SpotCard({ children, className = "" }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <motion.div
      onMouseMove={onMove}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={`spot rounded-3xl border border-black/10 bg-white p-7 shadow-soft dark:border-white/10 dark:bg-neutral-950 dark:shadow-soft-dark ${className}`}
    >
      {children}
    </motion.div>
  );
}
