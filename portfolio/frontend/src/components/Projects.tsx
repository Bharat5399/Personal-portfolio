import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Award, BookOpen, ChevronRight, Expand, Info, X } from "lucide-react";
import { projects, type Project } from "../data/projects";
import HelmetDiagram from "./HelmetDiagram";
import Lightbox from "./Lightbox";
import { GithubIcon, Reveal, SectionHeader, Serif } from "./ui";

function Links({ project, compact = false }: { project: Project; compact?: boolean }) {
  // On the card: one live link and the GitHub link. The case study shows every link.
  const live = project.links.find((l) => l.kind === "live");
  const gh = project.links.find((l) => l.kind === "github");
  const list = compact ? [live, gh].filter((l): l is NonNullable<typeof l> => !!l) : project.links;
  return (
    <>
      {list.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer"
          className={`${l.kind === "live" ? "btn-primary" : "btn-ghost"} !px-4 !py-2.5 !text-[13px]`}
          aria-label={`${l.label}: ${project.name} (opens in a new tab)`}
        >
          {l.kind === "github" ? <GithubIcon size={15} /> : l.kind === "docs" ? <BookOpen size={15} /> : <ArrowUpRight size={15} />}
          {l.kind === "github" ? "GitHub" : l.label}
        </a>
      ))}
    </>
  );
}

function Preview({ project }: { project: Project }) {
  if (!project.shots.length) return <HelmetDiagram className="block aspect-[16/10] w-full" />;
  const s = project.shots[0];
  return (
    <img
      src={s.src}
      alt={s.alt}
      loading="lazy"
      decoding="async"
      width={1400}
      height={875}
      className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
    />
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 160, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 160, damping: 20 });
  const gx = useTransform(mx, (v) => `${v * 100}%`);
  const gy = useTransform(my, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, rgba(255,255,255,0.09), transparent 55%)`;

  return (
    <motion.article
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-line bg-panel/55 backdrop-blur-xl transition-[border-color,box-shadow] duration-500 hover:border-line-strong"
      aria-labelledby={`p-${project.id}`}
    >
      <motion.div className="pointer-events-none absolute inset-0 z-20" style={{ background: glare }} aria-hidden />
      <div
        className="pointer-events-none absolute -inset-px rounded-[26px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ boxShadow: `inset 0 0 0 1px ${project.accent}55, 0 30px 80px -40px ${project.accent}` }}
        aria-hidden
      />
      <button type="button" onClick={onOpen} className="relative block overflow-hidden border-b border-line text-left" aria-label={`Open case study: ${project.name}`}>
        <Preview project={project} />
        <span className="absolute left-4 top-4 rounded-full border border-line-strong bg-ink/80 px-3 py-1 font-mono text-[11px] text-muted backdrop-blur">
          {project.index} · {project.kind}
        </span>
        {!project.shots.length && (
          <span className="absolute bottom-3 right-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-faint">System block diagram</span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 id={`p-${project.id}`} className="font-display text-[24px] font-semibold leading-tight tracking-tight">
          {project.name}
        </h3>
        <p className="mt-1.5 text-[15px] font-medium" style={{ color: project.accent }}>
          {project.tagline}
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.problem}</p>
        {project.achievement && (
          <p className="mt-4 flex gap-2 rounded-xl border border-amber-300/25 bg-amber-300/[0.06] px-3.5 py-2.5 text-[13px] leading-snug text-amber-100/90">
            <Award size={16} className="mt-0.5 shrink-0 text-amber-300" /> {project.achievement}
          </p>
        )}
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technology stack">
          {project.stack.map((s) => (
            <li key={s} className="rounded-md border border-line bg-ink/60 px-2 py-1 font-mono text-[11.5px] text-muted">
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-7">
          <Links project={project} compact />
          <button type="button" onClick={onOpen} className="btn-ghost !px-4 !py-2.5 !text-[13px]">
            <Info size={15} /> Case study
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function CaseStudy({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState<string | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="cs-title"
      className="m-auto max-h-[92vh] w-[min(980px,94vw)] overflow-y-auto rounded-[26px] border border-line-strong bg-ink-2 p-0 text-fg backdrop:bg-black/75 backdrop:backdrop-blur-md"
    >
      {project && (
        <div className="relative p-6 sm:p-9">
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-line-strong bg-ink/80 hover:border-cyan/50"
            aria-label="Close case study"
          >
            <X size={17} />
          </button>
          <p className="eyebrow" style={{ color: project.accent }}>
            {project.index} · {project.kind}
          </p>
          <h3 id="cs-title" className="mt-3 pr-12 font-display text-[clamp(1.6rem,3.5vw,2.3rem)] font-semibold leading-tight tracking-tight">
            {project.name}
          </h3>
          <p className="mt-2 text-muted">{project.tagline}</p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {project.shots.length ? (
              project.shots.map((s) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => setZoom(s.src)}
                  className="group relative overflow-hidden rounded-xl border border-line"
                  aria-label={`Enlarge screenshot: ${s.caption}`}
                >
                  <img src={s.src} alt={s.alt} loading="lazy" className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                  <span className="absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-2.5 py-1 text-[11px] text-muted">
                    <Expand size={11} /> {s.caption}
                  </span>
                </button>
              ))
            ) : (
              <div className="overflow-hidden rounded-xl border border-line sm:col-span-2">
                <HelmetDiagram className="block w-full" />
              </div>
            )}
          </div>

          <div className="mt-9 grid gap-9 md:grid-cols-2">
            <div>
              <h4 className="eyebrow mb-3">The problem</h4>
              <p className="text-[15px] leading-relaxed text-fg/90">{project.problem}</p>
              {project.architecture && (
                <>
                  <h4 className="eyebrow mb-3 mt-8">How it works</h4>
                  <p className="text-[15px] leading-relaxed text-muted">{project.architecture.summary}</p>
                  <ol className="mt-4 grid grid-cols-2 gap-2">
                    {project.architecture.layers.map((l, i) => (
                      <li key={l.name} className="rounded-xl border border-line bg-panel/60 p-3">
                        <p className="font-mono text-[11px] text-faint">0{i + 1}</p>
                        <p className="mt-1 text-sm font-medium">{l.name}</p>
                        <p className="mt-0.5 text-[12.5px] leading-snug text-faint">{l.detail}</p>
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </div>
            <div>
              <h4 className="eyebrow mb-3">Features</h4>
              <ul className="space-y-2.5">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-[14.5px] leading-relaxed text-muted">
                    <ChevronRight size={16} className="mt-1 shrink-0" style={{ color: project.accent }} />
                    {f}
                  </li>
                ))}
              </ul>
              {project.contribution && (
                <>
                  <h4 className="eyebrow mb-3 mt-8">What I did</h4>
                  <ul className="space-y-2.5">
                    {project.contribution.map((c) => (
                      <li key={c} className="flex gap-2.5 text-[14.5px] leading-relaxed text-muted">
                        <ChevronRight size={16} className="mt-1 shrink-0 text-faint" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>

          {(project.note || project.achievement) && (
            <p className="mt-8 rounded-xl border border-line bg-panel/50 px-4 py-3 text-[13px] leading-relaxed text-faint">
              {project.achievement ?? project.note}
            </p>
          )}
          {project.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              <Links project={project} />
            </div>
          )}
          <Lightbox src={zoom} alt={`${project.name} screenshot`} onClose={() => setZoom(null)} />
        </div>
      )}
    </dialog>
  );
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  return (
    <section id="projects" data-scene="code" aria-labelledby="projects-title" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeader
          id="projects-title"
          index="04"
          label="Featured projects"
          title={
            <>
              Things I've built, <Serif>end to end.</Serif>
            </>
          }
          lead="Production-style full stack applications, plus a research project presented at IGNITE-2026. Open a case study for the features, the architecture and my part in it."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.08} className={`h-full ${i === 2 ? "md:col-span-2 lg:col-span-1" : ""}`}>
              <ProjectCard project={p} onOpen={() => setOpen(p)} />
            </Reveal>
          ))}
        </div>
      </div>
      <CaseStudy project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
