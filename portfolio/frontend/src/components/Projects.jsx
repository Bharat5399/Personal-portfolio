import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="work" className="py-24 md:py-32 border-t border-[var(--color-border)]">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="font-[var(--font-display)] font-semibold text-3xl md:text-4xl mb-3">
            Selected work
          </h2>
          <p className="text-[var(--color-text-muted)] max-w-md">
            Two full-stack builds, end to end — architecture, APIs and deployment included.
          </p>
        </motion.div>

        <div className="flex flex-col gap-8">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="grid md:grid-cols-2 gap-0 rounded-2xl border border-[var(--color-border)] overflow-hidden"
            >
              <div
                className={`p-8 md:p-10 flex flex-col justify-center bg-[var(--color-bg-panel)] ${
                  i % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <span className="text-sm text-[var(--color-accent)] mb-3">{project.tagline}</span>
                <h3 className="font-[var(--font-display)] font-semibold text-2xl mb-4">{project.name}</h3>
                <p className="text-[var(--color-text-muted)] leading-relaxed mb-6">{project.description}</p>

                <ul className="space-y-2 mb-6">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm text-[var(--color-text-muted)]">
                      <span className="mt-2 w-1 h-1 rounded-full bg-[var(--color-accent)] shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-7">
                  {project.stack.map((s) => (
                    <span key={s} className="text-xs text-[var(--color-text-faint)] border border-[var(--color-border)] rounded-full px-3 py-1">
                      {s}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium border border-[var(--color-border-strong)] rounded-full px-5 py-2.5 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    <GithubIcon size={16} /> Code
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium rounded-full px-5 py-2.5 text-[#0a0c11]"
                      style={{ background: "linear-gradient(100deg, var(--color-accent), var(--color-accent-violet))" }}
                    >
                      <ExternalLink size={16} /> Live demo
                    </a>
                  )}
                </div>
              </div>

              <div
                className={`relative min-h-[260px] flex items-center justify-center p-10 ${
                  i % 2 === 1 ? "md:order-1" : ""
                }`}
                style={{
                  background:
                    "radial-gradient(120% 120% at 20% 20%, rgba(108,124,255,0.14), transparent 60%), var(--color-bg-raised)",
                }}
              >
                <span className="font-[var(--font-display)] font-bold text-[var(--color-border-strong)] text-[clamp(2.5rem,6vw,4rem)] select-none">
                  {project.name}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
