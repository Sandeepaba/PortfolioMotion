import Reveal from "./Reveal.jsx";

export default function SectionTitle({ title, sub }) {
  return (
    <Reveal className="mb-14 max-w-2xl">
      <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight min-[400px]:text-4xl sm:text-6xl">{title}</h2>
      {sub && <p className="mt-5 text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">{sub}</p>}
    </Reveal>
  );
}
