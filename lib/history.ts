// =============================================================================
// GIT HISTORY — single source of truth for the Git Line visuals and the CV.
// Values come from the real git history of each project (see spec §5.3).
// Every 6 months: update NOW, commit counts and segments here. Axis, ticks and the
// months stat derive from this file; the words "twelve months" in lib/content.ts are
// copy and must be edited by hand if the span changes.
// =============================================================================

export type LaneSlug =
  | "ticketing"
  | "asset-saas"
  | "company-sites"
  | "creator-affiliate"
  | "public-service"
  | "certification"
  | "payment-middleware"
  | "coffee-store";

export type Seg = { start: string; end: string | "open" };

export type Lane = {
  slug: LaneSlug;
  color: string;
  commits: number;
  segs: Seg[];
  // Operations work with no repository: drawn dashed, no commit dots
  ops?: boolean;
};

export type MilestoneKey = "diskominfo" | "joined" | "promoted" | "hackerrank";
// `end` marks a milestone that covers a period (drawn as the compressed gap)
export type Milestone = { key: MilestoneKey; date: string; end?: string };

export const NOW = "2026-12-09";
// Small side projects that are counted in the total but not drawn as lanes
export const EXTRA_COMMITS = 14;
export const TIMELINE_START = "2025-12-01";

export const lanes: Lane[] = [
  {
    slug: "ticketing",
    color: "#6ea8ff",
    commits: 281,
    segs: [
      { start: "2025-12-18", end: "2026-01-07" },
      { start: "2026-06-10", end: "2026-08-18" },
      { start: "2026-12-07", end: "open" },
    ],
  },
  { slug: "asset-saas", color: "#ff7a59", commits: 206, segs: [{ start: "2026-03-10", end: "2026-08-04" }] },
  { slug: "company-sites", color: "#3fc1b0", commits: 200, segs: [{ start: "2026-05-26", end: "2026-11-26" }] },
  { slug: "creator-affiliate", color: "#58d68d", commits: 493, segs: [{ start: "2026-08-11", end: "open" }] },
  { slug: "public-service", color: "#b48cff", commits: 566, segs: [{ start: "2026-09-15", end: "open" }] },
  { slug: "certification", color: "#f5c451", commits: 134, segs: [{ start: "2026-10-07", end: "2026-10-23" }] },
  { slug: "payment-middleware", color: "#9aa5b1", commits: 0, ops: true, segs: [{ start: "2026-10-28", end: "open" }] },
  { slug: "coffee-store", color: "#ff9ec4", commits: 48, segs: [{ start: "2026-11-26", end: "2026-11-29" }] },
];

export const milestones: Milestone[] = [
  { key: "diskominfo", date: "2024-09-01", end: "2025-02-28" },
  { key: "joined", date: "2025-12-18" },
  { key: "promoted", date: "2026-07-01" },
  { key: "hackerrank", date: "2026-11-24" },
];

// Dates are handled in UTC so the timeline is identical in every timezone
export function toTime(iso: string | "open"): number {
  return Date.parse((iso === "open" ? NOW : iso) + "T00:00:00Z");
}

export function commitTotal(ls: Lane[] = lanes): number {
  return ls.reduce((sum, l) => sum + l.commits, 0) + EXTRA_COMMITS;
}

export function displayTotal(n: number): string {
  return (Math.floor(n / 100) * 100).toLocaleString("en-US") + "+";
}

export function timelineRange(ls: Lane[] = lanes): { t0: number; t1: number } {
  const latest = Math.max(toTime(NOW), ...ls.flatMap((l) => l.segs.map((s) => toTime(s.end))));
  const d = new Date(latest);
  return { t0: toTime(TIMELINE_START), t1: Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0) };
}

// First day of every month from t0 to t1, inclusive
export function monthTicks(range: { t0: number; t1: number }): number[] {
  const out: number[] = [];
  const d = new Date(range.t0);
  for (let m = 0; ; m++) {
    const t = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + m, 1);
    if (t > range.t1) return out;
    out.push(t);
  }
}

const DAY = 864e5;

// Commits per month, spreading each lane's commits evenly over its active days
export function monthlyCommits(range: { t0: number; t1: number }, ls: Lane[] = lanes): number[] {
  const ticks = monthTicks(range);
  const out = ticks.map(() => 0);
  for (const l of ls) {
    const spans = l.segs.map((s) => [toTime(s.start), toTime(s.end) + DAY] as const);
    const total = spans.reduce((sum, [a, b]) => sum + (b - a), 0);
    ticks.forEach((m0, i) => {
      const m1 = i + 1 < ticks.length ? ticks[i + 1] : range.t1 + DAY;
      for (const [a, b] of spans) out[i] += (l.commits * Math.max(0, Math.min(b, m1) - Math.max(a, m0))) / total;
    });
  }
  return out;
}

// Commits per day in each month, counting only days up to NOW so the running month is judged fairly
export function monthlyPace(range: { t0: number; t1: number }, ls: Lane[] = lanes): number[] {
  const ticks = monthTicks(range), end = toTime(NOW) + DAY;
  return monthlyCommits(range, ls).map((c, i) => {
    const m1 = Math.min(i + 1 < ticks.length ? ticks[i + 1] : range.t1 + DAY, end);
    const days = Math.max(1, (m1 - ticks[i]) / DAY);
    return c / days;
  });
}

const MONTHS: Record<"en" | "id", string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  id: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
};

// Quarterly labels for the hero axis; first and last carry the year
export function axisLabels(range: { t0: number; t1: number }, lang: "en" | "id"): string[] {
  const ticks = monthTicks(range);
  const picks = ticks.filter((_, i) => i % 3 === 0);
  if (picks[picks.length - 1] !== ticks[ticks.length - 1]) picks.push(ticks[ticks.length - 1]);
  return picks.map((t, i) => {
    const d = new Date(t), name = MONTHS[lang][d.getUTCMonth()];
    return i === 0 || i === picks.length - 1 ? `${name} '${String(d.getUTCFullYear()).slice(2)}` : name;
  });
}

// Whole months from the first branch to NOW
export function activeMonths(ls: Lane[] = lanes): number {
  const first = Math.min(...ls.flatMap((l) => l.segs.map((s) => toTime(s.start))));
  return Math.round((toTime(NOW) - first) / (30.44 * 864e5));
}

export function makeYOf(anchors: { t: number; y: number }[], bottom: number): (t: number) => number {
  const a = [...anchors].sort((p, q) => p.t - q.t);
  return (t) => {
    if (t <= a[0].t) return a[0].y;
    for (let k = 0; k < a.length - 1; k++) {
      const A = a[k], B = a[k + 1];
      if (t <= B.t) return A.y + (B.y - A.y) * ((t - A.t) / Math.max(1, B.t - A.t));
    }
    return bottom;
  };
}

export function segmentPath(o: { spineX: number; laneX: number; ya: number; yb: number; open: boolean; bottom: number }): string {
  const { spineX, laneX, ya, open, bottom } = o;
  const yb = Math.max(o.yb, ya + 70);
  const head = `M${spineX} ${ya} C${spineX} ${ya + 18} ${laneX} ${ya + 8} ${laneX} ${ya + 28} `;
  return open
    ? head + `V${bottom}`
    : head + `V${yb - 28} C${laneX} ${yb - 8} ${spineX} ${yb - 18} ${spineX} ${yb}`;
}

export type StoryEntry = { kind: "lane" | "milestone"; key: string; date: string };

export function orderStory(ls: Lane[] = lanes, ms: Milestone[] = milestones): StoryEntry[] {
  const entries: StoryEntry[] = [
    ...ms.map((m) => ({ kind: "milestone" as const, key: m.key, date: m.date })),
    ...ls.map((l) => ({ kind: "lane" as const, key: l.slug, date: l.segs[0].start })),
  ];
  return entries.sort((a, b) => toTime(a.date) - toTime(b.date) || (a.kind === "milestone" ? -1 : 1));
}

export function dotTimes(lane: Lane, perDot = 12): number[] {
  const n = Math.round(lane.commits / perDot);
  const spans = lane.segs.map((s) => [toTime(s.start), toTime(s.end)] as const);
  const total = spans.reduce((sum, [a, b]) => sum + (b - a), 0);
  const out: number[] = [];
  for (let k = 0; k < n; k++) {
    let t = ((k + 0.5) / n) * total;
    for (const [a, b] of spans) {
      if (t <= b - a) { out.push(a + t); break; }
      t -= b - a;
    }
  }
  return out;
}
