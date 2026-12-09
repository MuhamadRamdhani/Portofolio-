// Prints /cv/en and /cv/id to PDFs in public/. Uses CV_BASE_URL if set, otherwise
// starts `next start` on port 3100 (run `npm run build` first).
import { spawn, execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const PORT = 3100;
const base = process.env.CV_BASE_URL ?? `http://localhost:${PORT}`;
let server = null;

async function waitFor(url, ms = 30000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try { if ((await fetch(url)).ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Server not ready at ${url}`);
}

function stop() {
  if (!server) return;
  if (process.platform === "win32") { try { execSync(`taskkill /pid ${server.pid} /T /F`, { stdio: "ignore" }); } catch {} }
  else server.kill("SIGTERM");
}

const pageCount = (file) => (readFileSync(file, "latin1").match(/\/Type\s*\/Page(?!s)/g) ?? []).length;

try {
  if (!process.env.CV_BASE_URL) {
    server = spawn("npx", ["next", "start", "-p", String(PORT)], { shell: true, stdio: "ignore" });
    await waitFor(`${base}/cv/en`);
  }
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const lang of ["en", "id"]) {
    const out = `public/cv-muhamad-ramdhani-${lang}.pdf`;
    await page.goto(`${base}/cv/${lang}`, { waitUntil: "networkidle" });
    await page.pdf({ path: out, format: "A4", printBackground: false, preferCSSPageSize: true });
    const n = pageCount(out);
    console.log(`${out}: ${n} page(s)`);
    if (n > 2) throw new Error(`${out} has ${n} pages (max 2)`);
  }
  await browser.close();
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
} finally {
  stop();
}
