import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal.jsx";
import Magnetic from "./Magnetic.jsx";
import { profile } from "../data.js";

const field =
  "w-full rounded-2xl border border-black/10 bg-transparent px-5 py-4 outline-none transition focus:border-black dark:border-white/15 dark:focus:border-white";

// "+91 7620444374" -> "917620444374" (wa.me ko sirf digits chahiye)
const WHATSAPP_NUMBER = profile.phone.replace(/\D/g, "");
// "+91 7620444374" -> "tel:+917620444374" (dialer ke liye)
const TEL = "tel:" + profile.phone.replace(/[^\d+]/g, "");

export default function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const form = e.target;
    const d = new FormData(form);

    const text =
      `Hi Sandeep, I found you through your portfolio.\n\n` +
      `*Name:* ${d.get("name")}\n` +
      `*Email:* ${d.get("email")}\n\n` +
      `*Message:*\n${d.get("message")}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );

    setSent(true);
    form.reset();
    setTimeout(() => setSent(false), 4000);
  };

  const info = [
    ["Email", profile.email, `mailto:${profile.email}`],
    ["Phone", profile.phone, TEL],
    ["Location", profile.location],
  ];

  const socials = [
    ["LinkedIn", profile.linkedin],
    ["GitHub", profile.github],
    ["WhatsApp", `https://wa.me/${WHATSAPP_NUMBER}`],
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 pb-12 pt-28">
      <Reveal>
        <div className="rounded-[2rem] border border-black/10 p-5 shadow-soft dark:border-white/10 dark:shadow-soft-dark sm:rounded-[2.5rem] sm:p-14">
          <h2 className="max-w-3xl text-3xl font-extrabold leading-[1.15] tracking-tight min-[400px]:text-4xl sm:text-6xl lg:text-7xl">
            Let's build something great together.
          </h2>

          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            {/* Left: contact info */}
            <div className="space-y-6">
              {info.map(([label, value, href]) => (
                <div key={label}>
                  <p className="text-sm text-neutral-500">{label}</p>
                  {href ? (
                    <a href={href} className="break-all text-xl font-bold underline-offset-4 hover:underline sm:text-2xl">
                      {value}
                    </a>
                  ) : (
                    <p className="text-xl font-bold sm:text-2xl">{value}</p>
                  )}
                </div>
              ))}

              {/* Mobile par bada Call button */}
              <a
                href={TEL}
                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-black py-4 text-lg font-bold text-white shadow-soft dark:bg-white dark:text-black dark:shadow-soft-dark md:hidden"
              >
                <span aria-hidden>📞</span> Call now
              </a>

              <div className="flex flex-wrap gap-3 pt-2">
                {socials.map(([name, href]) => (
                  <Magnetic key={name} strength={0.5}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="block rounded-full border border-black/15 px-5 py-2.5 font-semibold transition-colors hover:bg-black hover:text-white dark:border-white/20 dark:hover:bg-white dark:hover:text-black"
                    >
                      {name}
                    </a>
                  </Magnetic>
                ))}
              </div>
            </div>

            {/* Right: WhatsApp form */}
            <form onSubmit={submit} className="space-y-4">
              <input required name="name" placeholder="Your name" className={field} />
              <input required type="email" name="email" placeholder="Your email" className={field} />
              <textarea required name="message" rows={4} placeholder="Tell me about your project" className={field} />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full rounded-2xl bg-black py-4 font-bold text-white dark:bg-white dark:text-black"
              >
                {sent ? "Opening WhatsApp…" : "Send on WhatsApp"}
              </motion.button>
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  );
}