import { motion } from "framer-motion";

export const Logo = ({ className = "h-9 w-9" }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <rect width="64" height="64" rx="16" fill="#0b1226" />
    <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" fill="none" stroke="#6EA8FF" strokeOpacity=".5" strokeWidth="1.5" />
    <path d="M15 46V19l10 14 10-14v27" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M41 44l9-11" stroke="#6EA8FF" strokeWidth="4.5" strokeLinecap="round" />
    <circle cx="50" cy="22" r="4" fill="#6EA8FF" />
  </svg>
);

export const Reveal = ({ children, delay = 0, className = "", y = 28 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export const SectionHead = ({ index, eyebrow, title, accent }) => (
  <Reveal className="mb-14 md:mb-20 grid gap-6 md:grid-cols-12 items-end">
    <div className="md:col-span-3 flex items-center gap-3">
      <span className="font-mono text-xs text-muted">{index}</span>
      <span className="h-px w-10 bg-white/20" />
      <span className="eyebrow">{eyebrow}</span>
    </div>
    <h2 className="md:col-span-9 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.02]">
      {title} {accent && <em className="text-accent">{accent}</em>}
    </h2>
  </Reveal>
);

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -70, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
};
