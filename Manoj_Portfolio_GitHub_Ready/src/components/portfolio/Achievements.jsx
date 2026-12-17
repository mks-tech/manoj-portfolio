import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { Award, Lightbulb, Medal, PartyPopper, Star } from "lucide-react";
import { Reveal, SectionHead } from "./ui";

const Counter = ({ to }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(to);
  useEffect(() => {
    if (!inView) return undefined;
    const c = animate(0, to, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{val}</span>;
};

const Tile = ({ className = "", delay = 0, children, testid }) => (
  <Reveal delay={delay} className={className}>
    <div data-testid={testid} className="card group relative h-full overflow-hidden p-7 md:p-8">{children}</div>
  </Reveal>
);

export const Achievements = () => (
  <section id="achievements" data-testid="achievements-section" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
    <SectionHead index="03" eyebrow="Recognition" title="Proof in" accent="results." />
    <div className="grid gap-4 md:grid-cols-4 md:grid-rows-[auto_auto_auto]">
      <Tile testid="achievement-lean-ideas" className="md:col-span-2 md:row-span-2">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#3b6cff]/25 blur-[90px] transition-transform duration-700 group-hover:scale-125" />
        <div className="relative flex h-full flex-col justify-between gap-10">
          <Lightbulb className="text-accent" size={28} />
          <div>
            <p className="font-display text-[7rem] leading-none md:text-[10rem]"><Counter to={36} /><span className="text-accent">+</span></p>
            <p className="mt-4 text-xl font-medium">Client-approved Lean ideas</p>
            <p className="mt-2 max-w-sm text-sm text-muted">Practical improvements identified, proposed and approved by clients.</p>
          </div>
        </div>
      </Tile>
      <Tile testid="achievement-7-star" className="md:col-span-2" delay={0.08}>
        <div className="flex flex-col-reverse items-start justify-between gap-6 sm:flex-row">
          <div>
            <p className="eyebrow">A first</p>
            <p className="mt-4 font-display text-4xl md:text-5xl"><span className="whitespace-nowrap">First 7-Star</span> <em className="text-accent">Lean Certified</em></p>
          </div>
          <div className="flex shrink-0 gap-0.5 pt-1">
            {Array.from({ length: 7 }).map((_, i) => <Star key={i} size={14} className="fill-[#6ea8ff] text-accent" />)}
          </div>
        </div>
      </Tile>
      <Tile testid="achievement-cheers" delay={0.16}>
        <PartyPopper className="text-accent" size={24} />
        <p className="mt-8 text-lg font-medium">Cheers & Team Rewards</p>
        <p className="mt-2 text-sm text-muted">Recognised by peers and leadership.</p>
      </Tile>
      <Tile testid="achievement-silver" delay={0.24}>
        <Medal className="text-accent" size={24} />
        <p className="mt-8 text-lg font-medium">Silver Awards</p>
        <p className="mt-2 text-sm text-muted">Plus performance recognitions.</p>
      </Tile>
      <Tile testid="achievement-values" className="md:col-span-4" delay={0.1}>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Award className="text-accent" size={24} />
            <p className="text-lg font-medium">Recognised for</p>
          </div>
          <div className="flex flex-wrap gap-x-10 gap-y-2">
            {["Innovation", "Continuous Learning", "Integrity"].map((v) => (
              <span key={v} className="font-display text-3xl italic md:text-4xl">{v}</span>
            ))}
          </div>
        </div>
      </Tile>
    </div>
  </section>
);
