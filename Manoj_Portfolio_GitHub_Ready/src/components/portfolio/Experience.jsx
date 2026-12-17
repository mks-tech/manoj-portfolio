import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { EXPERIENCE } from "../../content";
import { Reveal, SectionHead } from "./ui";

export const Experience = () => (
  <section id="experience" data-testid="experience-section" className="relative border-t border-line bg-[#080d1f] py-24 md:py-36">
    <div className="mx-auto max-w-7xl px-5 md:px-10">
      <SectionHead index="02" eyebrow="Experience" title="Where the work" accent="happens." />
      <div className="relative md:pl-[25%]">
        <motion.span
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-[7px] top-2 bottom-0 w-px origin-top bg-gradient-to-b from-[#6ea8ff] to-transparent md:left-[calc(25%+7px)]"
        />
        {EXPERIENCE.map((e) => (
          <Reveal key={e.org} className="relative pl-10">
            <span className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2 border-[#6ea8ff] bg-[#060a18]" />
            <div data-testid="experience-card" className="card p-7 md:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="eyebrow">{e.tag}</p>
                  <h3 className="mt-3 font-display text-4xl md:text-5xl">{e.org}</h3>
                  <p className="mt-2 text-lg text-white/85">{e.role}</p>
                </div>
                <span className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">Current role</span>
              </div>
              <ul className="mt-8 grid gap-4 md:grid-cols-2">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted md:text-base">
                    <Check size={18} className="mt-0.5 shrink-0 text-accent" />{p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
