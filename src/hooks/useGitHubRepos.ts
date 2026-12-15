import { isPortfolioRepository } from "./publicProjectFilter";
import { useEffect, useState } from "react";
import type { InterestId } from "../data/interests";
import type { ProjectCategory, ProjectItem } from "../data/projects";

interface GitHubRepo {
  id: number;
  name: string;
  private?: boolean;
  full_name: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  html_url: string;
  homepage: string | null;
  fork: boolean;
  archived: boolean;
  stargazers_count: number;
  created_at: string;
  updated_at: string;
}

const CACHE_TTL_MS = 15 * 60 * 1000;

function inferCategories(repo: GitHubRepo): ProjectCategory[] {
  const text =
    `${repo.name} ${repo.description ?? ""} ${repo.language ?? ""} ${(repo.topics ?? []).join(" ")}`.toLowerCase();
  const cats = new Set<ProjectCategory>();

  if (
    /\b(ai|ml|machine|deep|neural|tensorflow|pytorch|sklearn|scikit|fraud|llm|data)\b/.test(
      text,
    )
  ) {
    cats.add("AI & Machine Learning");
  }
  if (/\b(security|cyber|auth|fraud|crypto|audit)\b/.test(text)) {
    cats.add("Cybersecurity");
  }
  if (
    /\b(react|next|vue|vite|tailwind|flutter|dart|web|frontend|mobile|html|css|php)\b/.test(
      text,
    ) ||
    repo.language === "Dart" ||
    repo.language === "TypeScript" ||
    repo.language === "HTML"
  ) {
    cats.add("Web & Mobile Development");
  }
  if (
    /\b(sql|mysql|postgres|postgresql|database|db|redis|firebase)\b/.test(text)
  ) {
    cats.add("Database Systems");
  }
  if (/\b(3d|webxr|three|vr|ar|unity)\b/.test(text) || repo.language === "C#") {
    cats.add("3D / WebXR");
  }
  if (
    /\b(leetcode|codeforce|codeforces|dsa|algorithm|competitive)\b/.test(
      text,
    ) ||
    repo.language === "C++"
  ) {
    cats.add("Competitive Programming");
  }
  if (cats.size === 0 || /\b(java|python|api|system|software)\b/.test(text)) {
    cats.add("Software Engineering");
  }
  return Array.from(cats);
}

function inferInterests(
  repo: GitHubRepo,
  categories: ProjectCategory[],
): InterestId[] {
  const interests = new Set<InterestId>(["software-engineering"]);
  if (categories.includes("AI & Machine Learning")) interests.add("ai-ml");
  if (categories.includes("Cybersecurity")) interests.add("cybersecurity");
  if (categories.includes("Database Systems")) interests.add("backend");
  if (
    /\b(space|orbit|satellite|telemetry|astro|gamma)\b/i.test(
      `${repo.name} ${repo.description ?? ""}`,
    )
  ) {
    interests.add("space-tech");
  }
  return Array.from(interests);
}

function formatRepoTitle(name: string): string {
  return name.replace(/[-_]+/g, " ").replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export function useGitHubRepos(
  username: string,
  curatedProjects: ProjectItem[],
  enabled = true,
) {
  const [autoProjects, setAutoProjects] = useState<ProjectItem[]>([]);
  const [totalPublicRepos, setTotalPublicRepos] = useState<number | null>(null);
  const [syncState, setSyncState] = useState<"syncing" | "synced" | "offline">(
    "syncing",
  );

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    const controller = new AbortController();
    const cacheKey = `rj_gh_repos_v2_${username}`;
    const noCuratedRepos = new Set<string>();
    const known = new Set(
      curatedProjects
        .map((p) => p.repoFullName?.toLowerCase())
        .filter((v): v is string => Boolean(v)),
    );
    known.add(`${username.toLowerCase()}/portfolio`);
    known.add(`${username.toLowerCase()}/${username.toLowerCase()}`);

    const processRepos = (repos: GitHubRepo[]) => {
      if (!active) return;
      const publicNonForks = repos.filter((r) =>
        isPortfolioRepository(r, noCuratedRepos),
      );
      setTotalPublicRepos(publicNonForks.length);

      const newItems: ProjectItem[] = publicNonForks
        .filter((r) => isPortfolioRepository(r, known))
        .sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
        )
        .map((r) => {
          const categories = inferCategories(r);
          const interests = inferInterests(r, categories);
          const techs = [
            ...(r.language ? [r.language] : []),
            ...(r.topics?.slice(0, 4) ?? []),
          ];
          const updatedLabel = new Date(r.updated_at).toLocaleDateString(
            undefined,
            {
              year: "numeric",
              month: "short",
              day: "numeric",
            },
          );
          return {
            id: `gh-${r.id}`,
            repoFullName: r.full_name,
            title: formatRepoTitle(r.name),
            subtitle: `${r.language ?? "Repository"} · Auto-featured from GitHub`,
            tier: "engineering",
            visibility: "Public",
            description:
              r.description?.trim() ||
              `Public GitHub repository on @${username}, automatically synced and featured in the portfolio.`,
            highlights: [
              `Automatically discovered from github.com/${r.full_name}.`,
              `Last updated ${updatedLabel}${r.stargazers_count ? ` · ${r.stargazers_count} stars` : ""}.`,
            ],
            technologies: techs.length > 0 ? techs : ["GitHub"],
            categories,
            interests,
            githubUrl: r.html_url,
            liveUrl:
              r.homepage && r.homepage.trim().length > 0
                ? r.homepage
                : undefined,
            visualType: "github-auto",
            metricsBadge: r.language
              ? `${r.language} · Auto-Synced`
              : "Auto-Synced",
            isAutoSynced: true,
            updatedAt: updatedLabel,
          };
        });

      setAutoProjects(newItems);
      setSyncState("synced");
    };

    try {
      const raw = localStorage.getItem(cacheKey);
      if (raw) {
        const parsed = JSON.parse(raw) as { ts: number; repos: GitHubRepo[] };
        if (
          parsed &&
          Array.isArray(parsed.repos) &&
          Date.now() - parsed.ts < CACHE_TTL_MS
        ) {
          processRepos(parsed.repos);
          return () => {
            active = false;
          };
        }
      }
    } catch {
      // ignore localStorage errors
    }

    fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
      {
        headers: { Accept: "application/vnd.github+json" },
        signal: controller.signal,
      },
    )
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub HTTP ${res.status}`);
        return res.json() as Promise<GitHubRepo[]>;
      })
      .then((repos) => {
        if (!active) return;
        if (!Array.isArray(repos))
          throw new Error("Unexpected GitHub repository response");
        try {
          localStorage.setItem(
            cacheKey,
            JSON.stringify({ ts: Date.now(), repos }),
          );
        } catch {
          // ignore storage quota
        }
        processRepos(repos);
      })
      .catch(() => {
        if (!active) return;
        try {
          const stale = localStorage.getItem(cacheKey);
          if (stale) {
            const parsed = JSON.parse(stale) as { repos: GitHubRepo[] };
            if (parsed && Array.isArray(parsed.repos)) {
              processRepos(parsed.repos);
              return;
            }
          }
        } catch {
          // ignore
        }
        if (active) setSyncState("offline");
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [username, curatedProjects, enabled]);

  return { autoProjects, totalPublicRepos, syncState };
}
