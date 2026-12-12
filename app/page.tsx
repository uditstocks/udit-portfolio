import { Hero } from "@/components/sections/hero";
import { Receipts } from "@/components/sections/receipts";
import { Projects } from "@/components/sections/projects";
import { OpenSource } from "@/components/sections/open-source";
import { Skills } from "@/components/sections/skills";
import { Activity } from "@/components/sections/activity";
import { Contact } from "@/components/sections/contact";
import { hero } from "@/lib/data";
import { getContributions, getOssFeed } from "@/lib/github";
import { buildOssView } from "@/lib/oss";

// Re-generate the page every hour so pull-request status and the activity
// grid follow GitHub (keep in step with OSS_REVALIDATE_SECONDS in lib/github.ts).
export const revalidate = 3600;

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

export default async function Home() {
  const [feed, contributions] = await Promise.all([getOssFeed(), getContributions()]);
  const oss = buildOssView(feed);

  // The newest merges, for the terminal in the hero ("9 Dec").
  const recentMerges = oss.ledger
    .filter((e) => e.state === "merged")
    .slice(0, 7)
    .map((e) => ({ repo: e.repo, number: e.number, url: e.url, date: e.date.replace(/ \d{4}$/, "") }));

  const mergedOrgs = oss.mergedCompanies.length;
  const openOrgs = oss.openCompanies.length;

  // Two live numbers from GitHub, then the one from paid work.
  const proof = [
    {
      value: String(oss.mergedCount),
      label: `${plural(oss.mergedCount, "fix", "fixes")} merged at ${mergedOrgs} AI ${plural(mergedOrgs, "company", "companies")}`,
    },
    {
      value: String(oss.openCount),
      label: `more in review at ${openOrgs} ${plural(openOrgs, "company", "companies")}`,
    },
    ...hero.proof,
  ];

  return (
    <>
      {/* the hero stays put; everything after it slides up over it */}
      <Hero
        mergedCount={oss.mergedCount}
        openCount={oss.openCount}
        mergedAt={oss.mergedCompanies}
        recentMerges={recentMerges}
      />
      <div className="sheet">
        <Receipts proof={proof} mergedAt={oss.mergedCompanies} reviewAt={oss.openCompanies} />
        <Projects />
        <OpenSource view={oss} />
        <Skills />
        {contributions && <Activity data={contributions} />}
        <Contact year={new Date().getUTCFullYear()} />
      </div>
    </>
  );
}
