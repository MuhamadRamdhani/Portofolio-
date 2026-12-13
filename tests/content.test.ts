import { describe, expect, test } from "vitest";
import { readFileSync } from "node:fs";
import { cv } from "@/lib/cv";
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
    expect(dict.en.credentials.certs).toHaveLength(4);
  });

  test("IBM certificate uses the name printed on the credential", () => {
    for (const lang of ["en", "id"] as const) {
      expect(dict[lang].credentials.certs[3]).toMatchObject({ name: "Code Generation and Optimization Using IBM Granite", issuer: "IBM" });
    }
  });

  test("site data has no phone and correct logo", () => {
    expect(JSON.stringify(contact)).not.toMatch(/\d{3}-\d{4}/);
    expect(site.logo).toBe("Muhamad Ramdhani");
    expect(socials.github).toBe("https://github.com/MuhamadRamdhani");
  });

  test("creator platform does not imply automated payouts", () => {
    expect(dict.en.lanes["creator-affiliate"].facts.map((f) => f[0])).not.toContain("Payouts");
    expect(dict.id.lanes["creator-affiliate"].facts.map((f) => f[0])).not.toContain("Pembayaran");
  });

  test("production wording", () => {
    expect(dict.en.contact.production).toBe("4 systems I build or run in production");
    expect(dict.id.contact.production).toBe("4 sistem yang saya bangun atau jalankan di production");
  });

  test("creator platform is not claimed as live before launch", () => {
    for (const lang of ["en", "id"] as const) {
      const c = dict[lang].lanes["creator-affiliate"];
      expect(c.status).not.toMatch(/live|production/i);
      expect([c.one, ...c.detail.result].join(" ")).not.toMatch(/live (in|di) production|connected end to end|terhubung dari ujung ke ujung/i);
      expect(cv(lang).experience[0].bullets.join(" ")).not.toMatch(/live (in|di) production/i);
    }
    expect(readFileSync("docs/linkedin.md", "utf8")).not.toMatch(/live in production/i);
  });

  test("the Diskominfo milestone says what was built there", () => {
    expect(dict.en.story.diskominfoDid).toMatch(/Single Sign-On/);
    expect(dict.id.story.diskominfoDid).toMatch(/Single Sign-On/);
  });
});

test("ticketing Phase 2 says solo work, not leading a team", () => {
  const all = JSON.stringify([dict.en.lanes.ticketing, dict.id.lanes.ticketing, cv("en").experience[0], cv("id").experience[0]]) + readFileSync("docs/linkedin.md", "utf8");
  expect(all).not.toMatch(/leading Phase 2|Leading Phase 2|memimpin|Memimpin/);
  expect(dict.en.lanes.ticketing.one).toMatch(/on my own/);
  expect(dict.id.lanes.ticketing.one).toMatch(/seorang diri/);
});

test("payment middleware says set up on the bank's new servers, not a server migration", () => {
  const all = JSON.stringify([dict.en.lanes["payment-middleware"], dict.id.lanes["payment-middleware"], cv("en").experience[0], cv("id").experience[0]]) + readFileSync("docs/linkedin.md", "utf8").split("\n").filter((l) => /bank/i.test(l)).join("\n");
  expect(all).not.toMatch(/migrat|migrasi/i);
  expect(dict.en.lanes["payment-middleware"].one).toMatch(/new servers/);
  expect(dict.id.lanes["payment-middleware"].one).toMatch(/server baru/);
});

test("no git-command jargon in the top bar or the social preview card", () => {
  const files = ["components/TopBar.tsx", "app/opengraph-image.tsx", "lib/content.ts"].map((f) => readFileSync(f, "utf8")).join("\n");
  expect(files).not.toMatch(/git log/);
  expect(readFileSync("app/opengraph-image.tsx", "utf8")).not.toMatch(/~\/ramdhani/);
});
