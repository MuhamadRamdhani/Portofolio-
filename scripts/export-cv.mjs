// Prints /cv/en and /cv/id to PDFs in public/. Run via `npm run cv` (builds first).
// The phone number comes from CV_PHONE (env or the untracked .env.local) and is
// injected only into the printed page, never into the site or the repository.
import { spawn, execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const PORT = 3100;
const base = process.env.CV_BASE_URL ?? `http://localhost:${PORT}`;
let server = null;

function phone() {
  if (process.env.CV_PHONE) return process.env.CV_PHONE;
  if (existsSync(".env.local")) {
    const m = readFileSync(".env.local", "utf8").match(/^CV_PHONE=(.+)$/m);
    if (m) return m[1].trim().replace(/^["']|["']$/g, "");
  }
  throw new Error("CV_PHONE is not set (add CV_PHONE=... to .env.local)");
}

async function answers(url) {
  try { await fetch(url); return true; } catch { return false; }
}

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
  const tel = phone();
  if (!process.env.CV_BASE_URL) {
    // Something already on the port would serve an old build and produce a stale CV
    if (await answers(base)) throw new Error(`Port ${PORT} is already in use; stop that server first`);
    server = spawn("npx next start -p " + PORT, { shell: true, stdio: "ignore" });
    await waitFor(`${base}/cv/en`);
  }
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const lang of ["en", "id"]) {
    const out = `public/cv-muhamad-ramdhani-${lang}.pdf`;
    await page.goto(`${base}/cv/${lang}`, { waitUntil: "networkidle" });
    await page.evaluate((t) => { const s = document.querySelector("[data-phone]"); if (s) s.textContent = ` · ${t}`; }, tel);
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
