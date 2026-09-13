import { motion } from "framer-motion";
import { skillGroups, coreSubjects } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 border-t border-[var(--color-border)]">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="font-[var(--font-display)] font-semibold text-3xl md:text-4xl mb-12"
        >
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: gi * 0.05 }}
              className="rounded-2xl border border-[var(--color-border)] p-6 hover:border-[var(--color-border-strong)] transition-colors"
            >
              <h3 className="text-[var(--color-text)] font-medium mb-4">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm text-[var(--color-text-muted)] border border-[var(--color-border)] rounded-full px-3 py-1.5 hover:border-[var(--color-accent)] hover:text-[var(--color-text)] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-dashed border-[var(--color-border)] p-6"
        >
          <h3 className="text-[var(--color-text-faint)] text-sm mb-4">Core subjects</h3>
          <div className="flex flex-wrap gap-2">
            {coreSubjects.map((s, i) => (
              <span key={s} className="text-sm text-[var(--color-text-muted)] flex items-center gap-2">
                {s}
                {i < coreSubjects.length - 1 && <span className="text-[var(--color-text-faint)]">/</span>}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
