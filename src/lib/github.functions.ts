import { createServerFn } from "@tanstack/react-start";

export type RepoActivity = {
  name: string;
  url: string;
  message: string;
  sha: string;
  date: string;
};

export type GitHubActivity = {
  ok: boolean;
  lastCommitDate: string | null;
  repos: RepoActivity[];
};

type CacheEntry = { at: number; data: GitHubActivity };
const CACHE_TTL = 60 * 60 * 1000;
let cache: CacheEntry | null = null;

const USER = "Samar0786";

async function gh(path: string, token?: string) {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "portfolio-site",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (!res.ok) {
    throw new Error(`GitHub request failed [${res.status}]: ${await res.text()}`);
  }
  return res.json();
}

export const getGitHubActivity = createServerFn({ method: "GET" }).handler(
  async (): Promise<GitHubActivity> => {
    if (cache && Date.now() - cache.at < CACHE_TTL) return cache.data;

    const token = process.env["GITHUB_TOKEN"];
    try {
      const repos = (await gh(
        `/users/${USER}/repos?sort=pushed&direction=desc&per_page=10`,
        token,
      )) as Array<{ name: string; html_url: string; fork: boolean; pushed_at: string }>;

      const owned = repos.filter((r) => !r.fork).slice(0, 5);

      const rows = await Promise.all(
        owned.map(async (repo): Promise<RepoActivity | null> => {
          try {
            const commits = (await gh(
              `/repos/${USER}/${repo.name}/commits?per_page=1`,
              token,
            )) as Array<{
              sha: string;
              html_url: string;
              commit: { message: string; author: { date: string } };
            }>;
            const c = commits[0];
            if (!c) return null;
            return {
              name: repo.name,
              url: c.html_url ?? repo.html_url,
              message: c.commit.message.split("\n")[0] ?? "",
              sha: c.sha.slice(0, 7),
              date: c.commit.author?.date ?? repo.pushed_at,
            };
          } catch {
            return null;
          }
        }),
      );

      const list = rows.filter((r): r is RepoActivity => r !== null);
      if (list.length === 0) throw new Error("No commit data available");

      const data: GitHubActivity = {
        ok: true,
        lastCommitDate: list[0]!.date,
        repos: list,
      };
      cache = { at: Date.now(), data };
      return data;
    } catch (error) {
      console.error("GitHub activity fetch failed:", error);
      return { ok: false, lastCommitDate: null, repos: [] };
    }
  },
);
