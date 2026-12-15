import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode, SVGProps } from "react";

export function Reveal({
  children,
  delay = 0,
  y = 18,
  ...rest
}: { children: ReactNode; delay?: number; y?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  index,
  label,
  title,
  lead,
  id,
}: {
  index: string;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  id: string;
}) {
  return (
    <Reveal className="mb-12 md:mb-16 max-w-3xl">
      <p className="eyebrow mb-5 flex items-center gap-3">
        <span className="text-iris">{index}</span>
        <span className="h-px w-8 bg-line-strong" aria-hidden />
        {label}
      </p>
      <h2 id={id} className="font-display text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
        {title}
      </h2>
      {lead && <p className="mt-5 text-muted text-lg leading-relaxed max-w-2xl">{lead}</p>}
    </Reveal>
  );
}

export function Serif({ children }: { children: ReactNode }) {
  return <em className="font-serif font-normal italic tracking-normal text-gradient pr-1">{children}</em>;
}

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

export function GithubIcon({ size = 18, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function LinkedinIcon({ size = 18, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function LeetcodeIcon({ size = 18, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="M13.48 0a1.37 1.37 0 0 0-.96.44L7.12 6.2l-2.86 3.07a5.27 5.27 0 0 0-1.24 2.17 5.66 5.66 0 0 0 0 2.6 5.3 5.3 0 0 0 1.44 2.57l4.37 4.38c1.98 1.98 5.24 2.05 7.3.13l2.62-2.42a1.38 1.38 0 0 0-1.88-2.03l-2.62 2.42c-.98.9-2.55.87-3.5-.08l-4.36-4.37a2.6 2.6 0 0 1-.7-1.27 2.9 2.9 0 0 1 0-1.33 2.5 2.5 0 0 1 .6-1.05l2.85-3.06 5.4-5.76A1.38 1.38 0 0 0 13.48 0Zm-2.87 13.36a1.38 1.38 0 1 0 0 2.76h9.95a1.38 1.38 0 1 0 0-2.76Z" />
    </svg>
  );
}
