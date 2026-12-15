import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Image as ImageIcon } from "lucide-react";
import { journey } from "../data/journey";
import Lightbox from "./Lightbox";
import { Reveal, SectionHeader, Serif } from "./ui";

const kindColor: Record<string, string> = {
  Education: "text-iris border-iris/30",
  "Virtual experience": "text-peach border-peach/30",
  Conference: "text-mint border-mint/30",
  Learning: "text-muted border-line-strong",
};

export default function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section id="journey" aria-labelledby="journey-title" className="relative py-24 md:py-32 border-t border-line">
      <div className="container-x">
        <SectionHeader
          id="journey-title"
          index="04"
          label="Experience and journey"
          title={
            <>
              Milestones <Serif>so far.</Serif>
            </>
          }
          lead="Education, a conference paper, a virtual job simulation and my project work, newest first, each labelled for what it is."
        />

        <ol ref={ref} className="relative ml-2 md:ml-0 md:pl-0">
          <span className="absolute left-[7px] top-2 bottom-2 w-px bg-line md:left-[calc(9rem+7px)]" aria-hidden />
          <motion.span
            style={{ scaleY }}
            className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-iris to-peach md:left-[calc(9rem+7px)]"
            aria-hidden
          />
          {journey.map((item, i) => (
            <li key={item.title} className="relative grid gap-2 pb-12 pl-9 last:pb-0 md:grid-cols-[9rem_1fr] md:gap-0 md:pl-0">
              <span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-ink bg-fg ring-1 ring-line-strong md:left-[9rem]" aria-hidden />
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-faint md:pt-1">{item.date}</p>
              <Reveal delay={i * 0.04} className="md:pl-12">
                <div className="rounded-2xl border border-line bg-panel/60 p-5 sm:p-6 transition-colors hover:border-line-strong">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-2.5 py-0.5 text-[11px] ${kindColor[item.kind]}`}>{item.kind}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold tracking-tight sm:text-xl">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted">{item.place}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.detail}</p>
                  {item.image && (
                    <button
                      type="button"
                      onClick={() => setZoom({ src: item.image!, alt: `Certificate: ${item.title}` })}
                      className="mt-4 inline-flex items-center gap-2 text-sm text-iris link-underline"
                    >
                      <ImageIcon size={14} /> View certificate
                    </button>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
      <Lightbox src={zoom?.src ?? null} alt={zoom?.alt ?? ""} onClose={() => setZoom(null)} />
    </section>
  );
}
