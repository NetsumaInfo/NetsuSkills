#!/usr/bin/env node
// netsu-peccable seo: crawls a site from one URL and checks what decides whether search engines can
// index the right page and understand it. Raw HTML (what a crawler gets first) and the rendered page
// (after JavaScript) are both read and compared.
//
// Checks follow Google Search Central (read 2026-12-18) and Lighthouse's SEO audits
// (core/audits/seo, v13). See references/seo.md for the rules behind each item.

import { mkdirSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";
import { createRequire } from "node:module";

const HELP = `Usage:
  node seo.mjs <http://localhost:4321/ | https://site.example/> [out_dir] [--max 20] [--depth 3] [--staging]

Crawls same-origin pages from the URL (at most --max, default 20, at most --depth clicks deep),
then prints a JSON report and writes <out_dir>/seo-report.json (default out_dir: shots).
Blocking: the page cannot be indexed, or the wrong page would be. Warnings: it can be indexed but is
understood or shown worse. Exit 1 when a blocking item is found, 2 when Playwright cannot start.
--staging: a noindex, a Disallow: / or a missing sitemap is expected and only reported as info.
Needs playwright-core (or playwright) resolvable from the current folder, Chrome or Edge, Node 18+.`;

const argv = process.argv.slice(2);
if (argv.includes("--help")) { console.log(HELP); process.exit(0); }
const VALUED = ["--max", "--depth"];
const flag = (n, d) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : d; };
const pos = argv.filter((a, i) => !a.startsWith("--") && !VALUED.includes(argv[i - 1]));
if (!pos[0] || !/^https?:\/\//i.test(pos[0])) { console.log(HELP); process.exit(2); }
const start = new URL(pos[0]);
const out = resolve(pos[1] || "shots");
const MAX = Number(flag("--max", "20")), DEPTH = Number(flag("--depth", "3"));
const staging = argv.includes("--staging");

let chromium;
for (const name of ["playwright-core", "playwright"]) {
  try { ({ chromium } = createRequire(join(process.cwd(), "x.js"))(name)); break; } catch {}
}
if (!chromium) {
  console.error("playwright-core not found from this folder. Ask before installing: npm i -D playwright-core");
  process.exit(2);
}

const blocking = [], warnings = [], info = [];
const add = (list, page, msg) => list.push(page ? `${page}: ${msg}` : msg);
const UA = "Mozilla/5.0 (compatible; netsu-seo-check)";

// Follows redirects by hand so every hop is counted (Google follows up to 10).
async function get(url, method = "GET") {
  const hops = [];
  let u = url;
  for (let i = 0; i < 10; i++) {
    let r;
    try { r = await fetch(u, { method, redirect: "manual", headers: { "user-agent": UA } }); }
    catch (e) { return { url: u, status: 0, hops, error: String(e.cause?.code || e.message) }; }
    if (r.status >= 300 && r.status < 400 && r.headers.get("location")) {
      hops.push(`${r.status} ${u}`);
      u = new URL(r.headers.get("location"), u).href;
      continue;
    }
    const body = method === "GET" ? await r.text() : "";
    return { url: u, status: r.status, hops, headers: r.headers, body };
  }
  return { url: u, status: 0, hops, error: "more than 10 redirects" };
}

// robots.txt: the Googlebot group, else *; longest matching rule wins, Allow on a tie.
function robotsRules(txt) {
  const groups = []; let cur = null, lastWasAgent = false;
  for (const raw of txt.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "").trim(); if (!line.includes(":")) continue;
    const k = line.slice(0, line.indexOf(":")).trim().toLowerCase(), v = line.slice(line.indexOf(":") + 1).trim();
    if (k === "user-agent") { if (!lastWasAgent) groups.push(cur = { agents: [], rules: [] }); cur.agents.push(v.toLowerCase()); lastWasAgent = true; continue; }
    lastWasAgent = false;
    if ((k === "allow" || k === "disallow") && cur) cur.rules.push({ allow: k === "allow", path: v });
  }
  const pick = groups.find((g) => g.agents.some((a) => a === "googlebot")) || groups.find((g) => g.agents.includes("*"));
  const sitemaps = [...txt.matchAll(/^\s*sitemap:\s*(\S+)/gim)].map((m) => m[1]);
  return { rules: pick ? pick.rules : [], sitemaps };
}
function robotsAllows(rules, path) {
  let best = null;
  for (const r of rules) {
    if (!r.path) continue;
    const re = new RegExp("^" + r.path.replace(/[.+?^{}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$|\$$/, "$"));
    if (re.test(path) && (!best || r.path.length > best.path.length || (r.path.length === best.path.length && r.allow))) best = r;
  }
  return !best || best.allow;
}

const LANG = /^([a-z]{2,3})(-[a-z]{4})?(-([a-z]{2}|\d{3}))?$/i;
const VAGUE = /^(click here|here|read more|learn more|more|en savoir plus|cliquez ici|ici|lire la suite|plus)$/i;

const PAGE = () => {
  const q = (s) => [...document.querySelectorAll(s)];
  const metaAll = (n) => q(`meta[name="${n}" i]`).map((m) => m.content || "");
  return {
    titles: q("head title").map((t) => t.textContent.trim()),
    descriptions: metaAll("description"),
    robots: [...metaAll("robots"), ...metaAll("googlebot")].join(",").toLowerCase(),
    canonicals: q('link[rel~="canonical" i]').map((l) => ({ href: l.getAttribute("href"), inHead: !!l.closest("head") })),
    hreflang: q('link[rel~="alternate" i][hreflang]').map((l) => ({ lang: l.getAttribute("hreflang"), href: l.href })),
    lang: document.documentElement.getAttribute("lang") || "",
    viewport: (document.querySelector('meta[name="viewport" i]') || {}).content || "",
    h1: q("h1").map((h) => h.innerText.trim()).filter(Boolean),
    noAlt: q("img:not([alt])").filter((i) => !i.closest('[aria-hidden="true"]')).map((i) => i.currentSrc || i.src).slice(0, 5),
    links: q("a[href]").map((a) => ({ href: a.href, raw: a.getAttribute("href"), text: (a.innerText || a.getAttribute("aria-label") || "").trim() })),
    fakeLinks: q("a:not([href]), a[href=''], a[href^='javascript:' i]").filter((a) => a.innerText.trim()).length,
    jsonld: q('script[type="application/ld+json"]').map((s) => s.textContent),
    og: Object.fromEntries(["og:title", "og:description", "og:image", "og:url"].map((p) => [p, (document.querySelector(`meta[property="${p}"]`) || {}).content || ""])),
    icon: !!document.querySelector('link[rel~="icon" i]'),
    mixed: location.protocol === "https:" ? q("img[src^='http:'], script[src^='http:'], link[href^='http:'][rel~='stylesheet']").length : 0,
    text: document.body ? document.body.innerText.replace(/\s+/g, " ").trim().length : 0,
  };
};

let browser;
try { browser = await chromium.launch({ channel: "chrome" }); }
catch { try { browser = await chromium.launch({ channel: "msedge" }); } catch (e) { console.error("No Chrome or Edge: " + e.message); process.exit(2); } }
const ctx = await browser.newContext({ userAgent: UA, viewport: { width: 1280, height: 900 } });
const tab = await ctx.newPage();

// Site-level: robots.txt, a made-up URL, the sitemap.
const robotsRes = await get(new URL("/robots.txt", start).href);
let rules = [], sitemaps = [];
if (robotsRes.status >= 500 || robotsRes.status === 429) add(blocking, "/robots.txt", `returns ${robotsRes.status}: Google stops crawling the site`);
else if (robotsRes.status === 200 && /html/i.test(robotsRes.headers.get("content-type") || "")) add(warnings, "/robots.txt", "returns an HTML page, not a robots file (a catch-all route?)");
else if (robotsRes.status === 200) ({ rules, sitemaps } = robotsRules(robotsRes.body));
else add(staging ? info : warnings, "/robots.txt", `returns ${robotsRes.status || robotsRes.error}; crawlers allow everything, and no Sitemap line points to the sitemap`);

const fake = await get(new URL(`/netsu-seo-missing-${Date.now()}`, start).href);
if (fake.status === 200) add(blocking, "a made-up URL", "returns 200 instead of 404: every missing page is a soft 404, and broken links look like real pages");

const pages = new Map(); // url -> result
const queue = [{ url: start.href.split("#")[0], depth: 0 }];
const seen = new Set([queue[0].url]);
const linkStatus = new Map();
let notCrawled = 0;

while (queue.length) {
  const { url, depth } = queue.shift();
  if (pages.size >= MAX) { notCrawled++; continue; }
  const raw = await get(url);
  const id = new URL(raw.url).pathname + new URL(raw.url).search;
  const r = { url, final: raw.url, status: raw.status, hops: raw.hops.length };
  pages.set(url, r);
  linkStatus.set(url, raw.status);
  if (raw.status < 200 || raw.status >= 300) { add(blocking, id, `returns ${raw.status || raw.error}`); continue; }
  if (raw.hops.length > 1) add(warnings, id, `${raw.hops.length} redirect hops before the page; link to the final URL`);
  const type = raw.headers.get("content-type") || "";
  if (!type.includes("html")) continue;
  const xrobots = (raw.headers.get("x-robots-tag") || "").toLowerCase();
  if (!robotsAllows(rules, new URL(raw.url).pathname + new URL(raw.url).search)) add(staging ? info : blocking, id, "blocked by robots.txt: never crawled, and a noindex on it is never seen");

  await tab.goto(raw.url, { waitUntil: "load" }).catch(() => {});
  await tab.waitForTimeout(600);
  const p = await tab.evaluate(PAGE);
  const rawTitle = (raw.body.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim() || "";
  const rawCanon = /<link[^>]+rel=["']?canonical/i.test(raw.body);
  const rawText = raw.body.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/gi, " ").replace(/\s+/g, " ").trim().length;
  Object.assign(r, { title: p.titles[0] || "", description: p.descriptions[0] || "", h1: p.h1, canonical: p.canonicals[0]?.href || "", hreflang: p.hreflang });

  if (/noindex|none/.test(p.robots) || /noindex|none/.test(xrobots)) add(staging ? info : blocking, id, `noindex (${/noindex|none/.test(xrobots) ? "X-Robots-Tag header" : "meta robots"})`);
  if (!p.titles.length || !p.titles[0]) add(blocking, id, "no <title>");
  else if (/undefined|null|\[object/i.test(p.titles[0])) add(blocking, id, `title is a template bug: "${p.titles[0]}"`);
  if (p.titles.length > 1) add(warnings, id, `${p.titles.length} <title> elements`);
  if (p.titles[0] && !rawTitle) add(warnings, id, "title exists only after JavaScript; crawlers that do not render see none");
  if (!p.descriptions.length || !p.descriptions[0].trim()) add(warnings, id, "no meta description; the snippet is taken from the page");
  if (p.descriptions.length > 1) add(warnings, id, `${p.descriptions.length} meta descriptions`);
  const canon = [...new Set(p.canonicals.map((c) => c.href))];
  if (canon.length > 1) add(blocking, id, `${canon.length} different canonicals: Google ignores them all`);
  for (const c of p.canonicals) {
    if (!c.inHead) add(blocking, id, "canonical outside <head>: ignored");
    if (!/^https?:\/\//i.test(c.href || "")) add(warnings, id, `canonical is not an absolute URL: "${c.href}"`);
  }
  if (canon.length === 1 && /^https?:\/\//i.test(canon[0])) {
    const target = new URL(canon[0]);
    if (target.href.split("#")[0] !== new URL(raw.url).href.split("#")[0]) {
      const t = await get(target.href);
      if (target.pathname === "/" && new URL(raw.url).pathname !== "/") add(blocking, id, "canonical points to the home page: this page drops out of the index");
      else if (t.status !== 200 || t.hops.length) add(blocking, id, `canonical target ${target.pathname} returns ${t.status}${t.hops.length ? " after a redirect" : ""}`);
      else add(warnings, id, `canonical points elsewhere (${target.pathname}): this page will not be indexed itself`);
    }
    if (!rawCanon) add(warnings, id, "canonical exists only after JavaScript; put it in the server HTML");
  } else if (!canon.length) add(warnings, id, "no canonical; a self-referencing one is recommended");
  if (p.text > 200 && rawText < p.text * 0.3) add(warnings, id, `the server HTML holds ${rawText} characters of text, the rendered page ${p.text}: content depends on JavaScript`);
  if (!p.lang) add(warnings, id, "<html> has no lang");
  if (!/width=device-width/.test(p.viewport)) add(warnings, id, "no viewport meta with width=device-width");
  if (!p.h1.length) add(warnings, id, "no visible <h1> naming the page");
  if (p.noAlt.length) add(warnings, id, `${p.noAlt.length} image(s) without alt, e.g. ${p.noAlt[0]}`);
  if (p.fakeLinks) add(warnings, id, `${p.fakeLinks} link(s) without a real href: crawlers cannot follow them`);
  const vague = p.links.filter((l) => VAGUE.test(l.text)).map((l) => l.text);
  if (vague.length) add(warnings, id, `link text that says nothing: "${vague[0]}"${vague.length > 1 ? ` and ${vague.length - 1} more` : ""}`);
  for (const [i, s] of p.jsonld.entries()) {
    try { const j = JSON.parse(s); const items = [].concat(j["@graph"] || j); if (items.some((x) => !x["@type"])) add(warnings, id, `JSON-LD block ${i + 1} has an item without @type`); if (/FAQPage|HowTo/.test(s)) add(info, id, "FAQPage or HowTo markup: no rich result any more (FAQ retired 2026-05-07)"); }
    catch { add(blocking, id, `JSON-LD block ${i + 1} does not parse: the structured data is lost`); }
  }
  for (const h of p.hreflang) if (h.lang !== "x-default" && !LANG.test(h.lang)) add(warnings, id, `invalid hreflang "${h.lang}"`);
  if (p.hreflang.length && !p.hreflang.some((h) => h.href.split("#")[0] === raw.url.split("#")[0])) add(warnings, id, "hreflang set does not list the page itself");
  if (!p.og["og:title"] || !p.og["og:image"]) add(warnings, id, "no og:title or og:image: shared links show a bare card");
  else if (!/^https?:\/\//.test(p.og["og:image"])) add(warnings, id, "og:image is not an absolute URL");
  if (depth === 0 && !p.icon) add(warnings, id, "no <link rel=icon>: no favicon in search results");
  if (p.mixed) add(warnings, id, `${p.mixed} http resource(s) on an https page`);

  for (const l of p.links) {
    let u; try { u = new URL(l.href); } catch { continue; }
    if (u.origin !== start.origin || !/^https?:$/.test(u.protocol)) continue;
    if (/\.(pdf|zip|png|jpe?g|gif|webp|avif|svg|mp4|webm)$/i.test(u.pathname)) continue;
    const clean = u.href.split("#")[0];
    if (!seen.has(clean)) {
      seen.add(clean);
      if (depth + 1 <= DEPTH) queue.push({ url: clean, depth: depth + 1 });
      else if (!linkStatus.has(clean)) { const s = await get(clean, "HEAD"); linkStatus.set(clean, s.status); if (s.status >= 400) add(blocking, id, `links to ${u.pathname}, which returns ${s.status}`); }
    }
  }
}

// Across pages: duplicates.
const ok = [...pages.values()].filter((p) => p.title !== undefined && p.status === 200);
for (const key of ["title", "description"]) {
  const by = new Map();
  for (const p of ok) if (p[key]) by.set(p[key], [...(by.get(p[key]) || []), new URL(p.final).pathname]);
  for (const [v, list] of by) if (list.length > 1) add(warnings, "", `same ${key} on ${list.length} pages (${list.slice(0, 3).join(", ")}): "${v.slice(0, 60)}"`);
}

// Sitemap: declared in robots.txt, else /sitemap.xml.
const smUrl = sitemaps[0] || new URL("/sitemap.xml", start).href;
const sm = await get(smUrl);
if (sm.status === 200 && /html/i.test(sm.headers.get("content-type") || "")) sm.status = "an HTML page";
const listed = sm.status === 200 ? [...sm.body.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]) : [];
if (sm.status !== 200) add(staging ? info : warnings, "", `no sitemap at ${new URL(smUrl).pathname} (${sm.status || sm.error})${sitemaps.length ? "" : " and no Sitemap: line in robots.txt"}`);
else {
  if (!sitemaps.length && robotsRes.status === 200) add(warnings, "/robots.txt", "no Sitemap: line");
  if (listed.length > 50000) add(blocking, "", `sitemap lists ${listed.length} URLs; the limit is 50 000 per file`);
  const rel = listed.filter((u) => !/^https?:\/\//.test(u));
  if (rel.length) add(warnings, "", `${rel.length} sitemap URL(s) are not absolute`);
  for (const u of listed.slice(0, 15)) {
    if (!/^https?:\/\//.test(u)) continue;
    const s = linkStatus.get(u) ?? (await get(u, "HEAD")).status;
    if (s !== 200) add(warnings, "", `sitemap lists ${new URL(u).pathname}, which returns ${s}: list only final, indexable URLs`);
  }
  const listedSet = new Set(listed.map((u) => u.replace(/\/$/, "")));
  const missing = ok.filter((p) => !listedSet.has(p.final.replace(/\/$/, ""))).map((p) => new URL(p.final).pathname);
  if (missing.length && listed.length) add(warnings, "", `${missing.length} crawled page(s) missing from the sitemap, e.g. ${missing[0]}`);
}

await browser.close();
const report = {
  start: start.href, staging, crawled: pages.size, notCrawled,
  blocking, warnings, info,
  pages: [...pages.values()].map(({ url, status, hops, title, description, h1, canonical }) => ({ url, status, hops, title, description, h1, canonical })),
};
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "seo-report.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify({ ...report, pages: undefined }, null, 2));
process.exit(blocking.length ? 1 : 0);
