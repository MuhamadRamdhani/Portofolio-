import { describe, expect, test } from "vitest";
import { dict } from "@/lib/content";
import { lanes } from "@/lib/history";
import { findLane, workParams } from "@/lib/work";

describe("project detail pages", () => {
  test("workParams returns the 8 lane slugs", () => {
    expect(workParams()).toEqual(lanes.map((l) => ({ slug: l.slug })));
    expect(workParams()).toHaveLength(8);
  });

  test("findLane resolves known slugs and rejects unknown ones", () => {
    expect(findLane("asset-saas")?.color).toBe("#ff7a59");
    expect(findLane("unknown")).toBeUndefined();
  });

  test.each(["en", "id"] as const)("every %s detail lists 3 to 5 things done", (lang) => {
    for (const l of lanes) {
      const n = dict[lang].lanes[l.slug].detail.did.length;
      expect(n).toBeGreaterThanOrEqual(3);
      expect(n).toBeLessThanOrEqual(5);
    }
  });

  test("only the own project may contain a URL", () => {
    for (const l of lanes.filter((x) => x.slug !== "coffee-store")) {
      expect(JSON.stringify(dict.en.lanes[l.slug].detail)).not.toMatch(/https?:\/\//);
      expect(JSON.stringify(dict.id.lanes[l.slug].detail)).not.toMatch(/https?:\/\//);
    }
  });
});
