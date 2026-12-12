import { describe, expect, test } from "vitest";
import {
  NOW,
  commitTotal,
  displayTotal,
  dotTimes,
  lanes,
  makeYOf,
  monthTicks,
  monthlyCommits,
  monthlyPace,
  segmentPath,
  timelineRange,
  toTime,
  type Lane,
} from "@/lib/history";

const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

describe("history data", () => {
  test("commit total matches git history", () => {
    expect(commitTotal()).toBe(1942);
  });

  test("display total floors to hundreds", () => {
    expect(displayTotal(1942)).toBe("1,900+");
    expect(displayTotal(2005)).toBe("2,000+");
  });

  test("eight lanes in spec order with spec colours", () => {
    expect(lanes.map((l) => l.slug)).toEqual([
      "ticketing",
      "asset-saas",
      "company-sites",
      "creator-affiliate",
      "public-service",
      "certification",
      "payment-middleware",
      "coffee-store",
    ]);
    expect(lanes[0].color).toBe("#6ea8ff");
    expect(lanes[7].color).toBe("#ff9ec4");
  });

  test("only the bank lane is ops and has zero commits", () => {
    expect(lanes.filter((l) => l.ops).map((l) => l.slug)).toEqual(["payment-middleware"]);
    expect(lanes.find((l) => l.ops)!.commits).toBe(0);
  });

  test("open resolves to NOW", () => {
    expect(toTime("open")).toBe(toTime(NOW));
  });

  test("timelineRange extends to latest segment", () => {
    const extra: Lane[] = [
      ...lanes,
      { slug: "coffee-store", color: "#fff", commits: 1, segs: [{ start: "2027-03-01", end: "2027-05-20" }] },
    ];
    expect(iso(timelineRange(extra).t1)).toBe("2027-05-31");
    expect(iso(timelineRange().t1)).toBe("2026-12-31");
    expect(iso(timelineRange().t0)).toBe("2025-12-01");
  });
});

describe("geometry", () => {
  test("makeYOf interpolates and clamps", () => {
    const y = makeYOf([{ t: 0, y: 0 }, { t: 100, y: 500 }], 800);
    expect(y(50)).toBe(250);
    expect(y(-10)).toBe(0);
    expect(y(1e9)).toBe(800);
  });

  test("segmentPath merges closed lanes back to the spine and runs open lanes to the bottom", () => {
    expect(segmentPath({ spineX: 12, laneX: 40, ya: 100, yb: 400, open: false, bottom: 900 })).toMatch(/12 400$/);
    expect(segmentPath({ spineX: 12, laneX: 40, ya: 100, yb: 400, open: true, bottom: 900 })).toMatch(/V900$/);
  });

  test("segmentPath enforces a minimum visible height of 70", () => {
    expect(segmentPath({ spineX: 12, laneX: 40, ya: 100, yb: 110, open: false, bottom: 900 })).toMatch(/12 170$/);
  });

  test("dotTimes count and range", () => {
    const l = lanes.find((x) => x.slug === "asset-saas")!;
    const ts = dotTimes(l);
    expect(ts).toHaveLength(17);
    expect(Math.min(...ts)).toBeGreaterThan(toTime("2026-03-10"));
    expect(Math.max(...ts)).toBeLessThan(toTime("2026-08-04"));
    expect(dotTimes(lanes.find((x) => x.ops)!)).toEqual([]);
  });
});

describe("timeline is derived from data (6-month update)", () => {
  test("monthTicks covers every month from t0 to t1", async () => {
    const { monthTicks } = await import("@/lib/history");
    const ticks = monthTicks(timelineRange());
    expect(ticks).toHaveLength(13);
    expect(iso(ticks[0])).toBe("2025-12-01");
    expect(iso(ticks[12])).toBe("2026-12-01");
  });

  test("axisLabels are quarterly with the year on both ends", async () => {
    const { axisLabels } = await import("@/lib/history");
    expect(axisLabels(timelineRange(), "en")).toEqual(["Dec '25", "Mar", "Jun", "Sep", "Dec '26"]);
    expect(axisLabels(timelineRange(), "id")).toEqual(["Des '25", "Mar", "Jun", "Sep", "Des '26"]);
    const later: Lane[] = [...lanes, { slug: "coffee-store", color: "#fff", commits: 1, segs: [{ start: "2027-03-01", end: "2027-05-20" }] }];
    const labels = axisLabels(timelineRange(later), "en");
    expect(labels[labels.length - 1]).toBe("May '27");
  });

  test("activeMonths counts from the first branch to NOW", async () => {
    const { activeMonths } = await import("@/lib/history");
    expect(activeMonths()).toBe(12);
  });
});

describe("monthlyCommits", () => {
  const range = timelineRange();
  const m = monthlyCommits(range);

  test("one value per month tick", () => {
    expect(m).toHaveLength(monthTicks(range).length);
  });

  test("adds up to the lanes' commits", () => {
    expect(Math.abs(m.reduce((a, b) => a + b, 0) - lanes.reduce((a, l) => a + l.commits, 0))).toBeLessThan(2);
  });

  test("per-day pace shows the last quarter as the busiest, and the running month is not empty", () => {
    const r = monthlyPace(range);
    const idx = (iso: string) => monthTicks(range).indexOf(Date.parse(iso + "T00:00:00Z"));
    expect(r).toHaveLength(m.length);
    expect(r[idx("2026-11-01")]).toBeGreaterThan(3 * r[idx("2026-03-01")]);
    expect(r[idx("2026-10-01")]).toBe(Math.max(...r));
    expect(r[idx("2026-12-01")]).toBeGreaterThan(0.5 * Math.max(...r));
  });
});
