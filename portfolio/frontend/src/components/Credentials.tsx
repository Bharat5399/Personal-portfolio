import { useState } from "react";
import { Award, GraduationCap, Expand } from "lucide-react";
import { achievements, certifications } from "../data/certifications";
import { education } from "../data/journey";
import Lightbox from "./Lightbox";
import { Reveal, SectionHeader, Serif } from "./ui";

export default function Credentials() {
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section id="credentials" aria-labelledby="credentials-title" className="relative py-24 md:py-32 border-t border-line">
      <div className="container-x">
        <SectionHeader
          id="credentials-title"
          index="05"
          label="Education and credentials"
          title={
            <>
              Education, certificates <Serif>and awards.</Serif>
            </>
          }
        />

        {/* Education */}
        <Reveal>
          <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
            <GraduationCap size={18} className="text-iris" /> Education
          </h3>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {education.map((e, i) => (
            <Reveal key={e.school} delay={i * 0.05}>
              <article className={`h-full rounded-2xl border p-6 ${i === 0 ? "border-line-strong bg-gradient-to-br from-iris/[0.08] to-transparent" : "border-line bg-panel/60"}`}>
                <p className="font-mono text-xs text-faint">{e.period}</p>
                <h4 className="mt-3 font-display text-[17px] font-semibold leading-snug tracking-tight">{e.degree}</h4>
                <p className="mt-1.5 text-sm text-muted">{e.school}</p>
                <p className="mt-5 inline-flex rounded-full border border-line-strong px-3 py-1 font-mono text-xs">{e.score}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Certifications */}
        <Reveal className="mt-16">
          <h3 className="mb-5 font-display text-lg font-semibold tracking-tight">Certificates and courses</h3>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 0.05}>
              <button
                type="button"
                onClick={() => setZoom({ src: c.image, alt: `Certificate: ${c.title}` })}
                className="group block h-full w-full overflow-hidden rounded-2xl border border-line bg-panel/60 text-left transition-all hover:-translate-y-0.5 hover:border-line-strong"
                aria-label={`View certificate: ${c.title}`}
              >
                <div className="relative overflow-hidden border-b border-line bg-white/[0.02]">
                  <img src={c.image} alt="" loading="lazy" decoding="async" className="block aspect-[16/10] w-full object-cover object-top opacity-85 transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-100" />
                  <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-ink/80 text-muted opacity-0 transition-opacity group-hover:opacity-100">
                    <Expand size={13} />
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] uppercase tracking-[0.12em] text-faint">{c.type}</span>
                    <span className="font-mono text-[11px] text-faint">{c.date}</span>
                  </div>
                  <h4 className="mt-2 font-display text-[15.5px] font-semibold leading-snug tracking-tight">{c.title}</h4>
                  <p className="mt-1 text-sm text-muted">{c.org}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {/* Achievements */}
        <Reveal className="mt-16">
          <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
            <Award size={18} className="text-peach" /> Achievements
          </h3>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05}>
              <article className="h-full rounded-2xl border border-line bg-panel/60 p-6">
                <h4 className="font-display text-[17px] font-semibold tracking-tight">{a.title}</h4>
                <p className="mt-2 text-[15px] text-muted">{a.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
      <Lightbox src={zoom?.src ?? null} alt={zoom?.alt ?? ""} onClose={() => setZoom(null)} />
    </section>
  );
}
