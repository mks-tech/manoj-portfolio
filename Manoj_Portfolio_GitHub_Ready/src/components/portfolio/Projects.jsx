import { ArrowUpRight, Plus } from "lucide-react";
import { PROJECTS } from "../../content";
import { Reveal, SectionHead } from "./ui";

const ProjectCard = ({ p, i }) => (
  <Reveal delay={i * 0.1}>
    <a data-testid={`project-card-${i}`} href={p.url} target="_blank" rel="noopener noreferrer" className="group grid gap-8 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-7">
        <div className="relative overflow-hidden rounded-[26px] border border-line bg-[#0b1226] p-2.5 shadow-[0_40px_120px_-40px_rgba(59,108,255,0.45)]">
          <div className="flex items-center gap-1.5 px-3 pb-2.5 pt-1">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" /><span className="h-2.5 w-2.5 rounded-full bg-white/20" /><span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="ml-3 truncate font-mono text-[11px] text-muted">{p.url.replace("https://", "")}</span>
          </div>
          <div className="aspect-[16/10] overflow-hidden rounded-[18px]">
            <img src={p.image} alt={`${p.title} website screenshot`} loading="lazy" className="h-full w-full object-cover object-top transition-transform [transition-duration:1.2s] ease-out group-hover:scale-[1.04]" />
          </div>
        </div>
      </div>
      <div className="lg:col-span-5 lg:pl-6">
        <p className="eyebrow">{String(i + 1).padStart(2, "0")} · {p.type}</p>
        <h3 className="mt-4 font-display text-5xl md:text-6xl">{p.title}</h3>
        <p className="mt-5 text-base leading-relaxed text-muted">{p.description}</p>
        <span data-testid={`project-link-${i}`} className="btn btn-ghost mt-8 group-hover:border-[#6ea8ff] group-hover:text-accent">
          Visit live site<ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </a>
  </Reveal>
);

export const Projects = () => (
  <section id="work" data-testid="projects-section" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
    <SectionHead index="05" eyebrow="Selected Work" title="Ideas, shipped as" accent="digital experiences." />
    <div className="space-y-24">
      {PROJECTS.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}
    </div>
    <Reveal className="mt-20">
      <div data-testid="projects-next" className="flex items-center gap-4 rounded-3xl border border-dashed border-white/15 p-6 text-muted">
        <span className="grid h-10 w-10 place-items-center rounded-full border border-line"><Plus size={16} /></span>
        <p className="text-sm">More projects in progress — this space grows with every new build.</p>
      </div>
    </Reveal>
  </section>
);
