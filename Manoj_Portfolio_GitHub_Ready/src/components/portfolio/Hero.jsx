import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Linkedin } from "lucide-react";
import { PROFILE } from "../../content";
import { scrollToId } from "./ui";

const ease = [0.22, 1, 0.36, 1];

const MaskLine = ({ children, delay, className = "" }) => (
  <span className="block overflow-hidden pb-[0.08em]">
    <motion.span className={`block ${className}`} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.2, delay, ease }}>
      {children}
    </motion.span>
  </span>
);

const Fade = ({ children, delay, className = "" }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay, ease }}>
    {children}
  </motion.div>
);

const Portrait = () => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };

  return (
    <div onMouseMove={onMove} onMouseLeave={reset} style={{ perspective: 1200 }} className="relative mx-auto w-full max-w-[380px]">
      <motion.div
        data-testid="hero-portrait"
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        initial={{ clipPath: "inset(100% 0 0 0 round 28px)" }}
        animate={{ clipPath: "inset(0% 0 0 0 round 28px)" }}
        transition={{ duration: 1.4, delay: 0.5, ease }}
        className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-line bg-[#0b1226]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(110,168,255,0.35),transparent_60%)]" />
        {PROFILE.photo ? (
          <img src={PROFILE.photo} alt={PROFILE.name} className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <span className="font-display text-[7rem] leading-none text-white/90">MKS</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">Profile photo placeholder</span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#060a18] to-transparent" />
        <div style={{ transform: "translateZ(50px)" }} className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-line bg-[#060a18]/70 px-4 py-3 backdrop-blur-xl">
          <div>
            <p className="text-sm font-medium">Management Trainee</p>
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted">Genpact</p>
          </div>
          <span className="flex items-center gap-2 font-mono text-[11px] text-accent"><span className="pulse-dot h-2 w-2 rounded-full bg-[#6ea8ff]" />Open to connect</span>
        </div>
      </motion.div>
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[40px] border border-line" />
    </div>
  );
};

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yImg = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section id="top" ref={ref} data-testid="hero-section" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="grid-lines absolute inset-0" />
      <div className="absolute -top-40 right-[-10%] h-[600px] w-[600px] rounded-full bg-[#3b6cff]/20 blur-[140px]" />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        <motion.div style={{ y: yText }} className="lg:col-span-8">
          <Fade delay={0.1} className="mb-8 flex flex-wrap gap-2">
            {PROFILE.roles.map((r) => (
              <span key={r} className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">{r}</span>
            ))}
          </Fade>
          <h1 data-testid="hero-name" className="font-display text-[3.4rem] leading-[0.92] sm:text-7xl lg:text-[8.2rem]">
            <MaskLine delay={0.25}>{PROFILE.first}</MaskLine>
            <MaskLine delay={0.4} className="italic text-accent">{PROFILE.last}.</MaskLine>
          </h1>
          <Fade delay={0.9} className="mt-10 max-w-2xl">
            <p data-testid="hero-headline" className="text-xl leading-snug text-white sm:text-2xl">“{PROFILE.headline}”</p>
            <p className="mt-5 text-base leading-relaxed text-muted">{PROFILE.intro}</p>
          </Fade>
          <Fade delay={1.1} className="mt-10 flex flex-wrap items-center gap-3">
            <a data-testid="hero-download-resume" href={PROFILE.resume} download className="btn btn-primary"><Download size={16} />Download Resume</a>
            <button data-testid="hero-view-work" onClick={() => scrollToId("work")} className="btn btn-ghost">View My Work<ArrowUpRight size={16} /></button>
            <button data-testid="hero-contact" onClick={() => scrollToId("contact")} className="btn btn-ghost">Contact Me</button>
            <a data-testid="hero-linkedin" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="btn btn-ghost !px-3.5"><Linkedin size={16} /></a>
          </Fade>
        </motion.div>
        <motion.div style={{ y: yImg }} className="lg:col-span-4 lg:pt-16">
          <Portrait />
        </motion.div>
      </div>
      <Fade delay={1.4} className="relative mx-auto mt-20 hidden max-w-7xl items-center gap-3 px-10 md:flex">
        <ArrowDown size={14} className="text-accent" />
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">Scroll to explore</span>
      </Fade>
    </section>
  );
};
