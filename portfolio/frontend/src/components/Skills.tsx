import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { skillGroups } from "../data/skills";
import { usePrefersReducedMotion, useMediaQuery } from "../hooks/useMediaQuery";
import { Reveal, SectionHeader, Serif } from "./ui";

interface Tag {
  name: string;
  group: string;
  color: string;
  base: [number, number, number];
}

/**
 * A 3D sphere of skill tags made with CSS transforms, so every tag is real,
 * selectable text. Drag (or swipe) to spin it; picking a group lights up its tags.
 */
function SkillSphere({ active }: { active: string | null }) {
  const reduced = usePrefersReducedMotion();
  const small = useMediaQuery("(max-width: 640px)");
  const wrap = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const rot = useRef({ x: -0.25, y: 0, vx: 0, vy: reduced ? 0 : 0.0035, dragging: false, lx: 0, ly: 0 });
  const visible = useRef(false);

  const tags = useMemo<Tag[]>(() => {
    const flat = skillGroups.flatMap((g) => g.skills.map((name) => ({ name, group: g.id, color: g.color })));
    const n = flat.length;
    return flat.map((t, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = Math.PI * (3 - Math.sqrt(5)) * i;
      return { ...t, base: [Math.cos(th) * r, y, Math.sin(th) * r] };
    });
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting));
    io.observe(el);
    let raf = 0;
    const R = () => (el.clientWidth / 2) * (el.clientWidth < 480 ? 0.6 : 0.76);

    const render = () => {
      raf = requestAnimationFrame(render);
      const s = rot.current;
      if (!visible.current) return;
      if (!s.dragging) {
        s.y += s.vy;
        s.x += s.vx;
        // Ease back to the idle spin after a flick.
        s.vy += ((reduced ? 0 : 0.0035) - s.vy) * 0.02;
        s.vx *= 0.95;
      }
      const cx = Math.cos(s.x), sx = Math.sin(s.x), cy = Math.cos(s.y), sy = Math.sin(s.y);
      const radius = R();
      tags.forEach((t, i) => {
        const node = tagRefs.current[i];
        if (!node) return;
        const [x0, y0, z0] = t.base;
        const x1 = x0 * cy + z0 * sy;
        const z1 = -x0 * sy + z0 * cy;
        const y2 = y0 * cx - z1 * sx;
        const z2 = y0 * sx + z1 * cx;
        const depth = (z2 + 1) / 2; // 0 back .. 1 front
        const scale = 0.62 + depth * 0.55;
        node.style.transform = `translate3d(${x1 * radius}px, ${y2 * radius}px, 0) translate(-50%, -50%) scale(${scale})`;
        node.style.zIndex = String(Math.round(depth * 100));
        node.style.setProperty("--depth", depth.toFixed(3));
      });
    };
    render();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [tags, reduced]);

  const onDown = (e: React.PointerEvent) => {
    const s = rot.current;
    s.dragging = true;
    s.lx = e.clientX;
    s.ly = e.clientY;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const s = rot.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.lx;
    const dy = e.clientY - s.ly;
    s.lx = e.clientX;
    s.ly = e.clientY;
    s.y += dx * 0.008;
    s.x -= dy * 0.008;
    s.vy = dx * 0.0016;
    s.vx = -dy * 0.0016;
  };
  const onUp = () => (rot.current.dragging = false);

  return (
    <div
      ref={wrap}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      className="relative mx-auto aspect-square w-full max-w-[560px] cursor-grab touch-pan-y select-none active:cursor-grabbing"
      aria-label="Interactive sphere of skills. Drag to rotate."
      role="img"
    >
      <div className="absolute inset-[11%] rounded-full border border-line bg-[radial-gradient(circle_at_50%_40%,rgba(59,130,246,0.14),transparent_65%)]" aria-hidden />
      <div className="absolute inset-[11%] rounded-full border border-cyan/10 [transform:rotateX(70deg)]" aria-hidden />
      <div className="absolute left-1/2 top-1/2">
        {tags.map((t, i) => {
          const dim = active && active !== t.group;
          return (
            <span
              key={t.name}
              ref={(el) => {
                tagRefs.current[i] = el;
              }}
              className="absolute left-0 top-0 whitespace-nowrap rounded-full border px-3 py-1 font-medium will-change-transform transition-[opacity,box-shadow,background-color] duration-300"
              style={{
                fontSize: small ? 11 : 13,
                color: dim ? "#6b7799" : "#eaf1ff",
                borderColor: dim ? "rgba(150,180,255,0.08)" : `${t.color}66`,
                background: dim ? "rgba(6,10,24,0.5)" : `linear-gradient(180deg, ${t.color}26, rgba(6,10,24,0.75))`,
                boxShadow: active === t.group ? `0 0 24px -4px ${t.color}` : "none",
                opacity: dim ? 0.35 : "calc(0.35 + var(--depth, 1) * 0.65)",
              }}
            >
              {t.name}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function Skills() {
  const [active, setActive] = useState<string | null>(null);
  const shown = skillGroups.filter((g) => !active || g.id === active);

  return (
    <section id="skills" data-scene="waves" aria-labelledby="skills-title" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeader
          id="skills-title"
          index="03"
          label="Skills"
          title={
            <>
              The tools I build with, <Serif>grouped honestly.</Serif>
            </>
          }
          lead="No percentage bars or star ratings, just what I use. Drag the sphere to spin it, or pick a group to light it up."
        />

        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <SkillSphere active={active} />
          </Reveal>

          <div>
            <Reveal>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills by group">
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-pressed={active === null}
                  className={`chip transition-colors ${active === null ? "!border-cyan/60 !text-fg bg-cyan/10" : "hover:!text-fg"}`}
                >
                  All
                </button>
                {skillGroups.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setActive((a) => (a === g.id ? null : g.id))}
                    aria-pressed={active === g.id}
                    className={`chip transition-colors ${active === g.id ? "!text-fg" : "hover:!text-fg"}`}
                    style={active === g.id ? { borderColor: g.color, background: `${g.color}1f` } : undefined}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ background: g.color }} aria-hidden />
                    {g.title}
                  </button>
                ))}
              </div>
            </Reveal>

            <motion.div layout className="mt-8 grid gap-3 sm:grid-cols-2">
              {shown.map((g) => (
                <motion.article
                  layout
                  key={g.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className={`glass rounded-2xl p-5 ${active ? "sm:col-span-2" : ""}`}
                >
                  <h3 className="flex items-center gap-2 font-display text-[17px] font-semibold tracking-tight">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: g.color, boxShadow: `0 0 12px ${g.color}` }} aria-hidden />
                    {g.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-faint">{g.blurb}</p>
                  <ul className="mt-3.5 flex flex-wrap gap-1.5">
                    {g.skills.map((s) => (
                      <li key={s} className="rounded-md border border-line bg-ink/60 px-2 py-1 text-[12.5px] text-muted">
                        {s}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
