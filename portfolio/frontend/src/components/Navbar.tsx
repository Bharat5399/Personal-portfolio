import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, FileDown } from "lucide-react";
import { profile } from "../data/profile";
import { useActiveSection } from "../hooks/useActiveSection";

const links = [
  { id: "journey", label: "Journey" },
  { id: "engineering", label: "Engineering" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
const ids = ["home", ...links.map((l) => l.id)];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        className="absolute left-0 top-0 h-[2px] w-full origin-left bg-gradient-to-r from-iris via-cyan to-violet"
        style={{ scaleX: progress }}
        aria-hidden
      />
      <nav
        aria-label="Main"
        className={`transition-all duration-500 ${scrolled || open ? "bg-ink/75 backdrop-blur-xl border-b border-line" : "border-b border-transparent"}`}
      >
        <div className="container-x flex h-16 items-center justify-between">
          <a href="#home" className="group flex items-center gap-2.5">
            <span aria-hidden className="grid h-8 w-8 place-items-center rounded-lg border border-line-strong bg-panel font-display text-[13px] font-bold tracking-tight text-gradient">
              BR
            </span>
            <span className="sr-only sm:not-sr-only font-display text-[15px] font-medium tracking-tight">Bharat Rathod</span>
          </a>

          <ul className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? "true" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                    active === l.id ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.06] border border-line"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href={profile.resumeUrl} download="Bharat-Rathod-Resume.pdf" className="btn-ghost !py-2 !px-4 hidden sm:inline-flex">
              <FileDown size={15} /> Resume
            </a>
            <button
              type="button"
              className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-line-strong"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden overflow-hidden border-t border-line"
            >
              <ul className="container-x flex flex-col py-4">
                {links.map((l) => (
                  <li key={l.id}>
                    <a
                      href={`#${l.id}`}
                      onClick={(e) => {
                        // Close the menu first (it locks page scroll), then scroll to the section.
                        e.preventDefault();
                        setOpen(false);
                        setTimeout(() => {
                          document.getElementById(l.id)?.scrollIntoView({ behavior: "smooth" });
                          history.replaceState(null, "", `#${l.id}`);
                        }, 60);
                      }}
                      className={`flex items-center justify-between py-3.5 font-display text-2xl tracking-tight border-b border-line ${
                        active === l.id ? "text-fg" : "text-muted"
                      }`}
                    >
                      {l.label}
                      <span className="font-mono text-xs text-faint">#{l.id}</span>
                    </a>
                  </li>
                ))}
                <li className="pt-5">
                  <a href={profile.resumeUrl} download="Bharat-Rathod-Resume.pdf" className="btn-primary w-full">
                    <FileDown size={16} /> Download resume
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
