import { useState, type PointerEvent } from "react";
import { motion } from "framer-motion";
import { Braces, Cloud, Database, LayoutTemplate, Server, Wrench, type LucideIcon } from "lucide-react";
import { skillGroups, type ProjectId } from "../data/skills";
import { Reveal, SectionHeader, Serif } from "./ui";

const icons: Record<string, LucideIcon> = {
  languages: Braces,
  frontend: LayoutTemplate,
  backend: Server,
  database: Database,
  cloud: Cloud,
  tools: Wrench,
};

const filters: { id: "all" | ProjectId; label: string }[] = [
  { id: "all", label: "All skills" },
  { id: "axovest", label: "Used in Axovest" },
  { id: "gyansetu", label: "Used in GyanSetu" },
];

function spotlight(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

export default function Skills() {
  const [filter, setFilter] = useState<"all" | ProjectId>("all");

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-24 md:py-32 border-t border-line">
      <div className="container-x">
        <SectionHeader
          id="skills-title"
          index="02"
          label="Skills"
          title={
            <>
              Tools I use, and <Serif>where I used them.</Serif>
            </>
          }
          lead="No percentage bars. Pick a project to see which skills it actually uses in its code."
        />

        <Reveal className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter skills by project">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                filter === f.id ? "text-ink" : "text-muted hover:text-fg border border-line"
              }`}
            >
              {filter === f.id && (
                <motion.span layoutId="skill-filter" className="absolute inset-0 -z-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              <span className="relative">{f.label}</span>
            </button>
          ))}
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, gi) => {
            const Icon = icons[g.id] ?? Wrench;
            return (
              <Reveal key={g.id} delay={gi * 0.05}>
                <article
                  onPointerMove={spotlight}
                  className="group relative h-full overflow-hidden rounded-2xl border border-line bg-panel/60 p-6 transition-colors hover:border-line-strong"
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: "radial-gradient(340px circle at var(--x) var(--y), rgba(169,181,255,0.09), transparent 60%)" }}
                    aria-hidden
                  />
                  <div className="relative">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-ink text-iris">
                        <Icon size={18} strokeWidth={1.6} />
                      </span>
                      <span className="font-mono text-[11px] text-faint">{String(g.skills.length).padStart(2, "0")}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold tracking-tight">{g.title}</h3>
                    <p className="mt-1.5 text-sm text-faint">{g.blurb}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {g.skills.map((s) => {
                        const on = filter === "all" || s.usedIn?.includes(filter);
                        return (
                          <li
                            key={s.name}
                            className={`rounded-lg border px-2.5 py-1.5 text-[13px] transition-all duration-300 ${
                              on ? "border-line-strong bg-white/[0.04] text-fg" : "border-line text-faint opacity-40"
                            }`}
                          >
                            {s.name}
                            {s.note && <span className="ml-1.5 text-[11px] text-faint">({s.note})</span>}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
