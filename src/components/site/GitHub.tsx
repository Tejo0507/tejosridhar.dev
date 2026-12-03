import { getActivity, getContributions } from "@/lib/github";
import { GitHubLive } from "./GitHubLive";

/** Server half: renders with fresh data on the first load; the client half keeps it current. */
export async function GitHub() {
  const [contributions, activity] = await Promise.all([getContributions(), getActivity()]);
  return <GitHubLive initial={{ contributions, activity, fetchedAt: new Date().toISOString() }} />;
}
