import "server-only";

/**
 * Live GitHub data for the site, fetched on the server and cached briefly so the public
 * API's rate limit is never an issue. Set GITHUB_TOKEN in .env to raise that limit.
 */

export const GITHUB_USER = "Tejo0507";

export type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type Contributions = {
  days: Day[];
  total: number;
  longestStreak: number;
  currentStreak: number;
  best: { date: string; count: number };
  activeDays: number;
};

export type ActivityKind = "commit" | "pr-merged" | "pr-opened" | "release" | "repo";
export type Activity = {
  id: string;
  kind: ActivityKind;
  title: string;
  repo: string;
  url: string;
  ref?: string; // short sha or #number
  extra?: number; // more commits in the same push
  at: string;
  private?: boolean; // from a private repo: no repo name, title or link to it
};

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

/** GitHub's own public contribution calendar (the graph on the profile page). */
async function fromGitHub(): Promise<Day[] | null> {
  const r = await fetch(`https://github.com/users/${GITHUB_USER}/contributions`, {
    headers: { "User-Agent": "portfolio-site" },
    next: { revalidate: 300 },
  });
  if (!r.ok) return null;
  const html = await r.text();
  const tips = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const n = /^([\d,]+) contribution/.exec(m[2]);
    tips.set(m[1], n ? Number(n[1].replace(/,/g, "")) : 0);
  }
  const days: Day[] = [];
  for (const m of html.matchAll(/<td\b[^>]*\bdata-date="([^"]+)"[^>]*>/g)) {
    const tag = m[0];
    const id = /\bid="([^"]+)"/.exec(tag)?.[1] ?? "";
    const level = Number(/\bdata-level="(\d)"/.exec(tag)?.[1] ?? 0) as Day["level"];
    days.push({ date: m[1], count: tips.get(id) ?? 0, level });
  }
  if (days.length < 300) return null;
  return days.sort((a, b) => a.date.localeCompare(b.date));
}

async function fromMirror(): Promise<Day[] | null> {
  const r = await fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`, {
    next: { revalidate: 300 },
  });
  if (!r.ok) return null;
  return ((await r.json()) as { contributions: Day[] }).contributions;
}

export async function getContributions(): Promise<Contributions | null> {
  try {
    const days = (await fromGitHub().catch(() => null)) ?? (await fromMirror());
    if (!days?.length) return null;
    const total = days.reduce((s, d) => s + d.count, 0);
    let longest = 0, run = 0, best = { date: days[0]?.date ?? "", count: 0 }, active = 0;
    for (const d of days) {
      if (d.count > 0) { run++; active++; longest = Math.max(longest, run); } else run = 0;
      if (d.count > best.count) best = { date: d.date, count: d.count };
    }
    // current streak: count back from today, allowing today to still be empty
    let current = 0;
    for (let i = days.length - 1; i >= 0; i--) {
      if (days[i].count > 0) current++;
      else if (i === days.length - 1) continue;
      else break;
    }
    return { days, total, longestStreak: longest, currentStreak: current, best, activeDays: active };
  } catch {
    return null;
  }
}

type GhEvent = {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  public?: boolean;
  actor?: { login: string };
  payload: {
    size?: number;
    action?: string;
    number?: number;
    head?: string;
    before?: string;
    ref?: string | null;
    ref_type?: string;
    pull_request?: { number: number; head?: { ref: string }; title?: string };
    release?: { name?: string; tag_name?: string; html_url?: string };
  };
};

/** "chore/test-temp-cleanup-and-typing" → "Test temp cleanup and typing" */
function branchTitle(ref: string) {
  const s = ref.replace(/^[a-z]+\//, "").replace(/[-_]+/g, " ").trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

async function pushCommits(repo: string, before: string, head: string) {
  try {
    // commit ranges never change, so these can be cached for a long time
    const r = await fetch(`https://api.github.com/repos/${repo}/compare/${before}...${head}`, { headers, next: { revalidate: 86400 } });
    if (!r.ok) return null;
    const j = (await r.json()) as { commits: { sha: string; commit: { message: string } }[] };
    return j.commits;
  } catch {
    return null;
  }
}

/** GitHub's events feed no longer carries PR titles, so ask for the PR itself. */
async function prTitle(repo: string, n: number) {
  try {
    const r = await fetch(`https://api.github.com/repos/${repo}/pulls/${n}`, { headers, next: { revalidate: 3600 } });
    if (!r.ok) return null;
    return ((await r.json()) as { title?: string }).title ?? null;
  } catch {
    return null;
  }
}

export async function getActivity(limit = 8): Promise<Activity[] | null> {
  try {
    // With a classic token for this account, GitHub includes private-repo events here too.
    const feed = process.env.GITHUB_TOKEN ? "events" : "events/public";
    const r = await fetch(`https://api.github.com/users/${GITHUB_USER}/${feed}?per_page=60`, { headers, next: { revalidate: 300 } });
    if (!r.ok) return null;
    const events = (await r.json()) as GhEvent[];
    // Fine-grained tokens get no private items in the account-wide list, so read
    // recently active private repos one by one and merge their events in.
    const seen = new Set(events.map((e) => e.id));
    for (const e of await privateRepoEvents()) if (!seen.has(e.id)) events.push(e);
    events.sort((a, b) => b.created_at.localeCompare(a.created_at));
    const out: (Activity & { count?: number })[] = [];
    const seenPrs = new Set<string>();

    for (const e of events) {
      if (out.length >= limit * 3) break;
      const repo = e.repo.name;
      const p = e.payload;

      if (e.public === false) {
        const item = privateItem(e, events);
        if (item) out.push(item);
        continue;
      }

      if (e.type === "PushEvent" && p.head && p.before) {
        const commits = await pushCommits(repo, p.before, p.head);
        const last = commits?.[commits.length - 1];
        if (!last) continue;
        // skip the merge commits GitHub writes when a PR lands; the PR event covers those
        const msg = last.commit.message.split("\n")[0];
        if (/^Merge pull request #/.test(msg)) continue;
        out.push({
          id: e.id, kind: "commit", title: msg, repo,
          url: `https://github.com/${repo}/commit/${last.sha}`,
          ref: last.sha.slice(0, 7), extra: Math.max(0, commits.length - 1), at: e.created_at,
        });
      } else if (e.type === "PullRequestEvent" && p.pull_request) {
        const n = p.pull_request.number;
        if (p.action !== "merged" && p.action !== "opened" && p.action !== "reopened") continue;
        // One entry per PR. GitHub can list "opened" before "merged" when both land in the
        // same second, so check for a merge anywhere in the feed, not just earlier.
        const key = `${repo}#${n}`;
        if (seenPrs.has(key)) continue;
        seenPrs.add(key);
        const merged = events.some(
          (x) => x.type === "PullRequestEvent" && x.repo.name === repo && x.payload.pull_request?.number === n && x.payload.action === "merged"
        );
        const kind: ActivityKind = merged ? "pr-merged" : "pr-opened";
        const title =
          p.pull_request.title ??
          (await prTitle(repo, n)) ??
          (p.pull_request.head?.ref ? branchTitle(p.pull_request.head.ref) : `Pull request #${n}`);
        out.push({ id: e.id, kind, title, repo, url: `https://github.com/${repo}/pull/${n}`, ref: `#${n}`, at: e.created_at });
      } else if (e.type === "ReleaseEvent" && p.release) {
        out.push({
          id: e.id, kind: "release", title: p.release.name || p.release.tag_name || "New release", repo,
          url: p.release.html_url ?? `https://github.com/${repo}/releases`, ref: p.release.tag_name, at: e.created_at,
        });
      } else if (e.type === "CreateEvent" && p.ref_type === "repository") {
        out.push({ id: e.id, kind: "repo", title: "Created a new repository", repo, url: `https://github.com/${repo}`, at: e.created_at });
      }
    }
    // GitHub's list is not strictly in time order, so sort, then fold back-to-back
    // private work of the same kind into one line.
    out.sort((a, b) => b.at.localeCompare(a.at));
    const folded: Activity[] = [];
    let run = 0;
    for (const item of out) {
      const prev = folded[folded.length - 1];
      if (item.private && prev?.private && prev.kind === item.kind) {
        run += item.count ?? 1;
        prev.title = privateTitle(prev.kind, run);
        continue;
      }
      run = item.count ?? 1;
      const { count, ...a } = item;
      void count;
      folded.push(a);
    }
    return folded.slice(0, limit);
  } catch {
    return null;
  }
}

const PROFILE = `https://github.com/${GITHUB_USER}`;

/** This account's own events from private repos pushed to in the last 30 days. Needs GITHUB_TOKEN. */
async function privateRepoEvents(): Promise<GhEvent[]> {
  if (!process.env.GITHUB_TOKEN) return [];
  try {
    const r = await fetch("https://api.github.com/user/repos?visibility=private&affiliation=owner&sort=pushed&per_page=10", {
      headers,
      next: { revalidate: 300 },
    });
    if (!r.ok) return [];
    const since = Date.now() - 30 * 86400_000;
    const repos = ((await r.json()) as { full_name: string; pushed_at: string }[]).filter((x) => Date.parse(x.pushed_at) > since);
    const lists = await Promise.all(
      repos.map(async (x) => {
        const res = await fetch(`https://api.github.com/repos/${x.full_name}/events?per_page=30`, { headers, next: { revalidate: 300 } }).catch(() => null);
        return res?.ok ? ((await res.json()) as GhEvent[]) : [];
      })
    );
    return lists.flat().filter((e) => e.actor?.login === GITHUB_USER).map((e) => ({ ...e, public: false }));
  } catch {
    return [];
  }
}

function privateTitle(kind: ActivityKind, n: number) {
  if (kind === "commit") return n === 1 ? "Pushed a commit" : `Pushed ${n} commits`;
  if (kind === "pr-merged") return n === 1 ? "Merged a pull request" : `Merged ${n} pull requests`;
  if (kind === "pr-opened") return n === 1 ? "Opened a pull request" : `Opened ${n} pull requests`;
  return n === 1 ? "Created a repository" : `Created ${n} repositories`;
}

/** A private-repo event with nothing private in it: no repo name, message, title or link. */
function privateItem(e: GhEvent, events: GhEvent[]): (Activity & { count: number }) | null {
  const p = e.payload;
  const prNumber = (x: GhEvent) => x.payload.pull_request?.number ?? x.payload.number;
  let kind: ActivityKind | null = null;
  let count = 1;
  if (e.type === "PushEvent") {
    kind = "commit";
    count = Math.max(1, p.size ?? 1);
  } else if (e.type === "PullRequestEvent" && p.action === "merged") {
    kind = "pr-merged";
  } else if (e.type === "PullRequestEvent" && p.action === "opened") {
    // the merge entry covers a PR that was opened and merged
    const merged = events.some(
      (x) => x.type === "PullRequestEvent" && x.repo.name === e.repo.name && prNumber(x) === prNumber(e) && x.payload.action === "merged"
    );
    if (!merged) kind = "pr-opened";
  } else if (e.type === "CreateEvent" && p.ref_type === "repository") {
    kind = "repo";
  }
  if (!kind) return null;
  return { id: e.id, kind, title: privateTitle(kind, count), repo: "", url: PROFILE, at: e.created_at, private: true, count };
}
