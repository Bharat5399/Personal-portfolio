import { motion } from "framer-motion";
import { journey } from "../data/journey";

export default function Journey() {
  return (
    <section id="journey" className="py-24 md:py-32 border-t border-[var(--color-border)]">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="font-[var(--font-display)] font-semibold text-3xl md:text-4xl mb-14"
        >
          Learning journey
        </motion.h2>

        <div className="relative max-w-2xl">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[var(--color-border)]" />
          <div className="flex flex-col gap-10">
            {journey.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="relative pl-8"
              >
                <span
                  className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2"
                  style={{ borderColor: "var(--color-accent)", background: "var(--color-bg)" }}
                />
                <p className="text-sm text-[var(--color-accent)] mb-1">{step.date}</p>
                <h3 className="font-medium text-[var(--color-text)] leading-snug mb-1">{step.title}</h3>
                <p className="text-sm text-[var(--color-text-muted)]">{step.place}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
