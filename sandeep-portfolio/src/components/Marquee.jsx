import { marquee } from "../data.js";

export default function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="overflow-hidden border-y border-black/10 py-6 dark:border-white/10 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
      <div className="flex w-max animate-marquee gap-14 whitespace-nowrap">
        {items.map((t, i) => <span key={i} className="text-2xl font-bold text-neutral-400 transition-colors hover:text-current dark:text-neutral-600">{t}</span>)}
      </div>
    </div>
  );
}
