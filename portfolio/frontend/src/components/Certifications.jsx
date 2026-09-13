import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Award } from "lucide-react";
import { certifications } from "../data/certifications";

export default function Certifications() {
  const [active, setActive] = useState(null);

  return (
    <section id="certificates" className="py-24 md:py-32 border-t border-[var(--color-border)]">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="font-[var(--font-display)] font-semibold text-3xl md:text-4xl mb-12"
        >
          Certifications
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <motion.button
              key={cert.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              onClick={() => setActive(cert)}
              className="group text-left rounded-xl border border-[var(--color-border)] overflow-hidden hover:border-[var(--color-border-strong)] transition-colors"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[var(--color-bg-panel)]">
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-[var(--color-text-faint)] mb-2">
                  <Award size={13} />
                  <span>{cert.date}</span>
                </div>
                <h3 className="font-medium text-[var(--color-text)] mb-1 leading-snug">{cert.title}</h3>
                <p className="text-sm text-[var(--color-text-muted)]">{cert.org}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${active.title} certificate`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute -top-11 right-0 text-white/80 hover:text-white"
              >
                <X size={26} />
              </button>
              <img
                src={active.image}
                alt={`${active.title} certificate, full size`}
                className="w-full rounded-lg border border-[var(--color-border)]"
              />
              <div className="mt-4 text-center">
                <p className="text-white font-medium">{active.title}</p>
                <p className="text-white/60 text-sm">{active.org} · {active.date}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
