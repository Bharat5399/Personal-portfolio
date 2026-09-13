import { Code2, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile } from "../data/profile";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const handleNav = (href) => (e) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[var(--color-border)] py-12">
      <div className="container flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p className="font-[var(--font-display)] font-semibold text-[var(--color-text)]">{profile.name}</p>
          <p className="text-sm text-[var(--color-text-faint)]">{profile.role}</p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={handleNav(l.href)}
              className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a href={profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-[var(--color-text-muted)] hover:text-[var(--color-text)]">
            <GithubIcon size={18} />
          </a>
          <a href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-[var(--color-text-muted)] hover:text-[var(--color-text)]">
            <LinkedinIcon size={18} />
          </a>
          <a href={profile.social.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode" className="text-[var(--color-text-muted)] hover:text-[var(--color-text)]">
            <Code2 size={18} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="text-[var(--color-text-muted)] hover:text-[var(--color-text)]">
            <Mail size={18} />
          </a>
        </div>
      </div>

      <div className="container mt-10 pt-6 border-t border-[var(--color-border)]">
        <p className="text-xs text-[var(--color-text-faint)]">
          Designed &amp; built with passion by {profile.name}. &copy; {year}
        </p>
      </div>
    </footer>
  );
}
