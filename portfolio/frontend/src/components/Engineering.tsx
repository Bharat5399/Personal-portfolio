import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Binary, Cloud, Database, Layout, Server, Sparkles } from "lucide-react";
import { Reveal, SectionHeader, Serif } from "./ui";

interface Pillar {
  Icon: typeof Server;
  title: string;
  detail: string;
  tools: string[];
  color: string;
  featured?: boolean;
}

const pillars: Pillar[] = [
  {
    Icon: Layout,
    title: "Frontend Engineering",
    detail: "Component-driven, responsive interfaces with predictable state.",
    tools: ["React.js", "Redux Toolkit", "Tailwind CSS", "HTML5 / CSS3"],
    color: "#38e1f5",
  },
  {
    Icon: Server,
    title: "Backend & APIs",
    detail: "REST APIs where the server, not the browser, is trusted: auth, validation, payments.",
    tools: ["Node.js", "Express.js", "REST APIs", "JWT Auth"],
    color: "#7aa7ff",
  },
  {
    Icon: Database,
    title: "Databases",
    detail: "Schemas designed around how data is read, and updates that stay consistent.",
    tools: ["MongoDB", "Mongoose", "SQL"],
    color: "#a78bfa",
  },
  {
    Icon: Cloud,
    title: "Cloud & DevOps",
    detail: "Shipping to real hosts, automating repetitive work and debugging what breaks in production.",
    tools: ["AWS", "Linux", "Shell Scripting", "Docker", "CI/CD", "Git"],
    color: "#60e3b0",
  },
  {
    Icon: Binary,
    title: "Problem Solving",
    detail: "Data structures and algorithms in C++, on top of core CS fundamentals.",
    tools: ["DSA (C++)", "OOP", "DBMS", "OS", "Networks"],
    color: "#f0abfc",
  },
  {
    Icon: Sparkles,
    title: "Honours in Data Science",
    detail: "An Honours programme taken alongside my B.E., working with data in Python and SQL.",
    tools: ["Python", "SQL", "Data analysis"],
    color: "#38e1f5",
    featured: true,
  },
];

function PillarCard({ p }: { p: Pillar }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 150, damping: 18 });
  return (
    <motion.article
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
      className={`glass group relative h-full overflow-hidden rounded-[24px] p-6 transition-colors duration-500 hover:border-line-strong sm:p-7 ${
        p.featured ? "!border-cyan/40 shadow-[0_0_60px_-20px_rgba(56,225,245,0.5)]" : ""
      }`}
    >
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-45"
        style={{ background: `radial-gradient(closest-side, ${p.color}, transparent)` }}
        aria-hidden
      />
      <span className="grid h-11 w-11 place-items-center rounded-2xl border border-line-strong bg-ink/60" style={{ color: p.color }}>
        <p.Icon size={20} />
      </span>
      {p.featured && <p className="eyebrow mt-5 !text-cyan">Academic highlight</p>}
      <h3 className={`${p.featured ? "mt-1.5" : "mt-5"} font-display text-[20px] font-semibold tracking-tight`}>{p.title}</h3>
      <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{p.detail}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5">
        {p.tools.map((t) => (
          <li key={t} className="rounded-md border border-line bg-ink/60 px-2 py-1 font-mono text-[11.5px] text-muted">
            {t}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export default function Engineering() {
  return (
    <section id="engineering" data-scene="network" aria-labelledby="eng-title" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeader
          id="eng-title"
          index="02"
          label="What I do"
          title={
            <>
              I engineer software <Serif>end to end.</Serif>
            </>
          }
          lead="From the interface to the API, the database and the deployment. Here's how I work across the stack."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.06} className="h-full">
              <PillarCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
