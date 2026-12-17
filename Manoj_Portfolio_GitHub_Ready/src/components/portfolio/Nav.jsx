import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV } from "../../content";
import { Logo, scrollToId } from "./ui";

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => { setScrolled(window.scrollY > 40); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => { setOpen(false); scrollToId(id); };

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${scrolled || open ? "bg-[#060a18]/75 backdrop-blur-xl border-b border-line" : "border-b border-transparent"}`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <button data-testid="nav-logo" onClick={() => go("top")} className="flex items-center gap-3">
          <Logo />
          <span className="text-sm font-medium tracking-tight">Manoj Kumar Singh</span>
        </button>
        <ul className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => (
            <li key={n.id}>
              <button data-testid={`nav-link-${n.id}`} onClick={() => go(n.id)} className="link-underline text-sm text-muted hover:text-white transition-colors">
                {n.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="hidden lg:block">
          <button data-testid="nav-cta" onClick={() => go("contact")} className="btn btn-primary !py-2.5">Let's talk</button>
        </div>
        <button data-testid="nav-menu-toggle" aria-label="Menu" onClick={() => setOpen((o) => !o)} className="lg:hidden rounded-full border border-line p-2.5">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            data-testid="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden px-5"
          >
            {NAV.map((n) => (
              <li key={n.id} className="border-t border-line">
                <button data-testid={`mobile-nav-${n.id}`} onClick={() => go(n.id)} className="w-full py-4 text-left font-display text-3xl">
                  {n.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
