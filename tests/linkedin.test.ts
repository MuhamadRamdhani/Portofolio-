import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { BANNED } from "./banned";

const doc = () => readFileSync("docs/linkedin.md", "utf8");

test("LinkedIn copy contains no banned words", () => {
  const text = doc();
  for (const b of BANNED) expect(text, `matches ${b}`).not.toMatch(b);
});

test("LinkedIn headline fits the 220-character limit", () => {
  const lines = doc().split(/\r?\n/);
  const i = lines.findIndex((l) => l.trim() === "## Headline");
  const headline = lines.slice(i + 1).find((l) => l.trim().length > 0)!.trim();
  expect(headline.length).toBeLessThanOrEqual(220);
  expect(headline).not.toMatch(/Devoloper|Ex-/);
});

test("LinkedIn copy uses the locked facts", () => {
  const text = doc();
  for (const fact of ["PT Viriya Teknologi Data", "Diskominfo Kabupaten Malang", "Sep 2024", "Feb 2025", "BCC66E825044", "D3"]) {
    expect(text).toContain(fact);
  }
});
