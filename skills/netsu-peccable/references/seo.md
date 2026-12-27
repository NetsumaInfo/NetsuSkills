# SEO: get the right pages indexed and understood

Audit or fix a website so search engines, and the AI answers built on them, can crawl it, index the
right page and show it well. Load this when the user asks about SEO, ranking, indexing, Google
Search Console, titles and descriptions, a sitemap, robots.txt, structured data, sharing cards or
visibility in AI search. A desktop or phone app has no SEO: its store listing is
`references/copy-pages.md`.

## 0. Frame

| | |
|---|---|
| Changes | The page head (title, description, canonical, robots, hreflang, Open Graph), `robots.txt`, the sitemap, JSON-LD, the HTML a crawler receives, links and image `alt`, status codes, redirects |
| Never changes | The page's visible text and claims, beyond the title, description and headings the user approves; no new pages, no keyword stuffing, no content written to rank (§6) |
| Asks first | The production domain; whether the site is meant to be indexed yet (staging); for each page the one search it answers, when the project does not say it |
| Stops when | `scripts/seo.mjs` has no blocking item on the production build, every warning is fixed or accepted by the user, and the report is written |
| Returns | The report of §8 and the script's output before and after |

Sources, read 2026-12-18: Google Search Central (SEO starter guide, title links, snippets,
canonicalization, robots, sitemaps, localized versions, JavaScript SEO, structured data policies
and gallery, images, Core Web Vitals, spam policies, helpful content, AI features, favicon, site
names, the Search Central changelog); web.dev *Web Vitals*; Lighthouse 13 SEO audits
(`core/audits/seo`); IndexNow documentation. Method compared with the skills `claude-seo`
(AgriciDaniel, MIT), `seo-audit` and `ai-seo` (coreyhaines31/marketingskills, MIT) and
`fire-your-seo-agency` (leopard627, MIT). Numbers without a source next to them are house rules.

## 1. Order of work

Fix each layer before the next: a perfect title on a page that cannot be indexed is worth nothing
(the order shared by `claude-seo`, `seo-audit` and Lighthouse's weights).

1. **Indexable**: the page answers 200, is not `noindex`, is not blocked by `robots.txt`, and its
   canonical points to itself or to the page that should rank (§2).
2. **Crawlable**: links are real links, the content is in the HTML the server sends, the sitemap
   lists the pages (§3).
3. **Understood**: title, description, headings, language, structured data, images (§4).
4. **Fast and mobile**: Core Web Vitals and mobile parity (§5).
5. **Worth ranking**: the content itself, against Google's spam policies (§6).
6. **AI search** (§7).

Run `scripts/seo.mjs` first (§9). It reads both the raw HTML and the rendered page, crawls 20
pages 3 clicks deep, and sorts what it finds into blocking and warnings.

## 2. Indexable

- **Status.** A real page answers 200; a missing one answers 404 or 410, never 200 with "not
  found" (a soft 404). A single-page app redirects missing routes to a URL that answers 404, or
  adds `noindex` (Google, *JavaScript SEO basics*).
- **Redirects.** Permanent moves use 301 or 308. One hop: internal links point at the final URL.
- **noindex.** `<meta name="robots" content="noindex">` or an `X-Robots-Tag: noindex` header keeps
  a page out. Never ship `noindex` in the server HTML and expect JavaScript to remove it: Google may
  not render the page (Google, *JavaScript SEO basics*). A staging site keeps `noindex`; the
  production build must not inherit it.
- **robots.txt controls crawling, not indexing.** A blocked URL can still be indexed from links,
  without a description, and a `noindex` on it is never read. To keep a page out, allow crawling
  and use `noindex` (Google, *robots.txt introduction*). A `robots.txt` answering 5xx or 429 stops
  the crawl of the whole site.
- **Canonical.** One `<link rel="canonical">` per page, in `<head>`, with an absolute URL; a
  self-referencing one on every indexable page. Never a canonical from a deep page to the home
  page, never to a URL that redirects, 404s or is `noindex`. One method per page: the tag or the
  HTTP header, not both (Google, *Consolidate duplicate URLs*). Pick one form of every URL
  (https, with or without `www`, trailing slash or not) and redirect the others to it.

## 3. Crawlable

- **Links are `<a href>`.** Google follows only `<a>` elements with an `href`; a `div` with a click
  handler, `href="#"` or `javascript:` is a dead end for it. Routes are real paths, never `#/route`
  (Google, *JavaScript SEO basics*).
- **Content in the server HTML.** Title, description, canonical, robots, JSON-LD, the `<h1>` and
  the main text are in the HTML the server sends (server rendering or pre-rendering). Many AI
  crawlers do not run JavaScript at all (`claude-seo`). `seo.mjs` warns when the server HTML holds
  under 30 % of the rendered text.
- **Primary content loads without interaction.** Google does not click, type or scroll: content
  behind a tab is fine if it is in the HTML; content fetched on click is not indexed (Google,
  *Mobile-first indexing*).
- **Sitemap.** At the root, UTF-8, absolute URLs, only final indexable URLs (200, canonical, not
  `noindex`). At most 50 000 URLs or 50 MB per file; split with a sitemap index. `lastmod` only when
  it is true; `priority` and `changefreq` are ignored (Google, *Build a sitemap*). Declared in
  `robots.txt` with a `Sitemap:` line and submitted in Search Console.
- **Bing and others.** Bing reads the same tags. IndexNow pings Bing, Yandex and others when a URL
  changes; Google does not use it (indexnow.org). Propose it, never add it unasked.

## 4. Understood

- **Title.** Every page has a unique `<title>` that names the page, then the site: « Tarifs —
  Atelier Lumen ». No length limit exists; Google truncates by width and rewrites titles that are
  empty, generic ("Home"), stuffed or boilerplate (Google, *Title links*). Write the important words
  first, and do not chase a character count.
- **Description.** One unique meta description per page, a summary with concrete facts. Google may
  show page text instead; there is no length limit (Google, *Snippets*). Same facts as the title
  and the Open Graph text (`references/copy-pages.md` §2).
- **Headings.** A visible `<h1>` naming the page, then sections in order. The number of headings is
  not a ranking factor (Google, *SEO starter guide*); the rule is for readers and screen readers
  (`references/accessibility.md`).
- **Language.** `<html lang>` on every page. Translated pages: `hreflang` links, each version
  listing itself and every other one, reciprocal, ISO 639-1 codes with an optional region, plus
  `x-default` (Google, *Localized versions*).
- **Images.** Content images are `<img>` with `alt` describing them in context, a descriptive file
  name and `width`/`height`; CSS backgrounds are not indexed (Google, *Images*). Decorative images
  get `alt=""`.
- **Structured data.** JSON-LD, describing only what the page visibly shows. On the home page,
  `WebSite` (`name`, `url`, which feeds the site name in results) and `Organization`. Then only types
  from Google's gallery that match the page: `Product`, `Article`, `BreadcrumbList`, `Event`,
  `SoftwareApplication`, `LocalBusiness`, `VideoObject`… FAQ rich results ended on 2026-05-07 and
  HowTo in 2023: do not add them for search (Google changelog). Valid markup does not guarantee a
  rich result. Check it with the Rich Results Test.
- **Sharing cards.** `og:title`, `og:description`, `og:image` (absolute URL, 1200 × 630),
  `og:url` equal to the canonical, `twitter:card`. Not a ranking signal; it decides how a shared
  link looks.
- **Favicon.** `<link rel="icon">` on the home page, square, larger than 48 × 48 px, at a stable
  crawlable URL (Google, *Favicon*).

## 5. Fast and mobile

- Core Web Vitals at the 75th percentile of real visits: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1
  (web.dev). Lab numbers from Lighthouse are a hint, labelled as lab data; field data comes from
  Search Console or CrUX. Fixing them is `references/performance.md` and
  `references/layout-shift.md`.
- Mobile shows the same content, titles, structured data and robots rules as desktop: Google
  indexes the mobile version (Google, *Mobile-first indexing*). A responsive page does this by
  construction.
- No interstitial that covers the content on arrival (Google, *SEO starter guide*).

## 6. Worth ranking

- **One page, one search.** Each indexable page answers one thing a person types; its title, `h1`
  and first paragraph say it in the user's words (`references/copy-pages.md`).
- **Never write to rank.** No keyword lists, no text stuffed with a phrase, no pages generated in
  bulk to catch searches (scaled content abuse), no near-identical city or product pages (doorway
  pages), no fake dates (Google, *Spam policies*, *Creating helpful content*). AI-written text is
  allowed; mass-produced low-value text is spam whatever writes it.
- **Back button.** Never push fake history entries that trap the user (Google spam policy on back
  button hijacking, 2026-04-13).
- **No invented proof**: reviews, ratings or `AggregateRating` markup only from real ones
  (`SKILL.md`, Never invent).

## 7. AI search

- Google's AI features use the normal index: a page appears there only if it is indexed and
  allowed a snippet. No special markup, `llms.txt` or "AI rewriting" is needed (Google, *AI features
  and your website*; changelog 2026-06-15: Search does not use `llms.txt`).
- Crawlers differ by purpose: search bots (`OAI-SearchBot`, `PerplexityBot`, `Bingbot`) bring
  visitors; training bots (`GPTBot`, `ClaudeBot`, `CCBot`, `Google-Extended` as a token) do not.
  Blocking a training bot does not remove the site from that company's search. Which ones to allow
  is the user's choice; ask, then write it in `robots.txt`.
- `llms.txt` is optional and read by almost no crawler (`claude-seo`, citing Google and log
  studies). Add it only when the user asks, for a documentation site.
- Clear facts in the server HTML help every reader, human or machine: a direct first sentence, real
  tables, named sources.

## 8. Report

```markdown
## SEO: <site>

Script: seo.mjs, 18 pages crawled · before: 4 blocking, 11 warnings · after: 0 blocking, 2 accepted

| Severity | Where | What | Fix |
|---|---|---|---|
| P0 | `app/layout.tsx:12` | `noindex` from the staging config ships to production | Read it from the environment |
| P1 | `app/pricing/page.tsx:8` | Canonical points to `/` | Self-referencing canonical |
```

Severity: a page that should be indexed and cannot be (status, `noindex`, `robots.txt`, canonical
to another page, soft 404) is `P0`; content only after JavaScript, a missing title, broken
internal links, JSON-LD that does not parse, a missing sitemap on production are `P1`; duplicate
titles or descriptions, missing `alt`, vague link text, no sharing card are `P2`; the rest `P3`.

Proof: the script's output before and after on the production build or a production-like
preview, `--staging` only for a site not yet meant to be indexed. What needs Search Console
(coverage, field Core Web Vitals, manual actions) is `Not verified` unless the user shares it.

## 9. The script

```sh
node scripts/seo.mjs http://localhost:4321/ shots            # production build served locally
node scripts/seo.mjs https://preview.example/ shots --staging # noindex expected
```

- Blocking (exit 1): non-200 pages, a soft 404 on a made-up URL, `noindex`, `robots.txt` blocking a
  crawled page or answering 5xx, no title or a template-bug title, several or misplaced canonicals,
  a canonical to the home page or to a dead URL, JSON-LD that does not parse, internal links to
  4xx pages, a sitemap over 50 000 URLs.
- Warnings: content or tags only after JavaScript, several redirect hops, no description, no
  canonical, no `lang`, no viewport, no `h1`, images without `alt`, links without `href`, vague link
  text, invalid `hreflang`, no sharing card, no favicon, mixed content, duplicate titles or
  descriptions, sitemap problems.
- `--max` (20 pages) and `--depth` (3 clicks) bound the crawl; `notCrawled` says what was left.

Framework defaults: Next.js emits a canonical, `robots.txt` and a sitemap only from
`metadata.alternates`, `app/robots.ts` and `app/sitemap.ts`, and needs `metadataBase` for absolute
URLs; Astro's `@astrojs/sitemap` needs `site` and makes no `robots.txt` or canonical. A fresh site
on either usually has neither.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| Titles cut to 60 characters, descriptions to 155 | Unique, accurate, important words first |
| `<meta name="keywords">` | Nothing: Google ignores it |
| `Disallow:` in robots.txt to remove a page | `noindex` on a crawlable page |
| A canonical on every page pointing to `/` | A self-referencing canonical |
| FAQPage markup for rich results | Only gallery types matching visible content |
| A page per city with the same text | One useful page, or real local pages |
| `llms.txt` promised as AI visibility | Indexable, server-rendered facts |
| An `<h1>` count rule | A visible `h1` naming the page, for readers |
| "SEO done" from reading the code | `seo.mjs` before and after, on the built site |
