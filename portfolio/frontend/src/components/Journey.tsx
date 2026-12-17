import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { MapPin } from "lucide-react";
import { useRef } from "react";
import { milestones } from "../data/journey";
import { story } from "../data/profile";
import { Reveal, SectionHeader, Serif } from "./ui";
import headshot from "../assets/photo/bharat-headshot.webp";
import headshotSm from "../assets/photo/bharat-headshot-380.webp";

function Portrait() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 16 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 16 });
  return (
    <motion.figure
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="relative mx-auto w-full max-w-[340px]"
    >
      <div className="absolute -inset-6 rounded-[36px] bg-[radial-gradient(closest-side,rgba(56,225,245,0.22),transparent)] blur-2xl" aria-hidden />
      <div className="relative rounded-[28px] p-[6px] glass shadow-[0_40px_90px_-30px_rgba(0,0,0,0.95)]">
        <img
          src={headshot}
          srcSet={`${headshotSm} 380w, ${headshot} 760w`}
          sizes="340px"
          width={760}
          height={950}
          loading="lazy"
          decoding="async"
          alt="Portrait of Bharat Rathod"
          className="block aspect-[4/5] w-full rounded-[22px] object-cover object-top"
        />
        <figcaption className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-line-strong bg-ink px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
          Full Stack Developer
        </figcaption>
      </div>
    </motion.figure>
  );
}

function Pathway() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <ol ref={ref} className="relative mt-24 md:mt-32">
      {/* The pathway line: a faint track and a glowing line drawn by scroll. */}
      <div className="absolute bottom-0 left-[19px] top-0 w-px bg-line md:left-1/2" aria-hidden />
      <motion.div
        className="absolute bottom-0 left-[19px] top-0 w-[2px] origin-top bg-gradient-to-b from-iris via-cyan to-violet shadow-[0_0_18px_rgba(56,225,245,0.7)] md:left-1/2 md:-translate-x-[0.5px]"
        style={{ scaleY: draw }}
        aria-hidden
      />
      {milestones.map((m, i) => {
        const right = i % 2 === 1;
        return (
          <li key={m.step} className="relative pb-14 last:pb-0 md:grid md:grid-cols-2 md:gap-16 md:pb-20">
            <span
              className="absolute left-[19px] top-6 z-10 grid h-4 w-4 -translate-x-1/2 place-items-center rounded-full border border-cyan/60 bg-ink md:left-1/2"
              aria-hidden
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_12px_#38e1f5]" />
            </span>
            <motion.div
              initial={{ opacity: 0, rotateX: -25, y: 40 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformPerspective: 1000 }}
              className={`ml-12 md:ml-0 ${right ? "md:col-start-2" : "md:col-start-1 md:text-right"}`}
            >
              <article className="group glass rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-cyan/30 sm:p-7">
                <div className={`flex items-center gap-3 ${right ? "" : "md:flex-row-reverse"}`}>
                  <span className="font-mono text-xs text-cyan">{m.step}</span>
                  <span className="h-px w-8 bg-line-strong" aria-hidden />
                  {m.period && <span className="font-mono text-xs text-faint">{m.period}</span>}
                </div>
                <h3 className={`mt-4 flex items-center gap-2 font-display text-2xl font-semibold tracking-tight ${right ? "" : "md:flex-row-reverse"}`}>
                  <MapPin size={18} className="shrink-0 text-iris" /> {m.place}
                </h3>
                <p className="mt-1 text-sm font-medium text-fg/80">{m.title}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{m.detail}</p>
              </article>
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}

export default function Journey() {
  return (
    <section id="journey" data-scene="path" aria-labelledby="journey-title" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeader
          id="journey-title"
          index="01"
          label="About me"
          title={
            <>
              From engineering fundamentals <Serif>to production software.</Serif>
            </>
          }
        />

        <div className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <Portrait />
          </Reveal>
          <div>
            {story.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className={`text-[17px] leading-relaxed ${i === 0 ? "text-fg/90" : "text-muted"} ${i ? "mt-5" : ""}`}>{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
                {story.facts.map((f) => (
                  <div key={f.label} className="bg-ink/85 px-5 py-4 backdrop-blur">
                    <dt className="eyebrow !text-[10px]">{f.label}</dt>
                    <dd className="mt-1.5 text-[15px] font-medium">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        <Pathway />
      </div>
    </section>
  );
}
