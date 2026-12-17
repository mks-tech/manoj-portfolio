import { ArrowUpRight, Linkedin, Mail, Phone } from "lucide-react";
import { PROFILE } from "../../content";
import { Logo, Reveal } from "./ui";

export const Contact = () => {
  const contactHref = PROFILE.email
    ? `mailto:${PROFILE.email}`
    : PROFILE.linkedin;

  return (
    <section id="contact" data-testid="contact-section" className="relative overflow-hidden border-t border-line py-24 md:py-36">
      <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#3b6cff]/15 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <Reveal>
          <p className="eyebrow">06 — Contact</p>

          <h2 className="mt-6 max-w-5xl font-display text-5xl leading-[0.98] sm:text-6xl lg:text-8xl">
            Let’s build better processes <em className="text-accent">together.</em>
          </h2>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            Whether you’re a recruiter, a team lead or someone with an idea worth building — I’d be glad to connect and explore how I can contribute.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-14 grid gap-4 md:grid-cols-2">

          <a
            data-testid="contact-linkedin"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="card group flex items-center justify-between p-6"
          >
            <span className="flex items-center gap-4">
              <Linkedin size={20} className="text-accent" />
              <span>
                <span className="block text-sm text-muted">LinkedIn</span>
                <span className="block">in/jobm</span>
              </span>
            </span>
            <ArrowUpRight size={18} />
          </a>

          <a
            data-testid="contact-email"
            href={contactHref}
            className="card flex items-center gap-4 p-6"
          >
            <Mail size={20} className="text-accent" />
            <span>
              <span className="block text-sm text-muted">Email</span>
              <span className="block">{PROFILE.email}</span>
            </span>
          </a>

          <a
            data-testid="contact-phone"
            href={`tel:${(PROFILE.phone || "+918617712689").replace(/\s/g, "")}`}
            className="card group flex items-center justify-between p-6"
          >
            <span className="flex items-center gap-4">
              <Phone size={20} className="text-accent" />
              <span>
                <span className="block text-sm text-muted">Mobile</span>
                <span className="block">{PROFILE.phone || "+91 8617712689"}</span>
              </span>
            </span>
            <ArrowUpRight size={18} />
          </a>

          <a
            data-testid="contact-button"
            href={contactHref}
            target={PROFILE.email ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="btn btn-primary justify-center !rounded-3xl !py-6 text-base"
          >
            Get in touch <ArrowUpRight size={18} />
          </a>

        </Reveal>
      </div>
    </section>
  );
};

export const Footer = () => (
  <footer data-testid="footer" className="border-t border-line">
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-10">
      <div className="flex items-start gap-4">
        <Logo className="h-11 w-11 shrink-0" />
        <div>
          <p className="font-medium">
            Manoj Kumar Singh <span className="text-muted">| Personal Portfolio</span>
          </p>
          <p className="mt-1 font-display text-xl italic text-white/85">
            “Building Skills. Improving Processes. Creating Digital Solutions.”
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 text-sm text-muted md:items-end">
        <a
          data-testid="footer-linkedin"
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline inline-flex items-center gap-2 hover:text-white"
        >
          <Linkedin size={14} /> LinkedIn
        </a>
        <p>© {new Date().getFullYear()} Manoj Kumar Singh. All rights reserved.</p>
      </div>
    </div>
  </footer>
);
