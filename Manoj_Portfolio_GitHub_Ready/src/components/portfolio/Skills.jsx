import { BarChart3, Cpu, Workflow } from "lucide-react";
import { SKILLS } from "../../content";
import { Reveal, SectionHead } from "./ui";

const ICONS = [BarChart3, Workflow, Cpu];

export const Skills = () => (
  <section id="skills" data-testid="skills-section" className="border-t border-line bg-[#080d1f] py-24 md:py-36">
    <div className="mx-auto max-w-7xl px-5 md:px-10">
      <SectionHead index="04" eyebrow="Skills" title="A toolkit built on" accent="rigour & range." />
      <div className="grid gap-4 md:grid-cols-3">
        {SKILLS.map((s, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <Reveal key={s.title} delay={i * 0.1} className="h-full">
              <div data-testid={`skill-card-${i}`} className="card h-full p-7 md:p-8 hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-[#6ea8ff]/10"><Icon size={20} className="text-accent" /></span>
                  <span className="font-mono text-xs text-muted">{String(s.items.length).padStart(2, "0")} skills</span>
                </div>
                <h3 className="mt-10 font-display text-3xl">{s.title}</h3>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.items.map((it) => (
                    <li key={it} className="rounded-full border border-line px-3.5 py-1.5 text-sm text-white/85 transition-colors duration-300 hover:border-[#6ea8ff] hover:text-accent">{it}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);
