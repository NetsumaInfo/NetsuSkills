#!/usr/bin/env node
// netsu-peccable shoot: screenshots of a rendered page plus a QA report, so the change is seen,
// not inferred. Desktop 1440×900, mobile 390×844 (touch), and an early desktop frame at 0.35 s.
//
// Ported from MotionSites' scripts/shoot.py (https://github.com/Motionsites-AI/claude-skill),
// MIT License, Copyright (c) 2026 MotionSites. Rewritten in Node; checks added: background at the
// at 0.35 s, text left at opacity 0, the H1's font.

import { mkdirSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const HELP = `Usage:
  node shoot.mjs <file.html | http://localhost:5173/path> [out_dir] [--wait 2.5] [--full] [--views desktop,mobile,small,tablet,wide] [--scroll 0,25,50,75,100] [--reduced]

Writes <out_dir>/desktop.png, mobile.png and desktop-early.png (default out_dir: shots), then prints
a JSON report. Exit 1 when a blocking item is found, 2 when Playwright cannot start.
Needs playwright-core (or playwright) resolvable from the current folder, and Chrome or Edge
installed; no browser download.
--scroll also writes <view>-scroll-NN.png at each percentage of the scrollable height: blocking
when a stop is not reached, a warning when two neighbouring stops look identical (a stuck stage).
--reduced emulates prefers-reduced-motion: reduce.`;

const argv = process.argv.slice(2);
if (argv.includes("--help")) { console.log(HELP); process.exit(0); }
const flag = (n, d) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : d; };
const pos = argv.filter((a, i) => !a.startsWith("--") && !["--wait", "--views", "--scroll"].includes(argv[i - 1]));
const target = pos[0];
if (!target) { console.log(HELP); process.exit(2); }
const out = resolve(pos[1] || "shots");
const wait = Number(flag("--wait", "2.5")) * 1000;
const full = argv.includes("--full");
const ALL = { desktop: [1440, 900], mobile: [390, 844], small: [320, 640], tablet: [768, 1024], wide: [1920, 1080] };
const views = flag("--views", "desktop,mobile").split(",").filter((v) => ALL[v]);
const stops = flag("--scroll", "") ? flag("--scroll", "").split(",").map(Number).filter((n) => n >= 0 && n <= 100) : [];
const reduced = argv.includes("--reduced");
const url = /^[a-z]+:\/\//i.test(target) ? target : pathToFileURL(resolve(target)).href;

let chromium;
for (const name of ["playwright-core", "playwright"]) {
  try { ({ chromium } = createRequire(join(process.cwd(), "x.js"))(name)); break; } catch {}
}
if (!chromium) {
  console.error("playwright-core not found from this folder. Ask before installing: npm i -D playwright-core");
  process.exit(2);
}

const QA = () => {
  const vw = document.documentElement.clientWidth;
  const name = (e) => e.tagName.toLowerCase() + (typeof e.className === "string" && e.className ? "." + e.className.trim().split(/\s+/)[0] : "");
  const wide = [...document.querySelectorAll("body *")].filter((e) => {
    const r = e.getBoundingClientRect();
    return r.width && r.right > vw + 1 && getComputedStyle(e).position !== "fixed";
  }).slice(0, 5).map(name);
  const hidden = [...document.querySelectorAll("h1,h2,h3,p,a,button,li,label")].filter((e) => {
    const r = e.getBoundingClientRect();
    if (!r.width || r.top > innerHeight || !e.innerText.trim()) return false;
    if (e.closest('[inert], [aria-hidden="true"], [hidden], dialog:not([open])')) return false;
    for (let n = e; n && n !== document.body; n = n.parentElement) if (getComputedStyle(n).opacity === "0") return true;
    return false;
  }).slice(0, 5).map((e) => name(e) + " \"" + e.innerText.trim().slice(0, 30) + "\"");
  const h1 = document.querySelector("h1");
  return {
    title: document.title,
    background: getComputedStyle(document.documentElement).backgroundColor + " / " + getComputedStyle(document.body).backgroundColor,
    horizontalOverflow: (() => {
      // overflow-x hidden or clip on html (or on body, propagated) means the user cannot scroll sideways
      const ox = (el) => getComputedStyle(el).overflowX, cut = (v) => v === "hidden" || v === "clip";
      const root = ox(document.documentElement);
      if (cut(root) || (root === "visible" && cut(ox(document.body)))) return false;
      return document.documentElement.scrollWidth > vw + 1;
    })(),
    overflowingElements: wide,
    textAtOpacityZero: hidden,
    brokenImages: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src.slice(0, 90)),
    videos: [...document.querySelectorAll("video")].map((v) => ({ src: (v.currentSrc || v.src || "").slice(0, 90), ready: v.readyState, paused: v.paused, error: v.error ? v.error.code : null })),
    fontsLoaded: [...new Set([...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replace(/"/g, "")))],
    h1: h1 ? { text: h1.innerText.slice(0, 60), size: getComputedStyle(h1).fontSize, font: getComputedStyle(h1).fontFamily.slice(0, 50) } : null,
  };
};

mkdirSync(out, { recursive: true });
let browser, engine;
for (const channel of ["chrome", "msedge", undefined]) {
  try { browser = await chromium.launch(channel ? { channel } : {}); engine = channel || "bundled chromium"; break; } catch {}
}
if (!browser) { console.error("No Chrome, Edge or Playwright Chromium could start."); process.exit(2); }

const report = { url, browser: engine, blocking: [], warnings: [] };
for (const view of views) {
  const [width, height] = ALL[view];
  const mobile = view === "mobile";
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile, reducedMotion: reduced ? "reduce" : "no-preference" });
  const page = await ctx.newPage();
  const errors = [], failed = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 200)));
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  page.on("requestfailed", (r) => !/ERR_ABORTED/.test(r.failure()?.errorText || "") && failed.push(`${r.url().slice(0, 100)} (${r.failure()?.errorText})`));
  page.on("response", (r) => r.status() >= 400 && failed.push(`${r.url().slice(0, 100)} (HTTP ${r.status()})`));
  await page.goto(url, { waitUntil: "commit", timeout: 60000 });
  if (view === "desktop") {
    await page.waitForTimeout(350);
    await page.screenshot({ path: join(out, "desktop-early.png") });
    report.backgroundAt350ms = await page.evaluate(() => document.documentElement
      ? getComputedStyle(document.documentElement).backgroundColor + " / " + (document.body ? getComputedStyle(document.body).backgroundColor : "no body")
      : "no document yet").catch(() => "not readable");
  }
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(wait);
  await page.screenshot({ path: join(out, `${view}.png`), fullPage: full });
  const qa = await page.evaluate(QA);
  qa.consoleErrors = errors.slice(0, 10);
  qa.failedRequests = failed.slice(0, 10);
  report[view] = qa;
  const b = report.blocking;
  if (errors.length) b.push(`${view}: ${errors.length} console error(s)`);
  if (failed.length) b.push(`${view}: ${failed.length} failed request(s)`);
  if (qa.horizontalOverflow) b.push(`${view}: horizontal overflow (${qa.overflowingElements.join(", ")})`);
  if (qa.brokenImages.length) b.push(`${view}: ${qa.brokenImages.length} broken image(s)`);
  if (qa.textAtOpacityZero.length) b.push(`${view}: text still at opacity 0 after ${wait / 1000} s (${qa.textAtOpacityZero.join(", ")})`);
  if (qa.videos.some((v) => v.error && engine !== "bundled chromium")) b.push(`${view}: a video failed to load`);
  if (stops.length) {
    // A script can scroll a page the visitor cannot: check the root's overflow first.
    const locked = await page.evaluate(() => {
      const oy = (el) => getComputedStyle(el).overflowY, cut = (v) => v === "hidden" || v === "clip";
      const root = oy(document.documentElement);
      const off = cut(root) || (root === "visible" && cut(oy(document.body)));
      return off && document.documentElement.scrollHeight > innerHeight + 1;
    });
    if (locked) b.push(`${view}: the page is taller than the screen but html or body has overflow-y hidden: the visitor cannot scroll`);
    const shots = [];
    for (const stop of stops) {
      const want = await page.evaluate((s) => {
        const max = document.documentElement.scrollHeight - innerHeight;
        const y = Math.round((max * s) / 100);
        window.scrollTo({ top: y, behavior: "instant" });
        return { y, max };
      }, stop);
      await page.waitForTimeout(900);
      const got = await page.evaluate(() => scrollY);
      const name = `${view}-scroll-${String(stop).padStart(2, "0")}.png`;
      await page.screenshot({ path: join(out, name) });
      // Compare without the right 20 px: an overlay scrollbar moves there on every stop.
      const png = await page.screenshot({ clip: { x: 0, y: 0, width: width - 20, height } });
      shots.push({ stop, wanted: want.y, reached: Math.round(got), png: png.toString("base64") });
      if (Math.abs(got - want.y) > Math.max(4, want.max * 0.01)) b.push(`${view}: scroll stop ${stop} % not reached (wanted ${want.y}, at ${Math.round(got)})`);
    }
    // Share of pixels that differ by more than 16 in a channel; under 0.1 % reads as the same frame
    // (sub-pixel rendering of a pinned layer differs a little from stop to stop).
    const changed = (a, b) => page.evaluate(async ([a, b]) => {
      const load = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = "data:image/png;base64," + src; });
      const [ia, ib] = await Promise.all([load(a), load(b)]);
      const px = (img) => { const c = new OffscreenCanvas(img.width, img.height); const x = c.getContext("2d"); x.drawImage(img, 0, 0); return x.getImageData(0, 0, img.width, img.height).data; };
      const da = px(ia), db = px(ib); let n = 0;
      for (let k = 0; k < da.length; k += 4) if (Math.abs(da[k] - db[k]) > 16 || Math.abs(da[k + 1] - db[k + 1]) > 16 || Math.abs(da[k + 2] - db[k + 2]) > 16) n++;
      return n / (da.length / 4);
    }, [a, b]);
    for (let i = 1; i < shots.length; i++) {
      shots[i].changedFromPrevious = Number((await changed(shots[i - 1].png, shots[i].png)).toFixed(4));
      if (shots[i].changedFromPrevious < 0.001 && shots[i].reached !== shots[i - 1].reached)
        report.warnings.push(`${view}: scroll ${shots[i - 1].stop} % and ${shots[i].stop} % look identical: a stage that does not move, or a hold`);
    }
    qa.scroll = shots.map(({ png, ...rest }) => rest);
  }
  await ctx.close();
}
await browser.close();

const transparent = (c) => /rgba\(0, 0, 0, 0\)/.test(c.split(" / ")[0]) && /rgba\(0, 0, 0, 0\)/.test(c.split(" / ")[1] || "");
if (report.backgroundAt350ms && report.desktop && transparent(report.backgroundAt350ms) && !transparent(report.desktop.background))
  report.warnings.push("desktop: html and body have no background at 0.35 s but do later: look at desktop-early.png for a white flash");

console.log(JSON.stringify(report, null, 1));
console.log(`\nScreenshots in ${out}. Open them and look before saying anything about the page.`);
process.exit(report.blocking.length ? 1 : 0);
