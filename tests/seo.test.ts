import { expect, test } from "vitest";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { personJsonLd } from "@/lib/seo";

const URL0 = "https://muhamadramdhani.vercel.app";

test("sitemap lists home and the 8 case studies on the vercel domain", () => {
  const entries = sitemap();
  expect(entries).toHaveLength(9);
  for (const e of entries) expect(e.url.startsWith(URL0)).toBe(true);
  expect(entries.map((e) => e.url)).toContain(`${URL0}/work/asset-saas`);
});

test("robots points at the sitemap", () => {
  expect(robots().sitemap).toBe(`${URL0}/sitemap.xml`);
});

test("person JSON-LD has no phone and links two profiles", () => {
  const p = personJsonLd();
  expect(p).not.toHaveProperty("telephone");
  expect(p.sameAs).toHaveLength(2);
  expect(p.worksFor.name).toBe("PT Viriya Teknologi Data");
  expect(p.jobTitle).toBe("Full-Stack Developer");
});
