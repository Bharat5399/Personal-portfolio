import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { CircuitBoard, Cloud, Code2, Cpu, Database, GitBranch, Layers, Radio, Server, Sparkles, Wifi, Zap } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal, SectionHeader, Serif } from "./ui";

const electronics = [
  { Icon: Zap, label: "Circuits", detail: "Circuit design and analysis" },
  { Icon: CircuitBoard, label: "PCB boards", detail: "Board design, from my PCB design internship" },
  { Icon: Cpu, label: "Microcontrollers", detail: "ESP32 and Arduino" },
  { Icon: Wifi, label: "IoT", detail: "Sensors, GPS and GSM modules" },
];

const software = [
  { Icon: Code2, label: "Programming", detail: "C++, JavaScript, Python, SQL" },
  { Icon: Layers, label: "Full stack", detail: "React, Node.js and Express" },
  { Icon: Database, label: "Databases & APIs", detail: "MongoDB and REST APIs" },
  { Icon: Cloud, label: "Cloud & DevOps", detail: "AWS, Linux, Docker, CI/CD" },
];

function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 150, damping: 18 });
  return (
    <motion.div
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Side({
  title,
  kicker,
  Icon,
  items,
  color,
}: {
  title: string;
  kicker: string;
  Icon: typeof Cpu;
  items: typeof electronics;
  color: string;
}) {
  return (
    <TiltCard className="h-full">
      <article className="glass relative h-full overflow-hidden rounded-[28px] p-7 sm:p-9">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-40 blur-3xl"
          style={{ background: `radial-gradient(closest-side, ${color}, transparent)` }}
          aria-hidden
        />
        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line-strong bg-ink/60" style={{ color }}>
          <Icon size={22} />
        </span>
        <p className="eyebrow mt-6">{kicker}</p>
        <h3 className="mt-2 font-display text-[28px] font-semibold tracking-tight">{title}</h3>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2">
          {items.map(({ Icon: I, label, detail }) => (
            <li key={label} className="rounded-2xl border border-line bg-ink/50 p-4 transition-colors hover:border-line-strong">
              <I size={18} style={{ color }} />
              <p className="mt-3 text-[15px] font-medium">{label}</p>
              <p className="mt-1 text-[13px] leading-snug text-faint">{detail}</p>
            </li>
          ))}
        </ul>
      </article>
    </TiltCard>
  );
}

/** Animated signal lines that join both halves into the Data Science badge. */
function Bridge() {
  return (
    <div className="relative flex items-center justify-center py-4 lg:py-0">
      <svg className="absolute inset-y-0 -left-8 hidden h-full w-[calc(100%+4rem)] lg:block" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="bridge-g" x1="0" x2="1">
            <stop offset="0" stopColor="#7aa7ff" />
            <stop offset="0.5" stopColor="#38e1f5" />
            <stop offset="1" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
        {[90, 150, 210].map((y) => (
          <path key={y} d={`M0 ${y} C 35 ${y}, 35 150, 50 150 S 65 ${y}, 100 ${y}`} fill="none" stroke="url(#bridge-g)" strokeWidth="1.5" className="flow-line" vectorEffect="non-scaling-stroke" opacity="0.9" />
        ))}
      </svg>
      <svg className="absolute inset-0 h-full w-full lg:hidden" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <path d="M50 0 L50 100" stroke="#38e1f5" strokeWidth="1" className="flow-line" vectorEffect="non-scaling-stroke" opacity="0.7" />
      </svg>
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[200px] rounded-[26px] border border-cyan/40 bg-ink/80 p-5 text-center shadow-[0_0_60px_-10px_rgba(56,225,245,0.55)] backdrop-blur-xl"
      >
        <span className="mx-auto grid h-11 w-11 animate-float place-items-center rounded-full bg-gradient-to-br from-iris to-violet text-ink">
          <Sparkles size={20} />
        </span>
        <p className="eyebrow mt-4 !text-cyan">Honours</p>
        <p className="mt-1 font-display text-xl font-semibold leading-tight tracking-tight">Data Science</p>
        <p className="mt-2 text-[12.5px] leading-snug text-muted">Where sensor data meets software that understands it.</p>
      </motion.div>
    </div>
  );
}

export default function Engineering() {
  return (
    <section id="engineering" data-scene="chip" aria-labelledby="eng-title" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeader
          id="eng-title"
          index="02"
          label="Engineering × Technology"
          title={
            <>
              Hardware that senses. <Serif>Software that thinks.</Serif>
            </>
          }
          lead="My degree is in Electronics and Telecommunication, and my work today is in software. Honours in Data Science sits right between the two."
        />
        <div className="grid gap-6 lg:grid-cols-[1fr_220px_1fr] lg:gap-8">
          <Reveal className="h-full">
            <Side title="Electronics Engineering" kicker="Hardware" Icon={Radio} items={electronics} color="#fbbf77" />
          </Reveal>
          <Bridge />
          <Reveal className="h-full" delay={0.1}>
            <Side title="Software Engineering" kicker="Software" Icon={Server} items={software} color="#38e1f5" />
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <p className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-faint">
            <GitBranch size={14} className="text-iris" />
            The Smart Helmet project below is where both sides meet: ESP32 hardware that locks the engine and sends SMS alerts.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
