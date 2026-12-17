# MotionSites web builder and a web research pass — 2026-12-16

Status 2026-12-16: proposals 1-5 and 7-11 merged into `netsu-peccable` (see `JOURNAL.md`); 6, 12, 13 and 14 still open. Each proposal names the file it would change
and how long it would take to write.

## Source 1: Motionsites-AI/claude-skill

Read 2026-12-16 from https://github.com/Motionsites-AI/claude-skill (`motionsites-web-builder`).

**Licence.** Split. The skill's instructions, references and scripts are MIT. The `examples/`
folder (16 design prompts) and `media/` (76 videos, contact sheets) are © MotionSites: they may be
used to build sites, but **not redistributed**. So nothing from `examples/` or `media/` enters this
repo.

**What it is.** A landing-page builder: pick one finished design from their library, swap in the
brand's copy, colours and media, build it, screenshot it and fix it. It also works as a funnel. It
pushes an MCP and a paid library, and asks for a credit line in the first reply.

**Where it conflicts with us.** Its default taste is what `netsu-peccable/references/ai-look.md`
lists as the generic AI look:

- Instrument Serif or Geist as the pairing (row 70).
- One italic serif word in a sans headline (row 71).
- A badge or pill above the H1 (row 94).
- Glass on every surface (row 110).
- A floating pill nav (row 115).

Its brief step says "decide, don't interrogate", while our parent asks every question at the start.
Taking its taste would break rule 17, so none of it comes in as a default.

**Worth taking, all from the MIT part:**

| # | What | From | Into | Time |
|---|---|---|---|---|
| 1 | A render-QA script. It shoots desktop 1440×900, mobile 390×844 and an early frame at 0.35 s, then reports console errors, failed requests (HTTP ≥ 400), horizontal overflow and the elements that cause it, fonts actually loaded, broken images, videos that did not play, and the H1's computed font | `scripts/shoot.py` | `netsu-peccable/scripts/shoot.mjs` (Node + Playwright, like `scan.mjs`). The parent's "Show it, once" rule then has a tool | 2 h |
| 2 | Landing-page failure guards. The page background is the first CSS rule on `html, body` (no white flash). Use `overflow-x: clip` on the root. Use `100dvh` with safe-area insets. The rest state stays visible if JS fails. Typed or rotating text gets a fixed-height line. Hover and scrub effects are off under `(hover: none)`. Add height breakpoints at 850 and 720 px for short laptops. Lock competing animations for 650-1000 ms | `references/craft.md`, failure table | `page-sections.md` or a new resource `landing-guards.md` | 1 h |
| 3 | A media hero: background video, loop seam, text over footage. Use text-shadow values rather than a 50 % black wash, a page colour that matches the media's edge colour, and `object-position` reframing on phones. Fade in on `loadeddata` and keep a poster | `references/techniques/video-and-media.md` | new resource `media-hero.md`, loaded by `new-ui.md` and `page-sections.md` | 2 h |
| 4 | A signature budget. Each page gets one signature technique, 2-4 quiet supporting ones and at most one heavy. Cost is measured on a mid-range phone: light means CSS, medium means per-frame work, heavy means WebGL or several videos | `references/techniques/INDEX.md` | `effects.md` §1 and `premium.md` | 30 min |
| 5 | A fix loop after the first render. Fix every blocking item. Then fix the two weakest, written as values, never adjectives ("H1 from 64 px to `clamp(56px, 8vw, 128px)`"). Shoot again, two rounds at most | `references/review.md` | `new-ui.md` §7 | 30 min |
| 6 | A case for a prompt meant for another builder (Lovable, Bolt, v0, Cursor) | `references/builders.md`, `spec-template.md` | new case `builder-prompt.md`; needs its own routing test | 1 h |

**Not taken:**

- Its pairings and palettes (they conflict with `ai-look.md`).
- The examples and media (licence).
- The MCP and the credit line.
- "Decide, don't interrogate" (our parent's question rule wins).
- The 58 recipes as a block, about 250 KB: far past rule 2's 300 lines. Individual recipes can be
  pulled in when a case needs them.

## Source 2: web research (one Haiku agent, primary sources, 2026-12-16)

Already covered in `netsu-peccable`: `@starting-style`, view transitions and scroll-driven
animation (`effects.md`, `motion.md`, `motion-recipes.md`), `text-wrap` (`typography.md`), LCP
2.5 s and INP 200 ms (`performance.md`), WCAG 2.2, and APCA as non-normative (`colors.md`).

Gaps:

| # | Finding | Source, date | Into | Time |
|---|---|---|---|---|
| 7 | `field-sizing: content` is Baseline Newly available (June 2026 digest): use it for auto-growing textareas, with no JS | web.dev, 2026-07-17 | `components.md` | 15 min |
| 8 | `animation-timeline` is Baseline 2026, since October 2026. The `@supports` gate in `effects.md` becomes a fallback for older browsers, not the main path | MDN, modified 2026-09-16 | `effects.md`, `motion-recipes.md` | 30 min |
| 9 | `interpolate-size` and `appearance: base-select` are still Limited availability: progressive enhancement only, never the only path | MDN, 2026-07-26 and 2026-08-13 | `motion-recipes.md`, `components.md` | 15 min |
| 10 | Speculation rules: `moderate` allows 2 prerenders on mobile, `immediate` allows 10; prerender only the primary next page | Chrome docs, 2026-11-13 | `performance.md` | 30 min |
| 11 | WCAG 2.2 is ISO/IEC 40500:2025. The WCAG 3 draft of 2026-09-10 still leaves contrast "to be determined" | W3C, 2025-10-21 and 2026-09-10 | `accessibility.md`, one dated line | 15 min |
| 12 | European Accessibility Act, in force since 2025-06-28: web apps and e-commerce sold in the EU need an accessibility statement. **Secondary source**: check it on EUR-Lex before writing | Freshfields | `accessibility.md` | 30 min, after the check |
| 13 | Vercel Web Interface Guidelines are available as an agent command (2026-01-12). Do a coverage audit against `review-ui.md` and `details.md`, as done for impeccable; never a dependency | vercel.com/changelog, 2026-01-12 | audit only | 1 h |
| 14 | Anthropic's frontend-design article (2025-11-12) asks for size jumps of 3× and weight contrasts like 200 against 800. MotionSites asks for an H1 at 5-6× body. Compare both against `typography.md` before taking either | claude.com, 2025-11-12 | `typography.md` | 30 min |

Not confirmed, so not used: the Baseline status of anchor positioning, the Anthropic
skill-authoring best-practices page and the Codex skills page (neither is dated).

## Order

Proposals 1, 2 and 5 first. Together they turn "show a capture" into a script plus a loop, and they
are the gaps that cost a render on every page built. Total about 3 h 30. Then 3 and 4, about 2 h 30.
Proposals 7 to 12 are small dated additions, about 2 h together. Proposals 6, 13 and 14 each need a
decision before writing.
