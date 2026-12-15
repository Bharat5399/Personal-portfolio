export interface GhUser {
  public_repos: number;
  followers: number;
  created_at: string;
  html_url: string;
}
export interface GhRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  pushed_at: string;
}
export interface GhData {
  user: GhUser;
  repos: GhRepo[];
  languages: { name: string; count: number }[];
}

const TTL = 30 * 60 * 1000;

/** Public GitHub REST API (no token). Cached for 30 minutes to stay well under the anonymous rate limit. */
export async function fetchGithub(username: string, featured: readonly string[], signal?: AbortSignal): Promise<GhData> {
  const key = `gh2:${username}`;
  try {
    const cached = JSON.parse(sessionStorage.getItem(key) ?? "null");
    if (cached && Date.now() - cached.t < TTL) return cached.d as GhData;
  } catch {
    /* ignore bad cache */
  }

  const headers = { Accept: "application/vnd.github+json" };
  const [uRes, rRes] = await Promise.all([
    fetch(`https://api.github.com/users/${username}`, { headers, signal }),
    fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=100`, { headers, signal }),
  ]);
  if (!uRes.ok || !rRes.ok) throw new Error(`GitHub API responded ${uRes.status}/${rRes.status}`);

  const user = (await uRes.json()) as GhUser;
  const all = ((await rRes.json()) as GhRepo[]).filter((r) => !r.fork);
  const counts = new Map<string, number>();
  all.forEach((r) => r.language && counts.set(r.language, (counts.get(r.language) ?? 0) + 1));
  const languages = [...counts.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 6);

  const picked = featured.map((n) => all.find((r) => r.name.toLowerCase() === n.toLowerCase())).filter(Boolean) as GhRepo[];
  const repos = picked.length ? picked : all.filter((r) => r.description && r.name !== username).slice(0, 4);
  const data: GhData = { user, repos, languages };
  try {
    sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d: data }));
  } catch {
    /* storage full or disabled */
  }
  return data;
}
