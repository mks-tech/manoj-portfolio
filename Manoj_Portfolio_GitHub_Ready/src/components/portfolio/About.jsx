import Marquee from "react-fast-marquee";
import { ABOUT_POINTS, MARQUEE } from "../../content";
import { Reveal, SectionHead } from "./ui";

export const Ticker = () => (
  <div data-testid="marquee" className="border-y border-line py-6">
    <Marquee speed={28} gradient gradientColor="#060a18" gradientWidth={80} autoFill>
      {MARQUEE.map((m) => (
        <span key={m} className="mx-8 flex items-center gap-8 font-display text-3xl italic text-white/80 md:text-5xl">
          {m}<span className="text-accent not-italic text-2xl">✦</span>
        </span>
      ))}
    </Marquee>
  </div>
);

export const About = () => (
  <section id="about" data-testid="about-section" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
    <SectionHead index="01" eyebrow="About" title="Precision in process," accent="curiosity in digital." />
    <div className="grid gap-12 md:grid-cols-12">
      <Reveal className="md:col-span-7 md:col-start-4">
        <p className="text-xl leading-relaxed text-white/90 md:text-2xl">
          I’m a finance operations professional with experience across <span className="text-accent">banking and finance</span> processes, specialising in
          <span className="text-accent"> Accounts Payable</span> and <span className="text-accent">Quality Control</span>. Beyond my own queue, I support my team,
          manage process flow and take on SME responsibilities.
        </p>
        <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
          I approach every task with a continuous-improvement, problem-solving mindset — the kind that has turned everyday friction into client-approved Lean ideas.
          Outside the ledger, I’m exploring AI tools, automation and digital product development to build solutions that make work simpler.
        </p>
      </Reveal>
    </div>
    <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
      {ABOUT_POINTS.map((p, i) => (
        <Reveal key={p.t} delay={i * 0.08} className="h-full">
          <div data-testid={`about-point-${i}`} className="group h-full bg-[#060a18] p-7 transition-colors duration-500 hover:bg-[#0b1226]">
            <span className="font-mono text-xs text-accent">0{i + 1}</span>
            <h3 className="mt-6 text-lg font-medium">{p.t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{p.d}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);
