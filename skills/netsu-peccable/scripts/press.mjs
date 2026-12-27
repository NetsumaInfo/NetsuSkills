#!/usr/bin/env node
// netsu-peccable press: drives every visible control of a rendered page with a real mouse and
// keyboard, and reports how each one answers: hover, press (held, not released), keyboard focus,
// hit size, transition list. Writes one contact sheet, press-sheet.png, with the four states side
// by side, so the click feel is seen, not inferred from the CSS.

import { mkdirSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const HELP = `Usage:
  node press.mjs <file.html | http://localhost:5173/path> [out_dir] [--max 24] [--wait 1.5] [--selector "css"]

Hovers, presses (mouse held down, then released off the control so nothing is clicked) and
keyboard-focuses each visible control: button, [role=button|switch|checkbox|tab|menuitem|option],
summary, input[type=checkbox|radio|submit|button], a.btn-like links; then, for keyboard focus only,
text fields, selects and plain links. Writes <out_dir>/press-sheet.png (rest | hover | pressed |
focus) and prints a JSON report.
Exit 1 when a blocking item is found (a control with no visible keyboard focus), 2 when Playwright
cannot start. Needs playwright-core (or playwright) resolvable from the current folder, and Chrome
or Edge installed.`;

const argv = process.argv.slice(2);
if (argv.includes("--help")) { console.log(HELP); process.exit(0); }
const VALUED = ["--max", "--wait", "--selector"];
const flag = (n, d) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : d; };
const pos = argv.filter((a, i) => !a.startsWith("--") && !VALUED.includes(argv[i - 1]));
const target = pos[0];
if (!target) { console.log(HELP); process.exit(2); }
const out = resolve(pos[1] || "shots");
const max = Number(flag("--max", "24"));
const wait = Number(flag("--wait", "1.5")) * 1000;
const SELECTOR = flag("--selector",
  'button, [role="button"], [role="switch"], [role="checkbox"], [role="tab"], [role="menuitem"], [role="option"], summary, input[type="checkbox"], input[type="radio"], input[type="submit"], input[type="button"], a[class*="btn"], a[class*="button"]');
// Checked for keyboard focus only: a field or a text link owes no hover or press change.
const FOCUS_ONLY = flag("--selector", "") ? [] : ['input:not([type="hidden"]), select, textarea', "a[href]"];
const url = /^[a-z]+:\/\//i.test(target) ? target : pathToFileURL(resolve(target)).href;

let chromium;
for (const name of ["playwright-core", "playwright"]) {
  try { ({ chromium } = createRequire(join(process.cwd(), "x.js"))(name)); break; } catch {}
}
if (!chromium) {
  console.error("playwright-core not found from this folder. Ask before installing: npm i -D playwright-core");
  process.exit(2);
}

// Computed values compared between states, on the control and on its ::before and ::after
// (a state layer is often drawn on a pseudo-element).
// `near` adds the parent, the grandparent and the following siblings, with their pseudo-elements:
// the ring of a field or a custom checkbox is often drawn there.
const SNAP = (el, near) => {
  const P = ["backgroundColor", "backgroundImage", "color", "borderTopColor", "borderBottomColor", "boxShadow",
    "transform", "translate", "scale", "filter", "opacity", "outlineStyle", "outlineColor", "outlineWidth",
    "textDecorationLine", "textDecorationColor"];
  const s = {};
  for (const [k, pseudo] of [["", null], ["::before", "::before"], ["::after", "::after"]]) {
    const cs = getComputedStyle(el, pseudo);
    if (pseudo && (cs.content === "none" || cs.content === "normal")) continue;
    for (const p of P) s[k + p] = cs[p];
  }
  if (near) {
    const around = [el.parentElement, el.parentElement?.parentElement];
    for (let n = el.nextElementSibling; n && around.length < 7; n = n.nextElementSibling) around.push(n);
    around.forEach((n, i) => {
      if (!n || n === document.body) return;
      for (const pseudo of [null, "::before", "::after"]) {
        const cs = getComputedStyle(n, pseudo);
        if (pseudo && (cs.content === "none" || cs.content === "normal")) continue;
        for (const p of P) s[`near${i}${pseudo || ""} ${p}`] = cs[p];
      }
    });
  }
  return s;
};
const diff = (a, b) => Object.keys(b).filter((k) => a[k] !== b[k]);
const scaleOf = (t) => {
  const m = /matrix\(([^,]+),\s*([^,]+)/.exec(t || "");
  return m ? Math.hypot(Number(m[1]), Number(m[2])) : 1;
};

mkdirSync(out, { recursive: true });
let browser, engine;
for (const channel of ["chrome", "msedge", undefined]) {
  try { browser = await chromium.launch(channel ? { channel } : {}); engine = channel || "bundled chromium"; break; } catch {}
}
if (!browser) { console.error("No Chrome, Edge or Playwright Chromium could start."); process.exit(2); }

const report = { url, browser: engine, controls: [], blocking: [], warnings: [] };
try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "load", timeout: 60000 });
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(wait);

  const handles = [], focusOnly = new Set();
  const found = [];
  for (const [rank, selector] of [SELECTOR, ...FOCUS_ONLY].entries()) {
    for (const h of await page.$$(selector)) found.push([h, rank]);
  }
  let skipped = 0;
  for (const [h, rank] of found) {
    if (rank && (await h.evaluate((e, main) => e.matches(main), SELECTOR))) continue;
    const ok = await h.evaluate((e) => {
      const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
      if (!r.width || !r.height || cs.visibility === "hidden" || cs.display === "none") return false;
      if (e.closest('[inert], [aria-hidden="true"], [hidden], dialog:not([open])')) return false;
      if (e.matches(":disabled, [aria-disabled='true']")) return false;
      return true;
    });
    if (!ok) continue;
    if (handles.length >= max) { skipped++; continue; }
    handles.push(h);
    if (rank) focusOnly.add(h);
  }
  if (skipped) report.warnings.push(`${skipped} more control(s) not checked: raise --max`);

  // Read each control's own transition list, then turn transitions off so every state is read at
  // its end value, not halfway.
  const transitions = await Promise.all(handles.map((h) => h.evaluate((e) => {
    const cs = getComputedStyle(e);
    return { property: cs.transitionProperty, duration: cs.transitionDuration };
  })));
  await page.addStyleTag({ content: "*,*::before,*::after{transition-duration:0s!important;transition-delay:0s!important}" });

  const sheet = [];
  for (const [i, h] of handles.entries()) try {
    await h.scrollIntoViewIfNeeded().catch(() => {});
    await page.mouse.move(1, 1);
    await page.evaluate(() => document.activeElement && document.activeElement.blur());
    await page.waitForTimeout(150);
    const info = await h.evaluate((e) => {
      const r = e.getBoundingClientRect();
      const label = (e.getAttribute("aria-label") || e.innerText || e.value || e.title || "").trim().replace(/\s+/g, " ").slice(0, 32);
      return { name: e.tagName.toLowerCase() + (e.getAttribute("role") ? `[role=${e.getAttribute("role")}]` : "") + (label ? ` "${label}"` : ""), w: Math.round(r.width), h: Math.round(r.height) };
    });
    const box = await h.boundingBox();
    if (!box) continue;
    if (box.x + box.width <= 0 || box.x >= 1440 || box.y + box.height <= 0 || box.y >= 900) {
      report.warnings.push(`${info.name}: off screen at rest (drawer, skip link), not checked`);
      continue;
    }
    const clip = { x: Math.max(0, box.x - 12), y: Math.max(0, box.y - 12), width: box.width + 24, height: box.height + 24 };
    const shot = async () => (await page.screenshot({ clip })).toString("base64");

    const near = focusOnly.has(h) || (await h.evaluate((e) => e.matches("input, select, textarea")));
    const rest = await h.evaluate(SNAP, near); const restPng = await shot();
    // What moves on its own at rest (a spinner beside the field) is not an answer to the user.
    await page.waitForTimeout(150);
    const again = await h.evaluate(SNAP, near);
    const moving = new Set(diff(rest, again));
    const answers = (a, b) => diff(a, b).filter((k) => !moving.has(k));
    const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
    await page.mouse.move(cx, cy); await page.waitForTimeout(250);
    const hover = await h.evaluate(SNAP, near); const hoverPng = await shot();
    await page.mouse.down(); await page.waitForTimeout(250);
    const pressed = await h.evaluate(SNAP, near); const pressedPng = await shot();
    // Release off the control: no click event reaches it.
    await page.mouse.move(1, 1); await page.mouse.up(); await page.waitForTimeout(150);
    // Real keyboard focus: focus the control, step back and forward with Tab.
    await h.evaluate((e) => e.focus());
    await page.keyboard.press("Shift+Tab"); await page.keyboard.press("Tab");
    await page.waitForTimeout(150);
    const tabReached = await h.evaluate((e) => document.activeElement === e);
    const focusVisible = await h.evaluate((e) => e.matches(":focus-visible"));
    const focus = await h.evaluate(SNAP, near); const focusPng = await shot();
    await page.evaluate(() => document.activeElement && document.activeElement.blur());

    const c = {
      ...info,
      transition: transitions[i],
      hoverChanges: answers(rest, hover),
      pressChanges: answers(hover, pressed),
      pressScale: Number(scaleOf(pressed.transform).toFixed(3)),
      focusChanges: answers(rest, focus),
      focusVisible,
      tabReached,
    };
    report.controls.push(c);
    sheet.push({ name: c.name, imgs: [restPng, hoverPng, pressedPng, focusPng] });

    const n = c.name;
    if (!c.tabReached) report.warnings.push(`${n}: not reached by Tab (roving tabindex or tabindex=-1): focus not checked`);
    else if (!c.focusChanges.length) report.blocking.push(`${n}: no visible change on keyboard focus`);
    if (focusOnly.has(h)) continue;
    if (!c.hoverChanges.length) report.warnings.push(`${n}: no hover change (mouse users get no sign it is live)`);
    if (!c.pressChanges.length) report.warnings.push(`${n}: nothing changes while the mouse is held down (feedback only on release or never)`);
    if (c.pressScale < 0.95) report.warnings.push(`${n}: pressed scale ${c.pressScale}, below 0.95`);
    if (c.pressScale > 1.001) report.warnings.push(`${n}: grows when pressed (scale ${c.pressScale})`);
    if (c.w < 24 || c.h < 24) report.warnings.push(`${n}: ${c.w}×${c.h} px, under 24×24 (WCAG 2.5.8 unless spaced 24 px apart)`);
    if (/(^|,\s*)all(\s|,|$)/.test(c.transition.property) && c.transition.duration !== "0s") report.warnings.push(`${n}: transition: all`);
  } catch (e) {
    report.warnings.push(`control ${i + 1} not checked: ${String(e).split("\n")[0].slice(0, 120)}`);
  }

  // Contact sheet: one row per control, four states.
  const esc = (s) => s.replace(/[&<>]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[ch]));
  const html = `<!doctype html><meta charset="utf-8"><style>
    body{margin:0;padding:24px;font:13px/1.3 system-ui,sans-serif;background:#f4f4f2;color:#222}
    table{border-collapse:collapse}td,th{padding:6px 10px;border-bottom:1px solid #ddd;vertical-align:middle;text-align:left}
    th{font-weight:600}img{display:block;max-width:260px;background:repeating-conic-gradient(#e6e6e6 0 25%,#fff 0 50%) 0 0/12px 12px}
    td.n{max-width:220px;font-family:ui-monospace,monospace;font-size:12px}</style>
    <table><tr><th>control</th><th>rest</th><th>hover</th><th>pressed</th><th>focus (keyboard)</th></tr>
    ${sheet.map((r) => `<tr><td class="n">${esc(r.name)}</td>${r.imgs.map((b) => `<td><img src="data:image/png;base64,${b}"></td>`).join("")}</tr>`).join("")}
    </table>`;
  const sheetPage = await ctx.newPage();
  await sheetPage.setContent(html, { waitUntil: "load" });
  await sheetPage.screenshot({ path: join(out, "press-sheet.png"), fullPage: true });
  writeFileSync(join(out, "press-report.json"), JSON.stringify(report, null, 1));
} catch (e) {
  report.blocking.push(`press could not finish: ${String(e).slice(0, 200)}`);
}
await browser.close();

if (!report.controls.length) report.warnings.push(`no visible control matched the selector`);
console.log(JSON.stringify({ ...report, controls: report.controls.map((c) => ({ name: c.name, size: `${c.w}×${c.h}`, hover: c.hoverChanges.length, press: c.pressChanges.length, pressScale: c.pressScale, focus: c.focusChanges.length })) }, null, 1));
console.log(`\nContact sheet: ${join(out, "press-sheet.png")}. Full report: press-report.json. Open the sheet and look at each row.`);
process.exit(report.blocking.length ? 1 : 0);
