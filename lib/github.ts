import snapshot from "@/lib/oss-snapshot.json";

/**
 * Live pull-request status from GitHub, with a saved copy as the safety net.
 *
 * The home page calls getOssFeed() on the server and is re-generated every
 * hour, so a pull request that gets merged turns "merged" on the site without
 * a redeploy. If GitHub cannot be reached (network error, rate limit), the
 * page is built from lib/oss-snapshot.json instead - refresh that file with
 * `npm run sync:oss`.
 *
 * Optional: set GITHUB_TOKEN in the hosting environment for a higher rate
 * limit. A token with no scopes is enough; only public data is read.
 */

export type PrState = "merged" | "open" | "closed";

export interface LivePr {
  /** "owner/name" */
  repo: string;
  number: number;
  title: string;
  state: PrState;
  /** ISO timestamps */
  createdAt: string;
  mergedAt: string | null;
  url: string;
}

export interface OssFeed {
  prs: LivePr[];
  /** ISO timestamp of when this list was read from GitHub. */
  fetchedAt: string;
  source: "live" | "snapshot";
}

/** Seconds between refreshes of the live list. */
export const OSS_REVALIDATE_SECONDS = 3600;

const LOGIN = "uditstocks";
const PER_PAGE = 100;
const MAX_PAGES = 5;

interface SearchItem {
  number: number;
  title: string;
  state: string;
  created_at: string;
  html_url: string;
  repository_url: string;
  pull_request?: { merged_at?: string | null };
}

interface SearchResponse {
  total_count: number;
  items: SearchItem[];
}

function toPr(item: SearchItem): LivePr {
  const mergedAt = item.pull_request?.merged_at ?? null;
  return {
    repo: item.repository_url.replace("https://api.github.com/repos/", ""),
    number: item.number,
    title: item.title,
    state: mergedAt ? "merged" : item.state === "open" ? "open" : "closed",
    createdAt: item.created_at,
    mergedAt,
    url: item.html_url,
  };
}

async function fetchLive(): Promise<LivePr[]> {
  const token = process.env.GITHUB_TOKEN;
  const q = encodeURIComponent(`author:${LOGIN} type:pr is:public`);
  const prs: LivePr[] = [];

  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const res = await fetch(
      `https://api.github.com/search/issues?q=${q}&per_page=${PER_PAGE}&page=${page}&sort=created&order=desc`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        next: { revalidate: OSS_REVALIDATE_SECONDS },
      },
    );
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);

    const json = (await res.json()) as SearchResponse;
    if (!Array.isArray(json.items)) throw new Error("Unexpected GitHub response");
    prs.push(...json.items.map(toPr));
    if (prs.length >= json.total_count || json.items.length < PER_PAGE) break;
  }

  if (prs.length === 0) throw new Error("GitHub returned no pull requests");
  return prs;
}

function fromSnapshot(): OssFeed {
  return {
    prs: snapshot.prs as LivePr[],
    fetchedAt: snapshot.fetchedAt,
    source: "snapshot",
  };
}

export async function getOssFeed(): Promise<OssFeed> {
  try {
    const prs = await fetchLive();
    return { prs, fetchedAt: new Date().toISOString(), source: "live" };
  } catch {
    return fromSnapshot();
  }
}

/* ------------------------------------------------------------------ */
/* Contribution calendar ("shipping, every day")                       */
/* ------------------------------------------------------------------ */

export interface ContributionDay {
  date: string;
  /** 0 (none) to 4 (most), as GitHub colours it. */
  level: number;
}

export interface Contributions {
  /** Contributions in the last year, as GitHub counts them. */
  total: number;
  /** Oldest first; the first day is a Sunday, as on GitHub. */
  days: ContributionDay[];
}

/**
 * Reads the public contribution calendar that GitHub shows on the profile.
 * No token needed. Returns null when GitHub cannot be reached or the page
 * changed shape, and the section is then simply not shown.
 */
export async function getContributions(): Promise<Contributions | null> {
  try {
    const res = await fetch(`https://github.com/users/${LOGIN}/contributions`, {
      headers: { Accept: "text/html" },
      next: { revalidate: OSS_REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const html = await res.text();

    const total = Number(html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1]?.replace(/,/g, ""));
    const days = [...html.matchAll(/<td[^>]*?data-date="(\d{4}-\d{2}-\d{2})"[^>]*?data-level="(\d)"/g)]
      .map((m) => ({ date: m[1], level: Number(m[2]) }))
      .sort((a, b) => a.date.localeCompare(b.date));

    if (!Number.isFinite(total) || days.length < 300) return null;
    return { total, days };
  } catch {
    return null;
  }
}
