#!/usr/bin/env node
// netsu-peccable shoot: screenshots of a rendered page plus a QA report, so the change is seen,
// not inferred. Desktop 1440×900, mobile 390×844 (touch), and an early desktop frame at 0.35 s.
//
// Ported from MotionSites' scripts/shoot.py (https://github.com/Motionsites-AI/claude-skill),
// MIT License, Copyright (c) 2026 MotionSites. Rewritten in Node; checks added: background at the
// at 0.35 s, text left at opacity 0, the H1's font. Render checks after Hallmark's render linter
// (https://github.com/Nutlope/hallmark, MIT License, Copyright (c) 2026 Hallmark contributors),
// written anew: contrast as painted, `hidden` defeated by CSS, content cut off or lost on a phone.

import { mkdirSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const HELP = `Usage:
  node shoot.mjs <file.html | http://localhost:5173/path> [out_dir] [--wait 2.5] [--full] [--views desktop,mobile,small,tablet,wide] [--scroll 0,25,50,75,100] [--reduced] [--dark]

Writes <out_dir>/desktop.png, mobile.png and desktop-early.png (default out_dir: shots), then prints
a JSON report. Exit 1 when a blocking item is found, 2 when Playwright cannot start.
Needs playwright-core (or playwright) resolvable from the current folder, and Chrome or Edge
installed; no browser download.
--scroll also writes <view>-scroll-NN.png at each percentage of the scrollable height: blocking
when a stop is not reached, a warning when two neighbouring stops look identical (a stuck stage).
--reduced emulates prefers-reduced-motion: reduce. --dark emulates prefers-color-scheme: dark (shots end in -dark).
Also blocking: an element with \`hidden\` that CSS still shows. Also warned: text or a field edge under
the WCAG contrast (only where the backdrop is flat colour), text under 12 px, a word cut in two in a heading or a button, a wrapped button
label, content past a screen edge that clipping hides, 40 words or more on desktop gone on mobile.
--full walks the page first (60 screens at most), so lazy images and scroll reveals are in the shot.`;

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
const dark = argv.includes("--dark");
const tone = dark ? "-dark" : "";
const url = /^[a-z]+:\/\//i.test(target) ? target : pathToFileURL(resolve(target)).href;

let chromium;
for (const name of ["playwright-core", "playwright"]) {
  try { ({ chromium } = createRequire(join(process.cwd(), "x.js"))(name)); break; } catch {}
}
if (!chromium) {
  console.error("playwright-core not found from this folder. Ask before installing: npm i -D playwright-core");
  process.exit(2);
}

const QA = async (full) => {
  const vw = document.documentElement.clientWidth;
  const name = (e) => e.tagName.toLowerCase() + (typeof e.className === "string" && e.className ? "." + e.className.trim().split(/\s+/)[0] : "");
  const wide = [...document.querySelectorAll("body *")].filter((e) => {
    const r = e.getBoundingClientRect();
    return r.width && r.right > vw + 1 && getComputedStyle(e).position !== "fixed";
  }).slice(0, 5).map(name);
  const OFF = '[inert], [aria-hidden="true"], [hidden], dialog:not([open])';
  const quote = (e) => name(e) + " \"" + e.innerText.trim().replace(/\s+/g, " ").slice(0, 30) + "\"";
  // The checks below scroll things into view, carousels and the root included: put each one back.
  const spots = [document.scrollingElement, ...document.querySelectorAll("body *")].map((e) => [e, e.scrollLeft, e.scrollTop]);
  const faded = (e) => {
    for (let n = e; n && n !== document.body; n = n.parentElement) if (getComputedStyle(n).opacity === "0") return n;
    return null;
  };
  const suspects = [...document.querySelectorAll("h1,h2,h3,p,a,button,li,label")].filter((e) => {
    const r = e.getBoundingClientRect();
    if (!r.width || (!full && r.top > innerHeight) || !e.innerText.trim() || e.closest(OFF)) return false;
    // A floating label hides while the placeholder stands in for it.
    if (e.control?.matches(":placeholder-shown")) return false;
    const n = faded(e);
    // Below the first screen, a faded overlay is a closed menu or a tooltip, not a lost reveal.
    return n && !(r.top > innerHeight && /absolute|fixed/.test(getComputedStyle(n).position));
  });
  const hidden = [];
  for (const e of suspects.slice(0, 20)) {
    // Below the fold a reveal may have reset on leaving: bring it on screen and look again.
    if (e.getBoundingClientRect().top > innerHeight) {
      e.scrollIntoView({ block: "center", behavior: "instant" });
      await new Promise((ok) => setTimeout(ok, 900));
    }
    if (faded(e)) hidden.push(quote(e));
    if (hidden.length === 5) break;
  }

  // `hidden` loses to any `display` rule, so the element shows anyway.
  const defeated = [...document.querySelectorAll('[hidden]:not([hidden="until-found"])')].filter((e) => {
    const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
    return r.width && r.height && cs.display !== "none" && cs.visibility === "visible" && !faded(e);
  }).slice(0, 5).map(name);

  // Elements that hold their own words, as the visitor can read them.
  const ownText = (e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(" ").replace(/\s+/g, " ").trim();
  const laidOut = [...document.querySelectorAll("body, body *")].slice(0, 4000).filter((e) => {
    if (/^(script|style|noscript|option|title)$/i.test(e.tagName) || !ownText(e)) return false;
    const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
    return r.width > 1 && r.height > 1 && cs.visibility === "visible" && !e.closest(OFF);
  });
  const texts = laidOut.filter((e) => !faded(e));
  const small = texts.filter((e) => !e.closest("sup, sub, svg") && parseFloat(getComputedStyle(e).fontSize) < 12)
    .slice(0, 5).map((e) => quote(e) + " " + getComputedStyle(e).fontSize);

  const wrapped = [...document.querySelectorAll('button, [role="button"], a[class*="btn"], a[class*="button"]')].filter((e) => {
    const walk = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), nodes = [];
    while (walk.nextNode()) if (walk.currentNode.textContent.trim()) nodes.push(walk.currentNode);
    // One short text node on two lines; a card with a title and a description is not a label.
    if (nodes.length !== 1 || nodes[0].textContent.trim().length > 40 || !e.getBoundingClientRect().width) return false;
    const range = document.createRange();
    range.selectNodeContents(nodes[0]);
    return new Set([...range.getClientRects()].map((r) => Math.round(r.top / 4))).size > 1;
  }).slice(0, 5).map(quote);

  // A word painted on two lines with no hyphen: `overflow-wrap` cut it because the box is too narrow.
  const splitWords = [];
  for (const e of texts) {
    if (splitWords.length === 5) break;
    // `hyphens: auto` draws hyphens this cannot see.
    if (!e.closest('h1, h2, h3, h4, label, button, [role="button"], th') || getComputedStyle(e).hyphens === "auto") continue;
    for (const node of [...e.childNodes].filter((n) => n.nodeType === 3)) {
      // Scripts written without spaces break anywhere by design; a soft hyphen ends a match.
      const cut = [...node.textContent.matchAll(/[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}\p{M}\d]{3,}/gu)].find((m) => {
        // The first and last letters; the last box of each, since a soft hyphen before it adds one.
        const [first, last] = [m.index, m.index + m[0].length - 1].map((at) => {
          const range = document.createRange();
          range.setStart(node, at);
          range.setEnd(node, at + 1);
          return [...range.getClientRects()].at(-1);
        });
        // Half a line down, not a whole one: tight headings have lines that overlap.
        return first && last && last.top > first.top + first.height / 2;
      });
      if (cut) { splitWords.push(name(e) + " \"" + cut[0].slice(0, 40) + "\""); break; }
    }
  }

  // Past a screen edge with nothing to scroll: a root that clips hides it for good.
  const root = getComputedStyle(document.documentElement).overflowX, body = getComputedStyle(document.body).overflowX;
  const clips = /hidden|clip/.test(root) || (root === "visible" && /hidden|clip/.test(body));
  const cutOff = !clips ? [] : [...document.querySelectorAll("body *")].filter((e) => {
    if (!(ownText(e) || /^(img|input|select|textarea|button)$/i.test(e.tagName)) || e.closest(OFF) || faded(e) || e.matches('img[alt=""]')) return false;
    const r = e.getBoundingClientRect();
    // Wholly off to the left is a skip link or a drawer.
    if (r.width <= 1 || r.right <= 0 || (r.right <= vw + 1 && r.left >= -1) || getComputedStyle(e).visibility !== "visible") return false;
    for (let n = e; n && n !== document.body; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.position === "fixed" || (n !== e && cs.overflowX !== "visible")) return false;
      // Moved wholly past the right edge by position or transform: a closed drawer.
      if (r.left >= vw && (cs.position === "absolute" || cs.transform !== "none")) return false;
    }
    return true;
  }).slice(0, 5).map((e) => name(e) + (ownText(e) ? " \"" + ownText(e).slice(0, 30) + "\"" : ""));

  // Contrast as painted: compose the flat backgrounds under the element. An image, a gradient, a
  // filter or a drawn pseudo-element makes the backdrop unknown, and then nothing is said.
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ink = canvas.getContext("2d", { willReadFrequently: true });
  const rgba = (colour) => {
    ink.clearRect(0, 0, 1, 1);
    ink.fillStyle = colour;
    ink.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ink.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
  };
  const over = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3]));
  const lum = (c) => c.slice(0, 3).map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
  const drawn = (e) => ["::before", "::after"].some((p) => {
    const cs = getComputedStyle(e, p);
    return cs.content !== "none" && cs.content !== "normal" && (cs.backgroundImage !== "none" || rgba(cs.backgroundColor)[3] > 0);
  });
  const reach = new CSSStyleSheet();
  reach.replaceSync("*,*::before,*::after{pointer-events:auto!important}");
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, reach];
  // What the browser paints when nothing else does: the root or body background, else its canvas.
  const probe = document.body.appendChild(document.createElement("i"));
  probe.style.color = "Canvas";
  const base = () => {
    for (const n of [document.documentElement, document.body]) {
      const cs = getComputedStyle(n);
      if (cs.backgroundImage !== "none") return null;
      const c = rgba(cs.backgroundColor);
      if (c[3] > 0) return over(c, rgba(getComputedStyle(probe).color));
    }
    return rgba(getComputedStyle(probe).color).slice(0, 3);
  };
  const backdrop = (e, box, self) => {
    e.scrollIntoView({ block: "center", behavior: "instant" });
    const r = box();
    const stack = document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    const at = stack.indexOf(e);
    if (at < 0) return null;
    for (let n = e; n; n = n.parentElement) {
      const cs = getComputedStyle(n);
      // Slotted text sits on backgrounds drawn inside a shadow root, which this cannot see.
      if (cs.filter !== "none" || cs.mixBlendMode !== "normal" || Number(cs.opacity) < 1 || n.assignedSlot) return null;
    }
    const layers = [];
    for (const n of stack.slice(at + (self ? 0 : 1))) {
      const cs = getComputedStyle(n);
      let alpha = 1;
      for (let p = n; p; p = p.parentElement) alpha *= Number(getComputedStyle(p).opacity);
      if (alpha === 0) continue;
      if (alpha < 1) return null;
      if (/^(img|video|canvas|svg|picture|iframe)$/i.test(n.tagName) || cs.backgroundImage !== "none" || drawn(n)) return null;
      const c = rgba(cs.backgroundColor);
      if (c[3] > 0) layers.push(c);
      if (c[3] >= 0.999) break;
    }
    const under = layers.some((c) => c[3] >= 0.999) ? [255, 255, 255] : base();
    return under && layers.reverse().reduce((below, c) => over(c, below), under);
  };
  const lowContrast = [], faintFields = [];
  for (const e of texts.slice(0, 600)) {
    if (lowContrast.length === 5) break;
    if (e.closest(':disabled, [aria-disabled="true"], svg')) continue;
    const cs = getComputedStyle(e), fg = rgba(cs.color), size = parseFloat(cs.fontSize);
    if (fg[3] < 0.1 || cs.textShadow !== "none") continue;
    const node = [...e.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
    const range = document.createRange();
    range.selectNodeContents(node);
    const bg = backdrop(e, () => range.getClientRects()[0] || e.getBoundingClientRect(), true);
    if (!bg) continue;
    const need = size >= 24 || (size >= 18.66 && Number(cs.fontWeight) >= 700) ? 3 : 4.5;
    const got = ratio(over(fg, bg), bg);
    if (got < need) lowContrast.push(`${quote(e)} ${got.toFixed(2)}:1, needs ${need}`);
  }
  for (const e of document.querySelectorAll('textarea, select, input:not([type]), input[type="text"], input[type="email"], input[type="search"], input[type="password"], input[type="url"], input[type="tel"], input[type="number"]')) {
    if (faintFields.length === 5) break;
    const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
    // No border or a shadow ring: the edge is drawn somewhere this does not read.
    if (!r.width || e.disabled || e.closest(OFF) || cs.visibility !== "visible" || !parseFloat(cs.borderBottomWidth) || cs.boxShadow !== "none") continue;
    const around = backdrop(e, () => e.getBoundingClientRect(), false);
    if (!around) continue;
    const fill = over(rgba(cs.backgroundColor), around);
    const got = Math.max(ratio(over(rgba(cs.borderBottomColor), around), around), ratio(fill, around));
    if (got < 3) faintFields.push(`${name(e)} ${got.toFixed(2)}:1, needs 3`);
  }
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== reach);
  probe.remove();
  for (const [e, left, top] of spots) if (e.scrollLeft !== left || e.scrollTop !== top) e.scrollTo({ left, top, behavior: "instant" });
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
    hiddenButShown: defeated,
    lowContrast,
    faintFields,
    smallText: small,
    wrappedButtons: wrapped,
    splitWords,
    cutOff,
    // Menus and side columns fold away on a phone by design: only the page's own words count.
    words: [...new Set(laidOut.filter((e) => !e.closest('nav, aside, header, footer, [role="navigation"], [role="menu"]')).map(ownText))],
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
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile, reducedMotion: reduced ? "reduce" : "no-preference", colorScheme: dark ? "dark" : "light" });
  const page = await ctx.newPage();
  const errors = [], failed = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 200)));
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  page.on("requestfailed", (r) => !/ERR_ABORTED/.test(r.failure()?.errorText || "") && failed.push(`${r.url().slice(0, 100)} (${r.failure()?.errorText})`));
  page.on("response", (r) => r.status() >= 400 && failed.push(`${r.url().slice(0, 100)} (HTTP ${r.status()})`));
  await page.goto(url, { waitUntil: "commit", timeout: 60000 });
  if (view === "desktop") {
    await page.waitForTimeout(350);
    await page.screenshot({ path: join(out, `desktop-early${tone}.png`) });
    report.backgroundAt350ms = await page.evaluate(() => document.documentElement
      ? getComputedStyle(document.documentElement).backgroundColor + " / " + (document.body ? getComputedStyle(document.body).backgroundColor : "no body")
      : "no document yet").catch(() => "not readable");
  }
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(wait);
  if (full) {
    // Lazy images and scroll reveals below the first screen run only once scrolled to.
    await page.evaluate(async () => {
      const root = document.documentElement, pause = () => new Promise((ok) => setTimeout(ok, 200));
      const go = async (top) => { window.scrollTo({ top, behavior: "instant" }); await pause(); };
      for (let y = innerHeight; y < Math.min(root.scrollHeight, 60 * innerHeight); y += innerHeight) await go(y);
      await go(root.scrollHeight);
      await go(0);
    });
    await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(wait);
  }
  await page.screenshot({ path: join(out, `${view}${tone}.png`), fullPage: full });
  const qa = await page.evaluate(QA, full);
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
  if (qa.hiddenButShown.length) b.push(`${view}: \`hidden\` set but still shown, a display rule wins (${qa.hiddenButShown.join(", ")})`);
  for (const [list, what] of [[qa.lowContrast, "text under the contrast minimum"], [qa.faintFields, "field edge hard to see"],
    [qa.smallText, "text under 12 px"], [qa.wrappedButtons, "button label on two lines"], [qa.splitWords, "a word cut in two"], [qa.cutOff, "cut off past the screen edge, no way to scroll to it"]]) {
    if (list.length) report.warnings.push(`${view}: ${what} (${list.join("; ")})`);
  }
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
      const name = `${view}-scroll-${String(stop).padStart(2, "0")}${tone}.png`;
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

if (report.desktop && report.mobile) {
  const kept = new Set(report.mobile.words);
  const lost = report.desktop.words.filter((t) => !kept.has(t));
  const count = lost.join(" ").split(/\s+/).filter(Boolean).length;
  if (count >= 40) report.warnings.push(`mobile: ${count} words shown on desktop are gone (${lost.slice(0, 2).map((t) => `"${t.slice(0, 40)}"`).join(", ")})`);
}
for (const view of views) delete report[view]?.words;

const transparent = (c) => /rgba\(0, 0, 0, 0\)/.test(c.split(" / ")[0]) && /rgba\(0, 0, 0, 0\)/.test(c.split(" / ")[1] || "");
if (report.backgroundAt350ms && report.desktop && transparent(report.backgroundAt350ms) && !transparent(report.desktop.background))
  report.warnings.push("desktop: html and body have no background at 0.35 s but do later: look at desktop-early.png for a white flash");

console.log(JSON.stringify(report, null, 1));
console.log(`\nScreenshots in ${out}. Open them and look before saying anything about the page.`);
process.exit(report.blocking.length ? 1 : 0);
