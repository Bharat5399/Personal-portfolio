import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen, ChevronRight, Expand, Info } from "lucide-react";
import { projects, type Project } from "../data/projects";
import Lightbox from "./Lightbox";
import { GithubIcon, Reveal, SectionHeader, Serif } from "./ui";

const tabs = ["Problem", "Features", "Architecture", "My role"] as const;
type Tab = (typeof tabs)[number];

function Gallery({ project }: { project: Project }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState<string | null>(null);
  const shot = project.shots[i];

  return (
    <div>
      <div className="group relative overflow-hidden rounded-2xl border border-line-strong bg-ink shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-1.5 border-b border-line bg-panel px-4 py-2.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 truncate font-mono text-[11px] text-faint">{shot.caption}</span>
        </div>
        <button type="button" onClick={() => setZoom(shot.src)} className="relative block w-full" aria-label={`Enlarge screenshot: ${shot.caption}`}>
          <AnimatePresence mode="wait">
            <motion.img
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              loading="lazy"
              decoding="async"
              width={1400}
              height={820}
              initial={{ opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </AnimatePresence>
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1.5 text-xs text-muted opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
            <Expand size={12} /> Enlarge
          </span>
        </button>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2" role="tablist" aria-label={`${project.name} screenshots`}>
        {project.shots.map((s, idx) => (
          <button
            key={s.src}
            type="button"
            role="tab"
            aria-selected={idx === i}
            aria-label={s.caption}
            onClick={() => setI(idx)}
            className={`overflow-hidden rounded-lg border transition-all ${idx === i ? "border-white/40" : "border-line opacity-50 hover:opacity-90"}`}
          >
            <img src={s.src} alt="" loading="lazy" className="block aspect-[16/10] w-full object-cover object-top" />
          </button>
        ))}
      </div>
      <Lightbox src={zoom} alt={shot.alt} onClose={() => setZoom(null)} />
    </div>
  );
}

function TabBody({ project, tab }: { project: Project; tab: Tab }) {
  if (tab === "Problem")
    return (
      <div className="space-y-5">
        <p className="text-[17px] leading-relaxed text-fg/90">{project.problem}</p>
        <p className="text-[15px] leading-relaxed text-muted">{project.architecture.summary}</p>
      </div>
    );
  if (tab === "Features")
    return (
      <ul className="space-y-3">
        {project.features.map((f) => (
          <li key={f} className="flex gap-3 text-[15px] leading-relaxed text-muted">
            <ChevronRight size={16} className="mt-1 shrink-0" style={{ color: project.accent }} />
            {f}
          </li>
        ))}
      </ul>
    );
  if (tab === "Architecture")
    return (
      <div>
        <ol className="grid gap-2 sm:grid-cols-2">
          {project.architecture.layers.map((l, idx) => (
            <li key={l.name} className="relative rounded-xl border border-line bg-ink/60 p-4">
              <span className="font-mono text-[10px] text-faint">L{idx + 1}</span>
              <p className="mt-1 font-display text-[15px] font-semibold tracking-tight">{l.name}</p>
              <p className="mt-1 text-[13px] leading-snug text-muted">{l.detail}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[14px] leading-relaxed text-faint">{project.architecture.summary}</p>
      </div>
    );
  return (
    <ul className="space-y-3">
      {project.contribution.map((c) => (
        <li key={c} className="flex gap-3 text-[15px] leading-relaxed text-muted">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: project.accent }} />
          {c}
        </li>
      ))}
    </ul>
  );
}

function ProjectCase({ project, flip }: { project: Project; flip: boolean }) {
  const [tab, setTab] = useState<Tab>("Problem");
  const tabId = (t: Tab) => `${project.id}-tab-${t.replace(/\s/g, "-").toLowerCase()}`;

  return (
    <article aria-labelledby={`${project.id}-name`} className="relative rounded-[28px] border border-line bg-gradient-to-b from-panel/80 to-ink-2/40 p-5 sm:p-8 lg:p-10">
      <div
        className="pointer-events-none absolute -top-px left-10 right-10 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)` }}
        aria-hidden
      />
      <header className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow mb-3">
            <span style={{ color: project.accent }}>{project.index}</span> / Featured project
          </p>
          <h3 id={`${project.id}-name`} className="font-display text-[clamp(1.9rem,4vw,2.8rem)] font-semibold leading-none tracking-[-0.035em]">
            {project.name}
          </h3>
          <p className="mt-2 text-muted">{project.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className={l.kind === "github" ? "btn-primary !py-2.5 !px-4" : "btn-ghost !py-2.5 !px-4"}
            >
              {l.kind === "github" ? <GithubIcon size={15} /> : l.kind === "docs" ? <BookOpen size={15} /> : <ArrowUpRight size={15} />}
              {l.label}
            </a>
          ))}
        </div>
      </header>

      <div className={`grid gap-8 lg:gap-10 ${flip ? "lg:grid-cols-[0.85fr_1.15fr] lg:[&>*:first-child]:order-2" : "lg:grid-cols-[1.15fr_0.85fr]"}`}>
        <Gallery project={project} />

        <div className="flex flex-col">
          <div role="tablist" aria-label={`${project.name} details`} className="mb-6 flex gap-1 overflow-x-auto rounded-full border border-line p-1 [scrollbar-width:none]">
            {tabs.map((t) => (
              <button
                key={t}
                id={tabId(t)}
                type="button"
                role="tab"
                aria-selected={tab === t}
                aria-controls={`${project.id}-panel`}
                onClick={() => setTab(t)}
                className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${tab === t ? "text-ink" : "text-muted hover:text-fg"}`}
              >
                {tab === t && <motion.span layoutId={`${project.id}-tab`} className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                <span className="relative">{t}</span>
              </button>
            ))}
          </div>

          <div id={`${project.id}-panel`} role="tabpanel" aria-labelledby={tabId(tab)} className="min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
                <TabBody project={project} tab={tab} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-auto pt-8">
            <p className="eyebrow mb-3">Built with</p>
            <ul className="flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <li key={s} className="rounded-md border border-line bg-ink/50 px-2 py-1 font-mono text-[11.5px] text-muted">
                  {s}
                </li>
              ))}
            </ul>
            {project.note && (
              <p className="mt-5 flex gap-2 text-[13px] leading-relaxed text-faint">
                <Info size={14} className="mt-0.5 shrink-0" /> {project.note}
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 md:py-32 border-t border-line">
      <div className="container-x">
        <SectionHeader
          id="projects-title"
          index="03"
          label="Featured projects"
          title={
            <>
              Two products, built and <Serif>deployed.</Serif>
            </>
          }
          lead="Each one has a live demo and public source code. Open the tabs to see the problem, the architecture and exactly what I did."
        />
        <div className="space-y-10 md:space-y-14">
          {projects.map((p, i) => (
            <Reveal key={p.id} y={30}>
              <ProjectCase project={p} flip={i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
