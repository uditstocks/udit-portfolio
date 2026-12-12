#!/usr/bin/env node
/**
 * Refreshes lib/oss-snapshot.json: the saved copy of my public pull requests.
 *
 * The site reads pull-request status live from GitHub (see lib/github.ts) and
 * falls back to this file when GitHub cannot be reached. Run it after a merge:
 *
 *   npm run sync:oss
 *
 * Uses GITHUB_TOKEN / GH_TOKEN when set (higher rate limit); works without.
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const LOGIN = "uditstocks";
const OUT = fileURLToPath(new URL("../lib/oss-snapshot.json", import.meta.url));
const PER_PAGE = 100;
const MAX_PAGES = 5;

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
const headers = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "portfolio-sync",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

/** Same shape as LivePr in lib/github.ts. */
function toPr(item) {
  const repo = item.repository_url.replace("https://api.github.com/repos/", "");
  const mergedAt = item.pull_request?.merged_at ?? null;
  return {
    repo,
    number: item.number,
    title: item.title,
    state: mergedAt ? "merged" : item.state === "open" ? "open" : "closed",
    createdAt: item.created_at,
    mergedAt,
    url: item.html_url,
  };
}

async function fetchAll() {
  const q = encodeURIComponent(`author:${LOGIN} type:pr is:public`);
  const prs = [];
  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const url = `https://api.github.com/search/issues?q=${q}&per_page=${PER_PAGE}&page=${page}&sort=created&order=desc`;
    const res = await fetch(url, { headers });
    if (!res.ok) throw new Error(`GitHub answered ${res.status} ${res.statusText}`);
    const json = await res.json();
    prs.push(...json.items.map(toPr));
    if (prs.length >= json.total_count || json.items.length < PER_PAGE) break;
  }
  return prs;
}

const prs = await fetchAll();
if (prs.length === 0) {
  console.error("GitHub returned no pull requests; the snapshot was left as it is.");
  process.exit(1);
}

let before = 0;
try {
  before = JSON.parse(await readFile(OUT, "utf8")).prs.length;
} catch {
  // first run: no snapshot yet
}

await writeFile(
  OUT,
  `${JSON.stringify({ fetchedAt: new Date().toISOString(), prs }, null, 2)}\n`,
);

const count = (state) => prs.filter((pr) => pr.state === state).length;
console.log(
  `Saved ${prs.length} public pull requests (was ${before}): ` +
    `${count("merged")} merged, ${count("open")} open, ${count("closed")} closed without merge.`,
);
