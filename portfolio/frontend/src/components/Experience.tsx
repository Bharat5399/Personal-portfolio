import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Award, BadgeCheck, Briefcase, Expand, FlaskConical, GraduationCap, Sparkles, Trophy } from "lucide-react";
import { timeline, type TimelineKind } from "../data/journey";
import { certifications, courses } from "../data/certifications";
import Lightbox from "./Lightbox";
import { Reveal, SectionHeader, Serif } from "./ui";

const kindStyle: Record<TimelineKind, { Icon: typeof Briefcase; color: string }> = {
  Internship: { Icon: Briefcase, color: "#7aa7ff" },
  Research: { Icon: FlaskConical, color: "#fbbf77" },
  Achievement: { Icon: Trophy, color: "#fbbf77" },
  Honours: { Icon: Sparkles, color: "#a78bfa" },
  Education: { Icon: GraduationCap, color: "#38e1f5" },
};

export default function Experience() {
  const line = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: line, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section id="experience" data-scene="helix" aria-labelledby="exp-title" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeader
          id="exp-title"
          index="05"
          label="Experience and achievements"
          title={
            <>
              Internships, research <Serif>and milestones.</Serif>
            </>
          }
        />

        <ol ref={line} className="relative mx-auto max-w-4xl">
          <div className="absolute bottom-0 left-[19px] top-0 w-px bg-line md:left-1/2" aria-hidden />
          <motion.div
            className="absolute bottom-0 left-[19px] top-0 w-[2px] origin-top bg-gradient-to-b from-cyan via-iris to-violet shadow-[0_0_18px_rgba(56,225,245,0.6)] md:left-1/2 md:-translate-x-[0.5px]"
            style={{ scaleY: fill }}
            aria-hidden
          />
          {timeline.map((t, i) => {
            const { Icon, color } = kindStyle[t.kind];
            const right = i % 2 === 0;
            return (
              <li key={`${t.title}-${t.org}`} className="relative pb-10 last:pb-0 md:grid md:grid-cols-2 md:gap-14">
                <span
                  className="absolute left-[19px] top-5 z-10 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full border bg-ink md:left-1/2"
                  style={{ borderColor: `${color}80`, color, boxShadow: `0 0 22px -6px ${color}` }}
                  aria-hidden
                >
                  <Icon size={16} />
                </span>
                <motion.div
                  initial={{ opacity: 0, x: right ? 40 : -40, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-70px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className={`ml-14 md:ml-0 ${right ? "md:col-start-2" : "md:col-start-1"}`}
                >
                  <article className="glass rounded-2xl p-5 transition-colors duration-300 hover:border-line-strong sm:p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.14em]" style={{ color, background: `${color}1a` }}>
                        {t.kind}
                      </span>
                      {t.date && <span className="font-mono text-xs text-faint">{t.date}</span>}
                    </div>
                    <h3 className="mt-3 font-display text-[18px] font-semibold leading-snug tracking-tight">{t.title}</h3>
                    <p className="mt-1 text-sm text-muted">{t.org}</p>
                    {t.detail && <p className="mt-3 text-[14px] leading-relaxed text-faint">{t.detail}</p>}
                    {t.image && (
                      <button
                        type="button"
                        onClick={() => setZoom({ src: t.image!, alt: `Certificate: ${t.title}` })}
                        className="mt-4 inline-flex items-center gap-1.5 text-[13px] text-cyan link-underline"
                      >
                        <Expand size={13} /> View certificate
                      </button>
                    )}
                  </article>
                </motion.div>
              </li>
            );
          })}
        </ol>

        {/* Certifications */}
        <Reveal className="mt-24">
          <h3 className="mb-6 flex items-center gap-2 font-display text-xl font-semibold tracking-tight">
            <BadgeCheck size={20} className="text-cyan" /> Certifications
          </h3>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06} className="h-full">
              <button
                type="button"
                onClick={() => setZoom({ src: c.image, alt: `Certificate: ${c.title}` })}
                className="group block h-full w-full overflow-hidden rounded-2xl border border-line bg-panel/55 text-left backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-cyan/40 hover:shadow-[0_30px_60px_-30px_rgba(56,225,245,0.45)]"
                aria-label={`View certificate: ${c.title}`}
              >
                <div className="relative overflow-hidden border-b border-line">
                  <img src={c.image} alt="" loading="lazy" decoding="async" className="block aspect-[16/10] w-full object-cover object-top opacity-85 transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-100" />
                  <span className="absolute left-3 top-3 rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-cyan">
                    {c.type}
                  </span>
                </div>
                <div className="p-5">
                  <p className="font-mono text-xs text-faint">
                    {c.org} · {c.date}
                  </p>
                  <p className="mt-2 font-medium leading-snug">{c.title}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6">
          <div className="flex flex-wrap items-center gap-2 text-sm text-faint">
            <Award size={15} className="text-iris" /> Also completed:
            {courses.map((c) => (
              <button
                key={c.title}
                type="button"
                onClick={() => setZoom({ src: c.image, alt: `Certificate: ${c.title}` })}
                className="chip transition-colors hover:!text-fg hover:border-line-strong"
              >
                {c.title} <span className="text-faint">· {c.org}</span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
      <Lightbox src={zoom?.src ?? null} alt={zoom?.alt ?? ""} onClose={() => setZoom(null)} />
    </section>
  );
}
