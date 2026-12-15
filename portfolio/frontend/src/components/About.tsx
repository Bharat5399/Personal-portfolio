import { about } from "../data/profile";
import { coreCS } from "../data/skills";
import { Reveal, SectionHeader, Serif } from "./ui";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="about-title"
          index="01"
          label="About"
          title={
            <>
              An engineer who learned to ship <Serif>real software.</Serif>
            </>
          }
        />
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 self-start">
            <dl className="divide-y divide-line rounded-2xl border border-line bg-panel/60">
              {about.facts.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-6 px-5 py-4">
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className="text-right text-[15px]">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6">
              <p className="eyebrow mb-3">Core CS</p>
              <ul className="flex flex-wrap gap-2">
                {coreCS.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="space-y-6">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className={`leading-[1.75] ${i === 0 ? "text-xl text-fg md:text-[22px] md:leading-[1.6]" : "text-[17px] text-muted"}`}>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
