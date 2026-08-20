import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ExternalLink } from "lucide-react";

import { getGitHubActivity } from "@/lib/github.functions";
import { Card } from "./ui";

function relativeTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 60) return `${Math.max(mins, 1)} minute${mins === 1 ? "" : "s"} ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.round(hours / 24);
  if (days < 31) return `${days} day${days === 1 ? "" : "s"} ago`;
  const months = Math.round(days / 30.4);
  if (months < 12) return `${months} month${months === 1 ? "" : "s"} ago`;
  const years = Math.round(months / 12);
  return `${years} year${years === 1 ? "" : "s"} ago`;
}

export function GitHubActivity() {
  const fetchActivity = useServerFn(getGitHubActivity);
  const { data, isPending } = useQuery({
    queryKey: ["github-activity"],
    queryFn: () => fetchActivity(),
    staleTime: 60 * 60 * 1000,
  });

  if (isPending) {
    return (
      <Card>
        <p className="font-mono text-sm text-muted-foreground">Loading commit activity…</p>
      </Card>
    );
  }

  if (!data?.ok || !data.lastCommitDate) {
    return (
      <Card>
        <p className="text-sm text-muted-foreground">
          Couldn&apos;t reach the GitHub API right now.
        </p>
        <a
          href="https://github.com/Samar0786"
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 font-mono text-sm text-primary hover:underline"
        >
          github.com/Samar0786 <ExternalLink className="size-3.5" />
        </a>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <p className="font-mono text-xs text-muted-foreground">Last commit</p>
        <p className="mt-1 font-display text-2xl font-bold text-foreground">
          {relativeTime(data.lastCommitDate)}
        </p>
      </Card>

      <Card className="overflow-x-auto">
        <ul className="space-y-3">
          {data.repos.map((repo) => (
            <li key={repo.name} className="flex items-start gap-3 font-mono text-sm">
              <span
                aria-hidden
                className="mt-2 size-2 shrink-0 rounded-full bg-success"
                style={{ backgroundColor: "var(--color-success)" }}
              />
              <div className="min-w-0">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-foreground hover:text-primary hover:underline"
                >
                  {repo.name}
                </a>{" "}
                <span className="text-primary">{repo.sha}</span>
                <p className="truncate text-muted-foreground">{repo.message}</p>
                <p className="text-xs text-muted-foreground">{relativeTime(repo.date)}</p>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <a
        href="https://github.com/Samar0786"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1.5 font-mono text-sm text-primary hover:underline"
      >
        github.com/Samar0786 <ExternalLink className="size-3.5" />
      </a>
    </div>
  );
}
