import { describe, expect, test } from "vitest";
import { dict } from "@/lib/content";
import { contact, site, socials } from "@/lib/data";
import { lanes } from "@/lib/history";
import { BANNED } from "./banned";



const strings = (o: unknown): string[] =>
  typeof o === "string" ? [o]
  : Array.isArray(o) ? o.flatMap(strings)
  : o && typeof o === "object" ? Object.values(o).flatMap(strings)
  : [];

const keys = (o: unknown, p = ""): string[] =>
  o && typeof o === "object" && !Array.isArray(o)
    ? Object.entries(o).flatMap(([k, v]) => [p + k, ...keys(v, p + k + ".")])
    : [];

describe("bilingual content", () => {
  test("en and id have identical key structure", () => {
    expect(keys(dict.id)).toEqual(keys(dict.en));
  });

  test("array lengths match between languages", () => {
    for (const l of lanes) {
      const en = dict.en.lanes[l.slug], id = dict.id.lanes[l.slug];
      expect(id.facts.length).toBe(en.facts.length);
      expect(id.detail.did.length).toBe(en.detail.did.length);
      expect(id.detail.result.length).toBe(en.detail.result.length);
    }
    expect(dict.id.toolbox.groups.map((g) => g.items.length)).toEqual(dict.en.toolbox.groups.map((g) => g.items.length));
    expect(dict.id.credentials.certs.length).toBe(dict.en.credentials.certs.length);
    expect(dict.id.about.paragraphs.length).toBe(dict.en.about.paragraphs.length);
  });

  test.each(["en", "id"] as const)("no banned words in %s copy", (l) => {
    for (const s of strings(dict[l])) for (const b of BANNED) expect(s, `"${s}" matches ${b}`).not.toMatch(b);
  });

  test("every lane has copy with three facts", () => {
    for (const l of lanes) {
      expect(dict.en.lanes[l.slug].title).toBeTruthy();
      expect(dict.en.lanes[l.slug].facts).toHaveLength(3);
    }
  });

  test("toolbox matches the locked stack", () => {
    expect(dict.en.toolbox.groups.map((g) => g.name)).toEqual(["Frontend", "Backend", "Data", "DevOps", "Testing", "AI"]);
    expect(dict.en.toolbox.groups.flatMap((g) => g.items)).not.toContain("Rocky");
  });

  test("certifications in order with HackerRank first", () => {
    expect(dict.en.credentials.certs[0].id).toBe("BCC66E825044");
    expect(dict.en.credentials.certs).toHaveLength(3);
  });

  test("site data has no phone and correct logo", () => {
    expect(JSON.stringify(contact)).not.toMatch(/\d{3}-\d{4}/);
    expect(site.logo).toBe("~/ramdhani");
    expect(socials.github).toBe("https://github.com/MuhamadRamdhani");
  });

  test("creator platform does not imply automated payouts", () => {
    expect(dict.en.lanes["creator-affiliate"].facts.map((f) => f[0])).not.toContain("Payouts");
    expect(dict.id.lanes["creator-affiliate"].facts.map((f) => f[0])).not.toContain("Pembayaran");
  });

  test("production wording", () => {
    expect(dict.en.contact.production).toBe("5 systems I build or run in production");
  });
});
