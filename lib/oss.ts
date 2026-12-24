import type { LivePr, OssFeed } from "@/lib/github";

/**
 * Open-source record: which organisations count, the hand-written story for
 * each fix, and the function that joins those stories with the live status
 * from GitHub (lib/github.ts).
 *
 * To add a company: one line in `ossOrgs`. Its pull requests then show up in
 * the record by themselves. To give a pull request a plain-language story,
 * add an entry to `ossStories`.
 */

export interface OssOrg {
  /** GitHub organisation login (matched without case). */
  login: string;
  /** Name shown on the site. */
  name: string;
}

/** Order here is the order companies are named on the site. */
export const ossOrgs: OssOrg[] = [
  { login: "langchain-ai", name: "LangChain" },
  { login: "meta", name: "Meta" },
  { login: "microsoft", name: "Microsoft" },
  { login: "ag2ai", name: "AG2" },
  { login: "unslothai", name: "Unsloth" },
  { login: "NVIDIA", name: "NVIDIA" },
  { login: "huggingface", name: "Hugging Face" },
  { login: "crewAIInc", name: "CrewAI" },
  { login: "elevenlabs", name: "ElevenLabs" },
  { login: "pydantic", name: "Pydantic" },
  { login: "lightly-ai", name: "Lightly" },
  { login: "quixio", name: "Quix" },
  { login: "AnswerDotAI", name: "Answer.AI" },
  // PyTorch is a Meta project: its PRs count under Meta.
  { login: "pytorch", name: "Meta" },
];

export interface OssStory {
  /** "owner/name" */
  repo: string;
  number: number;
  /** One plain line: what was wrong or what the fix achieved. */
  hook: string;
  /** A before/after figure stated in the pull request, e.g. "34% → 100%". */
  result?: string;
  /** What the figure measures, e.g. "correct predictions". */
  resultLabel?: string;
  /** Featured cards are shown large, in this order (1 first). */
  featured?: number;
  /** Card colour for featured fixes. */
  accent?: string;
  /**
   * When the company landed the pull request through its own internal system
   * (Meta does this): GitHub shows it "closed", but the change is on the main
   * branch under my name. The ISO time it landed; it then counts as merged.
   */
  landedAt?: string;
}

export const ossStories: OssStory[] = [
  /* ---------- featured ---------- */
  {
    repo: "langchain-ai/langchain",
    number: 41023,
    featured: 1,
    accent: "#5eead4",
    hook: "An agent re-ran tool calls that a human had already rejected.",
    result: "150k+",
    resultLabel: "GitHub stars on the repo",
  },
  {
    repo: "microsoft/FLAML",
    number: 1693,
    featured: 2,
    accent: "#7dd3fc",
    hook: "A default classifier gave wrong answers with text columns and crashed on dates.",
    result: "34% → 100%",
    resultLabel: "accuracy with text columns",
  },
  {
    repo: "meta/prophet",
    number: 2803,
    featured: 3,
    accent: "#a5b4fc",
    hook: "Forecasts silently landed on the wrong dates when the input was not sorted. My fix shipped in Prophet 1.6.0, with credit in the release notes.",
    result: "5 of 6",
    resultLabel: "rows were wrong before the fix",
  },
  {
    repo: "ag2ai/ag2",
    number: 3752,
    featured: 4,
    accent: "#fdba74",
    hook: "A failed tool call came back to the agent as a success.",
    result: "< 2 h",
    resultLabel: "from opened to merged",
  },

  /* ---------- the rest of the record ---------- */
  {
    repo: "pydantic/monty",
    number: 1668,
    hook: "math.perm(5, None) crashed with a TypeError; real Python returns 120.",
  },
  {
    repo: "unslothai/unsloth",
    number: 23573,
    hook: "Unsloth Studio imported 0 chats from files that kept ShareGPT turns under \"messages\".",
  },
  {
    repo: "unslothai/unsloth",
    number: 21425,
    hook: "Unsloth Studio showed grey \"[Image blocked]\" boxes where Hugging Face shows model icons.",
  },
  {
    repo: "langchain-ai/docs",
    number: 4727,
    hook: "SQL agent tutorial: the loop over tools shadowed the @tool decorator.",
  },
  {
    repo: "langchain-ai/docs",
    number: 4726,
    hook: "Fixed the Text Embeddings Inference guide for Hugging Face.",
  },
  {
    repo: "langchain-ai/docs",
    number: 4724,
    hook: "New guide: how to chunk documents for retrieval.",
  },
  {
    repo: "langchain-ai/docs",
    number: 4723,
    hook: "New guide: how to improve retrieval quality.",
  },
  {
    repo: "langchain-ai/docs",
    number: 4009,
    hook: "The message-trimming example now really shows old messages being deleted.",
  },
  {
    repo: "langchain-ai/docs",
    number: 3833,
    hook: "Explained LangGraph's set_entry_point and set_finish_point.",
  },
  {
    repo: "langchain-ai/docs",
    number: 3742,
    hook: "Added a PGVectorStore vs PGVector comparison for Postgres vector search.",
  },
  {
    repo: "meta/Ax",
    number: 5337,
    hook: "Any constraint whose metric name contained \"baseline\" was silently made relative.",
    // Landed through Meta's import bot as commit 8d9914191, authored by me.
    landedAt: "2026-12-17T18:38:16Z",
  },
  {
    repo: "meta/Ax",
    number: 5361,
    hook: "run_trials started trials that could never get data, then failed with a misleading error.",
    landedAt: "2026-12-21T16:30:40Z",
  },
  {
    repo: "meta/Ax",
    number: 5345,
    hook: "get_pareto_frontier() returned an empty list when only some objectives had a threshold.",
    landedAt: "2026-12-23T16:52:36Z",
  },
  {
    repo: "pytorch/rl",
    number: 4870,
    hook: "TD(lambda) with a per-step lambda crashed, or silently returned wrong values.",
  },
  {
    repo: "quixio/quix-streams",
    number: 1233,
    hook: "join_interval() silently dropped a match when the later record arrived first.",
  },
  {
    repo: "AnswerDotAI/fasthtml",
    number: 977,
    hook: "Route links blanked 0 and 0.0, so user.to(uid=0) gave a 404.",
  },
  {
    repo: "elevenlabs/elevenlabs-python",
    number: 961,
    hook: "Agent tool schemas lost required fields when one TypedDict inherited from another.",
  },
  {
    repo: "lightly-ai/lightly",
    number: 2121,
    hook: "dump() saved the wrong image under each filename, with no error.",
  },
  {
    repo: "meta/prophet",
    number: 2809,
    hook: "cross_validation crashed on data with a long gap and an extra column.",
  },
  {
    repo: "crewAIInc/crewAI",
    number: 10238,
    hook: "Every input file in a JSON-defined crew was loaded as audio.",
  },
  {
    repo: "pydantic/logfire",
    number: 3008,
    hook: "Streamed completions with several answers were recorded as one jumbled message.",
  },
  {
    repo: "lightly-ai/labelformat",
    number: 106,
    hook: "COCO masks in compressed RLE crashed the file or loaded silently empty.",
  },
  {
    repo: "ag2ai/ag2",
    number: 3769,
    hook: "Over NLIP, a tool's dict result reached the model as DataInput(...) text, not JSON.",
  },
  {
    repo: "ag2ai/ag2",
    number: 3768,
    hook: "Over A2A, a tool's dict result reached the model as DataInput(...) text, not JSON.",
  },
  {
    repo: "microsoft/semantic-kernel",
    number: 14960,
    hook: "Run a group chat twice and the second run called no agent at all.",
  },
  {
    repo: "crewAIInc/crewAI",
    number: 10098,
    hook: "Task input_files rejected every plain file path.",
  },
  {
    repo: "NVIDIA/Model-Optimizer",
    number: 3523,
    hook: "trt_plugins_precision cast only the last plugin type and dropped output-only casts.",
  },
  {
    repo: "NVIDIA/earth2studio",
    number: 1417,
    hook: "Saved weather data got the wrong dates: year 311 came back as 2064.",
  },
  {
    repo: "huggingface/Mongoku",
    number: 197,
    hook: "Documents with a number _id could not be opened or deleted.",
  },
];

/* ------------------------------------------------------------------ */

export interface OssEntry {
  key: string;
  company: string;
  repo: string;
  /** Repository name without the owner. */
  repoName: string;
  number: number;
  url: string;
  title: string;
  state: "merged" | "open";
  /** "4 Dec 2026": merge date when merged, else the date it was opened. */
  date: string;
  story: OssStory | null;
}

export interface OssView {
  mergedCount: number;
  /** Company names with at least one merged fix, in `ossOrgs` order. */
  mergedCompanies: string[];
  openCount: number;
  /** Company names with at least one fix in review, in `ossOrgs` order. */
  openCompanies: string[];
  /** Every company with a merged or open fix. */
  companyCount: number;
  featured: OssEntry[];
  /** Merged first (newest merge first), then in review (newest first). */
  ledger: OssEntry[];
  /** "11 Dec 2026" */
  asOf: string;
  source: OssFeed["source"];
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "" : dateFormat.format(date);
}

const keyOf = (repo: string, number: number) => `${repo.toLowerCase()}#${number}`;

function orgOf(pr: LivePr): OssOrg | undefined {
  const owner = pr.repo.split("/")[0].toLowerCase();
  return ossOrgs.find((org) => org.login.toLowerCase() === owner);
}

/** Company names for the given entries, kept in `ossOrgs` order. */
function companiesIn(entries: OssEntry[]): string[] {
  const present = new Set(entries.map((entry) => entry.company));
  return Array.from(new Set(ossOrgs.map((org) => org.name))).filter((name) => present.has(name));
}

export function buildOssView(feed: OssFeed): OssView {
  const stories = new Map(ossStories.map((s) => [keyOf(s.repo, s.number), s]));
  const sortTime = (pr: LivePr) => Date.parse(pr.mergedAt ?? pr.createdAt) || 0;

  // Pull requests a company landed outside GitHub count as merged on the day they landed.
  const prs = feed.prs.map((pr): LivePr => {
    const landedAt = stories.get(keyOf(pr.repo, pr.number))?.landedAt;
    return pr.state === "closed" && landedAt ? { ...pr, state: "merged", mergedAt: landedAt } : pr;
  });

  const entries: OssEntry[] = prs
    .filter((pr) => pr.state !== "closed" && orgOf(pr))
    .sort((a, b) => {
      if (a.state !== b.state) return a.state === "merged" ? -1 : 1;
      return sortTime(b) - sortTime(a);
    })
    .map((pr) => {
      const key = keyOf(pr.repo, pr.number);
      return {
        key,
        company: orgOf(pr)!.name,
        repo: pr.repo,
        repoName: pr.repo.split("/")[1] ?? pr.repo,
        number: pr.number,
        url: pr.url,
        title: pr.title,
        state: pr.state as "merged" | "open",
        date: formatDate(pr.mergedAt ?? pr.createdAt),
        story: stories.get(key) ?? null,
      };
    });

  const merged = entries.filter((entry) => entry.state === "merged");
  const open = entries.filter((entry) => entry.state === "open");

  const featured = entries
    .filter((entry) => entry.story?.featured)
    .sort((a, b) => (a.story!.featured ?? 0) - (b.story!.featured ?? 0));

  return {
    mergedCount: merged.length,
    mergedCompanies: companiesIn(merged),
    openCount: open.length,
    openCompanies: companiesIn(open),
    companyCount: companiesIn(entries).length,
    featured,
    ledger: entries,
    asOf: formatDate(feed.fetchedAt),
    source: feed.source,
  };
}

/** "LangChain, Meta and Microsoft" */
export function joinNames(names: string[]): string {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
