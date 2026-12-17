import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, FileDown, MapPin } from "lucide-react";
import { useRef } from "react";
import { profile } from "../data/profile";
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from "./ui";

const ease = [0.16, 1, 0.3, 1] as const;
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

// Per-letter colours instead of background-clip text, which breaks on transformed letters.
const gradient = ["#f1f6ff", "#c9dcff", "#9fc0ff", "#7ab0ff", "#5fcdf8", "#38e1f5"];

function AnimatedName({ text, delay = 0, colored = false }: { text: string; delay?: number; colored?: boolean }) {
  return (
    <span aria-hidden className="inline-block">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: "0.5em", rotateX: -80 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.1, delay: delay + i * 0.04, ease }}
          style={{ transformOrigin: "50% 100%", color: colored ? gradient[i % gradient.length] : undefined }}
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // The text drifts up and fades as the camera moves into the next scene.
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      id="home"
      data-scene="core"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-24 pb-24"
    >
      <motion.div style={{ y, opacity }} className="container-x relative z-10">
        <div className="max-w-3xl text-center lg:text-left mx-auto lg:mx-0">
          <motion.p {...fadeUp(0.1)} className="mb-7 inline-flex items-center gap-2.5 rounded-full glass px-3.5 py-1.5 text-xs text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-cyan opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            {profile.openTo}
          </motion.p>

          <h1 id="hero-title" className="font-display font-semibold leading-[0.9] tracking-[-0.04em]" style={{ perspective: 800 }}>
            <span className="sr-only">
              {profile.name}, {profile.heroRole}
            </span>
            <span className="block text-[clamp(3.6rem,15vw,8.5rem)]">
              <AnimatedName text="BHARAT" delay={0.1} colored />
            </span>
            <span className="block text-[clamp(3.6rem,15vw,8.5rem)] text-fg">
              <AnimatedName text="RATHOD" delay={0.3} />
            </span>
          </h1>

          <motion.p
            {...fadeUp(0.55)}
            className="mt-7 font-mono text-[13px] uppercase tracking-[0.22em] text-cyan sm:text-sm"
          >
            <span className="block sm:inline">Electronics Engineer</span>
            <span className="hidden text-faint sm:inline"> | </span>
            <span className="mt-1.5 block sm:mt-0 sm:inline">Full Stack Developer</span>
          </motion.p>

          <motion.p {...fadeUp(0.3)} className="mt-4 font-display text-[clamp(1.35rem,3vw,2.2rem)] font-medium leading-tight tracking-[-0.02em]">
            Building <em className="font-serif font-normal italic text-gradient pr-1">Intelligent</em> Digital Experiences.
          </motion.p>

          <motion.p {...fadeUp(0.7)} className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted">
            <MapPin size={14} className="text-iris" /> {profile.location}
          </motion.p>

          <motion.div {...fadeUp(0.8)} className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a href="#projects" className="btn-primary group">
              Explore My Work <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href={profile.resumeUrl} download="Bharat-Rathod-Resume.pdf" className="btn-ghost">
              <FileDown size={16} /> Download Resume
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.95)} className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
            {[
              { href: profile.social.github, label: "GitHub profile", Icon: GithubIcon },
              { href: profile.social.linkedin, label: "LinkedIn profile", Icon: LinkedinIcon },
              { href: profile.social.leetcode, label: "LeetCode profile", Icon: LeetcodeIcon },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-line-strong bg-ink/40 text-muted backdrop-blur transition-all hover:-translate-y-0.5 hover:border-cyan/50 hover:text-fg"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#journey"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.25em] text-faint hover:text-fg"
        aria-label="Scroll to my journey"
      >
        <span className="relative h-9 w-5 rounded-full border border-line-strong">
          <span className="scroll-dot absolute left-1/2 top-1.5 h-1.5 w-1 -translate-x-1/2 rounded-full bg-cyan" />
        </span>
        Scroll to begin
      </motion.a>
    </section>
  );
}
