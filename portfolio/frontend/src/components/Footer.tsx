import { ArrowUp } from "lucide-react";
import { profile } from "../data/profile";
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from "./ui";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-ink/60 py-10 backdrop-blur">
      <div className="container-x flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-[15px] font-medium tracking-tight">{profile.name}</p>
          <p className="mt-1 text-sm text-faint">
            © {new Date().getFullYear()} · Built with React, TypeScript, Three.js, Framer Motion and Tailwind CSS.
          </p>
        </div>
        <div className="flex items-center gap-5 text-muted">
          <a href={profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-fg">
            <GithubIcon size={18} />
          </a>
          <a href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-fg">
            <LinkedinIcon size={18} />
          </a>
          <a href={profile.social.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode" className="hover:text-fg">
            <LeetcodeIcon size={18} />
          </a>
          <a href="#home" className="ml-2 grid h-9 w-9 place-items-center rounded-full border border-line-strong hover:text-fg" aria-label="Back to top">
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
