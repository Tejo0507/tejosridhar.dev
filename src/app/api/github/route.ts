import { NextResponse } from "next/server";
import { getActivity, getContributions } from "@/lib/github";

export const revalidate = 300;

export async function GET() {
  const [contributions, activity] = await Promise.all([getContributions(), getActivity()]);
  return NextResponse.json(
    { contributions, activity, fetchedAt: new Date().toISOString() },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } }
  );
}
