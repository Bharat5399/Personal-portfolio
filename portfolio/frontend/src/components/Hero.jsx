import { motion } from "framer-motion";
import { Code2, ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile } from "../data/profile";
import profileImg from "../assets/images/profile.jpg";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section id="home" className="relative pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden">
      <div
        className="pointer-events-none absolute -top-40 right-0 w-[560px] h-[560px] rounded-full opacity-[0.15] blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-accent), transparent 70%)" }}
      />

      <div className="container grid md:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="text-[var(--color-accent)] font-[var(--font-body)] mb-5">
            Hi, I'm Bharat Rathod 👋
          </motion.p>

          <motion.h1
            variants={item}
            className="font-[var(--font-display)] font-bold text-[clamp(2.6rem,6vw,4.4rem)] leading-[1.05] gradient-text mb-6"
          >
            Full Stack
            <br />
            Developer.
          </motion.h1>

          <motion.p variants={item} className="text-[var(--color-text-muted)] text-lg leading-relaxed max-w-lg mb-3">
            I build modern, responsive and scalable web applications using
            frontend, backend and cloud technologies.
          </motion.p>

          <motion.p variants={item} className="text-[var(--color-text-faint)] leading-relaxed max-w-lg mb-9">
            Passionate about building real-world applications, solving problems,
            and continuously learning new technologies.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center gap-4 mb-10">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium text-[#0a0c11] transition-transform hover:scale-[1.03]"
              style={{ background: "linear-gradient(100deg, var(--color-accent), var(--color-accent-violet))" }}
            >
              View my projects
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-strong)] px-6 py-3 font-medium text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
            >
              Download resume
            </a>
          </motion.div>

          <motion.div variants={item} className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-4">
              <a
                href={profile.social.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
              >
                <LinkedinIcon size={20} />
              </a>
              <a
                href={profile.social.leetcode}
                target="_blank"
                rel="noreferrer"
                aria-label="LeetCode"
                title="LeetCode"
                className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
              >
                <Code2 size={20} />
              </a>
            </div>

            <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] border-l border-[var(--color-border)] pl-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60" style={{ background: "var(--color-status)" }} />
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "var(--color-status)" }} />
              </span>
              Open to opportunities
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="relative mx-auto md:mx-0 w-full max-w-[380px]"
        >
          <div className="relative rounded-2xl overflow-hidden border border-[var(--color-border)]">
            <img
              src={profileImg}
              alt="Bharat Rathod, Full Stack Developer"
              className="w-full aspect-square object-cover"
              width="900"
              height="900"
            />
          </div>
          {/* corner bracket accents */}
          <span className="absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 rounded-tl-lg" style={{ borderColor: "var(--color-accent)" }} />
          <span className="absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 rounded-br-lg" style={{ borderColor: "var(--color-accent-violet)" }} />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-[var(--color-text-faint)] text-xs"
        aria-label="Scroll to about section"
      >
        <ArrowDown size={16} />
      </motion.a>
    </section>
  );
}
