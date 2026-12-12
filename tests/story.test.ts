import { expect, test } from "vitest";
import { lanes, milestones, orderStory } from "@/lib/history";

test("orderStory sorts by start date with milestones before lanes on the same day", () => {
  const keys = orderStory(lanes, milestones).map((e) => e.key);
  expect(keys.slice(0, 3)).toEqual(["diskominfo", "joined", "ticketing"]);
  expect(keys.indexOf("promoted")).toBe(keys.indexOf("company-sites") + 1);
  expect(keys.indexOf("creator-affiliate")).toBe(keys.indexOf("promoted") + 1);
  expect(keys).toHaveLength(lanes.length + milestones.length);
  expect(keys[keys.length - 1]).toBe("coffee-store");
});

test("orderStory entries carry their kind and start date", () => {
  const first = orderStory(lanes, milestones)[2];
  expect(first).toEqual({ kind: "lane", key: "ticketing", date: "2025-12-18" });
});
