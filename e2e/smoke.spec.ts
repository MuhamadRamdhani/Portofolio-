import { expect, test } from "@playwright/test";

const LANE_TITLES = [
  "Client ticketing & knowledge base", "IT asset management SaaS", "Company profile websites", "Creator-affiliate platform",
  "Ministry public-service platform", "Certification & license portals", "Bank payment middleware (ops)", "Coffee roaster store",
];
const SLUGS = ["ticketing", "asset-saas", "company-sites", "creator-affiliate", "public-service", "certification", "payment-middleware", "coffee-store"];

test("home renders key sections", async ({ page }) => {
  await page.goto("/");
  for (const id of ["about", "work", "toolbox", "credentials", "contact"]) await expect(page.locator(`#${id}`)).toBeVisible();
  await expect(page.locator("h1")).toContainText("1,900+");
});

test("language toggle switches to Indonesian and lang persists", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto("/");
  await expect(page.locator("#about h2")).toHaveText("About");
  await page.getByTestId("lang-toggle").click();
  await expect(page.locator("#about h2")).toHaveText("Tentang");
  await page.reload();
  await expect(page.locator("#about h2")).toHaveText("Tentang");
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  expect(errors.filter((e) => /hydrat/i.test(e))).toEqual([]);
});

for (const width of [360, 320]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await page.waitForTimeout(500);
    const { sw, iw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
    expect(sw).toBeLessThanOrEqual(iw);
  });
}

test("content is readable without JavaScript", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3100/");
  for (const t of LANE_TITLES) await expect(page.getByRole("heading", { name: t })).toBeVisible();
  await expect(page.getByText("muhammadramdhani6417@gmail.com")).toBeVisible();
  await ctx.close();
});

test("reduced motion shows the headline immediately", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3100/");
  const opacity = await page.locator("h1 .ln > span").first().evaluate((el) => getComputedStyle(el).opacity);
  expect(opacity).toBe("1");
  await ctx.close();
});

test("work pages resolve and unknown slugs 404", async ({ request }) => {
  for (const s of SLUGS) expect((await request.get(`/work/${s}`)).status()).toBe(200);
  expect((await request.get("/work/unknown")).status()).toBe(404);
});

test("CV links resolve to PDFs", async ({ request }) => {
  for (const lang of ["en", "id"]) {
    const r = await request.get(`/cv-muhamad-ramdhani-${lang}.pdf`);
    expect(r.status()).toBe(200);
    expect(r.headers()["content-type"]).toContain("pdf");
  }
});

test("hero copy is never fully transparent while it animates in (LCP)", async ({ page }) => {
  await page.goto("/");
  const min = await page.evaluate(async () => {
    let m = 1;
    const end = performance.now() + 1500;
    while (performance.now() < end) {
      for (const el of Array.from(document.querySelectorAll(".eyebrow, .lede, .stats"))) m = Math.min(m, Number(getComputedStyle(el).opacity));
      await new Promise((r) => setTimeout(r, 30));
    }
    return m;
  });
  expect(min).toBeGreaterThan(0);
});

test("saved Indonesian never flashes English first", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("lang", "id"));
  await page.goto("/", { waitUntil: "commit" });
  await page.waitForSelector("#about h2", { state: "attached" });
  const state = await page.evaluate(() => {
    const h = document.querySelector("#about h2")!;
    return { text: h.textContent, hidden: getComputedStyle(h).visibility === "hidden" };
  });
  expect(state.hidden || state.text === "Tentang").toBe(true);
  await expect(page.locator("#about h2")).toHaveText("Tentang");
  await expect(page.locator("#about h2")).toBeVisible();
});

test("language toggle shows a visible keyboard focus ring", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("lang-toggle").focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  const outline = await page.getByTestId("lang-toggle").evaluate((el) => getComputedStyle(el).outlineStyle);
  expect(outline).not.toBe("none");
});

test("public pages never show the phone number or placeholder copy", async ({ request }) => {
  for (const path of ["/", "/cv/en", "/cv/id", "/work/coffee-store"]) {
    const html = await (await request.get(path)).text();
    expect(html, path).not.toMatch(/857\D{0,3}6146|6146\D{0,3}4821/);
    expect(html, path).not.toMatch(/go here once it's deployed|masuk di sini setelah di-deploy/);
  }
});

test("story commits stay dim until the graph line reaches them, then light up", async ({ page }) => {
  await page.goto("/");
  const last = page.locator(".story .commit:not(.end)").last();
  await expect.poll(() => last.evaluate((el) => Number(getComputedStyle(el).opacity)), { timeout: 5000 }).toBeLessThan(0.5);
  await last.scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 400);
  await expect.poll(() => last.evaluate((el) => getComputedStyle(el).opacity), { timeout: 5000 }).toBe("1");
});
