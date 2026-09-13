import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { profile } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 border-t border-[var(--color-border)]">
      <div className="container grid md:grid-cols-[1fr_0.8fr] gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-[var(--font-display)] font-semibold text-3xl md:text-4xl mb-8">
            About
          </h2>
          <div className="space-y-5 max-w-xl">
            {profile.about.map((para, i) => (
              <p key={i} className="text-[var(--color-text-muted)] leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="self-start rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-panel)] p-7"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="flex items-center justify-center w-10 h-10 rounded-lg" style={{ background: "var(--color-accent-soft)" }}>
              <GraduationCap size={20} color="var(--color-accent)" />
            </span>
            <span className="text-sm text-[var(--color-text-faint)]">Education</span>
          </div>
          <h3 className="font-[var(--font-display)] font-medium text-lg leading-snug mb-2">
            {profile.education.degree}
          </h3>
          <p className="text-[var(--color-text-muted)] text-sm mb-1">{profile.education.college}</p>
          <div className="flex items-center gap-3 mt-4 pt-4 border-t border-[var(--color-border)] text-sm text-[var(--color-text-faint)]">
            <span>{profile.education.duration}</span>
            <span className="w-1 h-1 rounded-full bg-[var(--color-text-faint)]" />
            <span>{profile.education.detail}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
