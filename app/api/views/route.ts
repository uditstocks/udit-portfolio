import { NextResponse } from "next/server";

/**
 * Visitor counter.
 *
 *   GET  /api/views  -> { count }        read only
 *   POST /api/views  -> { count }        counts one visit, then reads
 *
 * A browser POSTs only the first time it visits (see
 * components/shared/visitor-counter.tsx), so the number is people who visited,
 * not page loads. Only the live production site counts: previews and local
 * runs just read the number.
 *
 * Storage is a free counter service called from this server, so visitors'
 * browsers never talk to it. Namespace and key are deliberately neutral.
 * The counter started at 933. Admin key: kept off GitHub, on the owner's desk.
 */

const BASE = "https://abacus.jasoncameron.dev";
const COUNTER = "pf-9d41c2/visits";

export const dynamic = "force-dynamic";

async function call(action: "get" | "hit"): Promise<number | null> {
  try {
    const res = await fetch(`${BASE}/${action}/${COUNTER}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { value?: unknown };
    return typeof json.value === "number" ? json.value : null;
  } catch {
    return null;
  }
}

function reply(count: number | null) {
  return count === null
    ? NextResponse.json({ count: null }, { status: 503 })
    : NextResponse.json({ count }, { headers: { "Cache-Control": "no-store" } });
}

export async function GET() {
  return reply(await call("get"));
}

export async function POST() {
  const countsVisits = process.env.VERCEL_ENV === "production";
  return reply(await call(countsVisits ? "hit" : "get"));
}
