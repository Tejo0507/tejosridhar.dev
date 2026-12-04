import { NextResponse } from "next/server";
import { getActivity, getContributions } from "@/lib/github";

// Built once and served from Vercel's cache, refreshed in the background every 5 minutes.
// Visitors (or bots) hitting this URL never reach GitHub directly, so it can't be used to
// burn the rate limit or the token. It reads no input, so there's nothing to inject.
export const revalidate = 300;
export const dynamic = "force-static";

export async function GET() {
  const [contributions, activity] = await Promise.all([
    getContributions().catch(() => null),
    getActivity().catch(() => null),
  ]);
  return NextResponse.json(
    { contributions, activity, fetchedAt: new Date().toISOString() },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } }
  );
}
