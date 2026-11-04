import SectionTitle from "./SectionTitle.jsx";
import Reveal from "./Reveal.jsx";
import SpotCard from "./SpotCard.jsx";
import Counter from "./Counter.jsx";
import { education, profile } from "../data.js";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <SectionTitle title="Interfaces that sell insurance, quietly and fast." sub={`Based in ${profile.location}. I turn complex lead-to-policy workflows into screens agents use all day.`} />
      <div className="grid auto-rows-[minmax(180px,auto)] gap-5 md:grid-cols-6">
        <Reveal className="md:col-span-4 md:row-span-2"><SpotCard className="h-full">
          <h3 className="text-2xl font-bold">How I work</h3>

          <p className="mt-4 max-w-xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
            I'm a Frontend Developer with 2+ years of experience building
            responsive, scalable, and user-friendly web applications using
            React.js, Next.js, JavaScript, Redux Toolkit, HTML5, CSS3, and
            REST API integration.

            I focus on developing reusable UI components, responsive layouts,
            CRM dashboards, admin panels, and business applications. My
            experience includes implementing authentication, role-based
            access control (RBAC), lead management systems, and integrating
            third-party APIs.

            I believe in writing clean, maintainable code, optimizing frontend
            performance, and creating seamless user experiences across
            different devices. I continuously improve my skills and enjoy
            building modern web applications.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[["15+", "CRM modules"], ["20+", "Reusable components"], ["10+", "APIs integrated"]].map(([n, l]) => (
              <div key={l}><p className="text-3xl font-extrabold">{n}</p><p className="text-sm text-neutral-500">{l}</p></div>
            ))}
          </div>
        </SpotCard></Reveal>
        <Reveal delay={0.1} className="md:col-span-2"><SpotCard className="h-full">
          <p className="text-sm text-neutral-500">Bulk lead assignment</p>
          <p className="mt-2 text-5xl font-extrabold"><Counter to={1000} suffix="+" /></p>
          <p className="mt-2 text-sm text-neutral-500">leads distributed in one operation</p>
        </SpotCard></Reveal>

        <Reveal delay={0.1} className="md:col-span-2"><SpotCard className="h-full">
          <p className="text-sm text-neutral-500">Reuseable Component</p>
          <p className="mt-2 text-5xl font-extrabold"><Counter to={25} suffix="+" /></p>
          <p className="mt-2 text-sm text-neutral-500">components created</p>
        </SpotCard></Reveal>

         <Reveal delay={0.1} className="md:col-span-2"><SpotCard className="h-full">
          <p className="text-sm text-neutral-500">Module Features</p>
          <p className="mt-2 text-5xl font-extrabold"><Counter to={50} suffix="+" /></p>
          <p className="mt-2 text-sm text-neutral-500">features implemented</p>
        </SpotCard></Reveal>

         <Reveal delay={0.1} className="md:col-span-2"><SpotCard className="h-full">
          <p className="text-sm text-neutral-500">Third-Party APIs</p>
          <p className="mt-2 text-5xl font-extrabold"><Counter to={20} suffix="+" /></p>
          <p className="mt-2 text-sm text-neutral-500">APIs integrated</p>
        </SpotCard></Reveal>
        

        <Reveal delay={0.2} className="md:col-span-2"><SpotCard className="h-full">
          <p className="text-sm text-neutral-500">Education</p>
          <p className="mt-2 text-lg font-bold">{education.degree}</p>
          <p className="text-sm text-neutral-500">{education.school}</p>
          <p className="mt-3 inline-block rounded-full bg-black px-3 py-1 text-sm font-semibold text-white dark:bg-white dark:text-black">{education.score}</p>
        </SpotCard></Reveal>
      </div>
    </section>
  );
}
