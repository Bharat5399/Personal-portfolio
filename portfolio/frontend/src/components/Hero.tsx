import { lazy, Suspense, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, FileDown, MapPin } from "lucide-react";
import { profile } from "../data/profile";
import { useCan3D } from "../hooks/useMediaQuery";
import { GithubIcon, LeetcodeIcon, LinkedinIcon, Serif } from "./ui";
import portrait from "../assets/photo/bharat-portrait.webp";
import portraitSm from "../assets/photo/bharat-portrait-380.webp";

const HeroScene = lazy(() => import("./HeroScene"));

const ease = [0.16, 1, 0.3, 1] as const;
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

const facts = [
  { k: "2", v: "Full-stack apps built and deployed" },
  { k: "150+", v: "DSA problems solved in C++" },
  { k: "6", v: "Certificates and courses" },
  { k: "2026", v: "B.E. graduate, E&TC" },
];

function StaticOrb() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden>
      <div className="relative h-[78%] aspect-square">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(169,181,255,0.35),transparent_60%),radial-gradient(circle_at_70%_75%,rgba(242,191,152,0.28),transparent_55%)] blur-2xl" />
        <div className="absolute inset-[8%] rounded-full border border-white/10" />
        <div className="absolute inset-[20%] rounded-full border border-white/[0.07] rotate-12 scale-x-[1.25]" />
      </div>
    </div>
  );
}

export default function Hero() {
  const can3D = useCan3D();
  const [sceneReady, setSceneReady] = useState(false);

  // Gentle tilt on the portrait card.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 });

  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-16 md:pt-36 lg:min-h-[100svh] lg:pb-10 flex flex-col">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-70" aria-hidden />
      <div
        className="pointer-events-none absolute -top-48 left-1/2 h-[620px] w-[1100px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(125,140,255,0.22), transparent)" }}
        aria-hidden
      />

      <div className="container-x relative grid flex-1 items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
        <div className="relative z-10 order-2 lg:order-1">
          <motion.p {...fadeUp(0.05)} className="mb-6 inline-flex items-center gap-2.5 rounded-full glass px-3.5 py-1.5 text-xs text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-mint opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            {profile.openTo}
          </motion.p>

          <motion.h1
            {...fadeUp(0.12)}
            id="hero-title"
            className="font-display text-[clamp(2.6rem,7vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
          >
            Bharat Rathod
            <span className="mt-3 block text-[clamp(1.35rem,3vw,2.15rem)] font-medium leading-[1.15] tracking-[-0.03em] text-muted">
              Full Stack Developer who builds web apps <Serif>end to end.</Serif>
            </span>
          </motion.h1>

          <motion.p {...fadeUp(0.22)} className="mt-7 max-w-xl text-[17px] leading-relaxed text-muted">
            {profile.intro}
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary group">
              View projects <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href={profile.resumeUrl} download="Bharat-Rathod-Resume.pdf" className="btn-ghost">
              <FileDown size={16} /> Download resume
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.38)} className="mt-9 flex items-center gap-5 text-muted">
            <a href={profile.social.github} target="_blank" rel="noreferrer" className="hover:text-fg transition-colors" aria-label="GitHub profile">
              <GithubIcon size={20} />
            </a>
            <a href={profile.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-fg transition-colors" aria-label="LinkedIn profile">
              <LinkedinIcon size={20} />
            </a>
            <a href={profile.social.leetcode} target="_blank" rel="noreferrer" className="hover:text-fg transition-colors" aria-label="LeetCode profile">
              <LeetcodeIcon size={20} />
            </a>
            <span className="h-4 w-px bg-line-strong" aria-hidden />
            <span className="inline-flex items-center gap-1.5 text-sm">
              <MapPin size={14} /> {profile.location}
            </span>
          </motion.div>
        </div>

        {/* Stage: 3D scene behind, portrait in front */}
        <div
          className="relative order-1 lg:order-2 mx-auto w-full max-w-[520px] aspect-[1/1] sm:aspect-[6/5] lg:aspect-[5/6] lg:max-w-none"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mx.set((e.clientX - r.left) / r.width - 0.5);
            my.set((e.clientY - r.top) / r.height - 0.5);
          }}
          onPointerLeave={() => {
            mx.set(0);
            my.set(0);
          }}
        >
          <div className="absolute -inset-[12%] lg:-inset-[18%]">
            {can3D ? (
              <>
                {!sceneReady && <StaticOrb />}
                <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: sceneReady ? 1 : 0 }} transition={{ duration: 1.2 }}>
                  <Suspense fallback={null}>
                    <HeroScene onReady={() => setSceneReady(true)} />
                  </Suspense>
                </motion.div>
              </>
            ) : (
              <StaticOrb />
            )}
          </div>

          <motion.figure
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.2, ease }}
            style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
            className="absolute left-1/2 top-1/2 w-[58%] max-w-[300px] -translate-x-1/2 -translate-y-1/2 lg:left-[6%] lg:top-auto lg:bottom-[4%] lg:translate-x-0 lg:translate-y-0 lg:w-[54%] lg:max-w-[320px]"
          >
            <div className="relative rounded-[26px] p-[6px] glass shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
              <img
                src={portrait}
                srcSet={`${portraitSm} 380w, ${portrait} 760w`}
                sizes="(min-width: 1024px) 320px, 58vw"
                width={760}
                height={930}
                alt="Portrait of Bharat Rathod"
                fetchPriority="high"
                decoding="async"
                className="block aspect-[4/5] w-full rounded-[21px] object-cover object-top"
              />
              <figcaption className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-line-strong bg-ink px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
                B.E. E&amp;TC · Pune
              </figcaption>
            </div>
          </motion.figure>
        </div>
      </div>

      <div className="container-x relative z-10 mt-16 lg:mt-12">
      <motion.dl
        {...fadeUp(0.5)}
        className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4"
      >
        {facts.map((f) => (
          <div key={f.v} className="bg-ink/90 px-5 py-5 backdrop-blur">
            <dt className="sr-only">{f.v}</dt>
            <dd className="font-display text-2xl font-semibold tracking-tight">{f.k}</dd>
            <dd className="mt-1 text-[13px] leading-snug text-faint">{f.v}</dd>
          </div>
        ))}
      </motion.dl>
      </div>
    </section>
  );
}
