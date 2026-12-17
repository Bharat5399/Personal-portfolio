import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Clock, Star } from "lucide-react";
import { profile } from "../data/profile";
import { fetchGithub, type GhData } from "../lib/github";
import { GithubIcon, LeetcodeIcon, Reveal, SectionHeader, Serif } from "./ui";

type State = { status: "idle" | "loading" } | { status: "ok"; data: GhData } | { status: "error" };

const langColor: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#663399",
  "C++": "#f34b7d",
  C: "#555555",
  Python: "#3572A5",
};

function timeAgo(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (days < 1) return "today";
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return months < 12 ? `${months}mo ago` : `${Math.floor(months / 12)}y ago`;
}

export default function CodeProfiles() {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<State>({ status: "idle" });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctrl = new AbortController();
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setState({ status: "loading" });
        fetchGithub(profile.githubUser, profile.featuredRepos, ctrl.signal)
          .then((data) => setState({ status: "ok", data }))
          .catch((err) => {
            if ((err as Error).name !== "AbortError") setState({ status: "error" });
          });
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      ctrl.abort();
    };
  }, []);

  return (
    <section ref={ref} id="code" data-scene="globe" aria-labelledby="code-title" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="code-title"
          index="06"
          label="GitHub and LeetCode"
          title={
            <>
              Where the code <Serif>lives.</Serif>
            </>
          }
          lead="GitHub data is loaded live from GitHub's public API. Nothing here is typed in by hand."
        />

        <div className="grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
          {/* GitHub */}
          <Reveal>
            <article className="h-full rounded-2xl border border-line bg-panel/50 backdrop-blur-md p-6 sm:p-8" aria-live="polite" aria-busy={state.status === "loading"}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-ink">
                    <GithubIcon size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight">GitHub</h3>
                    <p className="font-mono text-xs text-faint">@{profile.githubUser}</p>
                  </div>
                </div>
                <a href={profile.social.github} target="_blank" rel="noreferrer" className="btn-ghost !py-2 !px-4">
                  View profile <ArrowUpRight size={14} />
                </a>
              </div>

              {state.status === "error" && (
                <p className="mt-8 rounded-xl border border-line bg-ink/60 p-5 text-sm text-muted">
                  GitHub's API didn't respond right now (it limits anonymous requests). You can see all repositories directly on{" "}
                  <a className="text-iris link-underline" href={profile.social.github} target="_blank" rel="noreferrer">
                    my GitHub profile
                  </a>
                  .
                </p>
              )}

              {(state.status === "loading" || state.status === "idle") && (
                <div className="mt-8 grid gap-3 sm:grid-cols-2" aria-hidden>
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-[92px] animate-pulse rounded-xl bg-white/[0.04]" />
                  ))}
                </div>
              )}

              {state.status === "ok" && (
                <>
                  <dl className="mt-8 grid grid-cols-3 gap-3">
                    {[
                      { k: state.data.user.public_repos, v: "Public repos" },
                      { k: state.data.user.followers, v: "Followers" },
                      { k: new Date(state.data.user.created_at).getFullYear(), v: "On GitHub since" },
                    ].map((s) => (
                      <div key={s.v} className="rounded-xl border border-line bg-ink/50 p-4">
                        <dd className="font-display text-2xl font-semibold tracking-tight">{s.k}</dd>
                        <dt className="mt-1 text-xs text-faint">{s.v}</dt>
                      </div>
                    ))}
                  </dl>

                  {state.data.languages.length > 0 && (
                    <div className="mt-6">
                      <p className="eyebrow mb-3">Main language, by repository</p>
                      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                        {state.data.languages.map((l) => (
                          <li key={l.name} className="inline-flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full" style={{ background: langColor[l.name] ?? "#888" }} />
                            {l.name} <span className="text-faint">{l.count}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <p className="eyebrow mb-3 mt-8">Selected repositories</p>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {state.data.repos.map((r) => (
                      <li key={r.name}>
                        <a
                          href={r.html_url}
                          target="_blank"
                          rel="noreferrer"
                          className="group flex h-full flex-col rounded-xl border border-line bg-ink/50 p-4 transition-colors hover:border-line-strong"
                        >
                          <span className="flex items-center justify-between gap-2">
                            <span className="truncate font-mono text-sm text-fg">{r.name}</span>
                            <ArrowUpRight size={14} className="shrink-0 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </span>
                          {r.description && <span className="mt-1.5 line-clamp-2 text-[13px] text-muted">{r.description}</span>}
                          <span className="mt-auto flex items-center gap-4 pt-3 text-xs text-faint">
                            {r.language && (
                              <span className="inline-flex items-center gap-1.5">
                                <span className="h-2 w-2 rounded-full" style={{ background: langColor[r.language] ?? "#888" }} />
                                {r.language}
                              </span>
                            )}
                            {r.stargazers_count > 0 && (
                              <span className="inline-flex items-center gap-1">
                                <Star size={11} /> {r.stargazers_count}
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1">
                              <Clock size={11} /> {timeAgo(r.pushed_at)}
                            </span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </article>
          </Reveal>

          {/* LeetCode: no official public API, so no live numbers are shown. */}
          <Reveal delay={0.06}>
            <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel/50 backdrop-blur-md p-6 sm:p-8">
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-30 blur-3xl"
                style={{ background: "radial-gradient(closest-side, #38e1f5, transparent)" }}
                aria-hidden
              />
              <div className="relative flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-ink text-cyan">
                  <LeetcodeIcon size={20} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-tight">LeetCode</h3>
                  <p className="font-mono text-xs text-faint">@BharatRathod</p>
                </div>
              </div>
              <p className="relative mt-8 font-display text-5xl font-semibold tracking-tight">150+</p>
              <p className="relative mt-2 text-[15px] text-muted">DSA problems solved in C++ across LeetCode and GeeksforGeeks.</p>
              <p className="relative mt-4 text-xs leading-relaxed text-faint">
                LeetCode has no official public API, so this number comes from my resume instead of a live feed. My profile has the current count.
              </p>
              <a href={profile.social.leetcode} target="_blank" rel="noreferrer" className="btn-ghost relative mt-auto self-start !py-2 !px-4">
                Open LeetCode <ArrowUpRight size={14} />
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
