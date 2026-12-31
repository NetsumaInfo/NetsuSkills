# Landing build: guards, media hero, effect cost

A resource. `references/new-ui.md` §6 and `references/page-sections.md` §6 load it when the surface
is a marketing page: a page whose job is to win a first-time visitor (a landing page, a hero, a
product, portfolio or studio site). Screens of the product a signed-in user works in never load it.
It holds what breaks such a page in a browser and what each effect costs. The look still comes from
`DESIGN.md`; durations and curves from `references/motion.md`; how many effects and moments a page
carries from the kind in `references/page-sections.md` §6, where "kind", "moment" and "effect" are
defined.

Source: MotionSites web builder, `references/craft.md` and `references/techniques/`
(github.com/Motionsites-AI/claude-skill, MIT for those files, read 2026-12-16). Ideas and values
reworded. Its default look (serif-italic accent, badge above the H1, glass everywhere, floating
pill nav) and its long entrances are left out: they are `ai-look.md` rows or break `motion.md`.

## 1. Guards: what breaks a marketing page

`scripts/shoot.mjs` reports the rows marked **shoot**; the others are checked by reading the CSS
and the script once.

| Failure | Guard | Checked by |
|---|---|---|
| White flash on a dark page | The first CSS rule sets `background` on `html, body`. A hero video shows its `poster` (its first frame) at once and replaces it on `loadeddata`; an image has `width`, `height` and the page colour behind it | shoot (warning, then look at `desktop-early.png`) |
| Horizontal scroll on a phone | `overflow-x: clip` on the root. A word that spans the width is sized by measuring it, never by a guessed `vw`: set 100 px, read its `offsetWidth`, set `100 × available ÷ width` px, again after `document.fonts.ready` and on resize; `white-space: nowrap` (Scrolltide `type.md`, MIT) | shoot |
| Text never appears | Content is in the markup and visible; nothing waits for a script or an observer (`motion.md` §1) | shoot (`--full` for what is below the first screen) |
| Content cut off or lost on a phone | A clipping root hides what spills: each block fits 320 px (`--views desktop,mobile,small`), and content hidden on a phone stays reachable through another control | shoot (warning) |
| A `hidden` element that shows | `[hidden] { display: none !important }` once, or no `display` rule on it | shoot |
| Broken media, console errors, failed requests | Every URL exists in the project or comes from the user; never an invented media URL | shoot |
| A hero cut by the phone's bars | `height: 100vh; height: 100svh;` and `padding-bottom: max(36px, env(safe-area-inset-bottom))` | CSS |
| Layout jump from typed, rotating or counting text | The line has a fixed height; the slot has the width of its longest value | CSS |
| A hover or scrub effect stuck on touch | Off under `(hover: none)`, with a static version that still shows the content | CSS |
| A one-screen hero cropped on a short laptop | Height breakpoints at `max-height: 850px` and `720px` tighten it | CSS, then shoot at 1440×800 |
| Two animations fighting after quick clicks | Cancel the previous `requestAnimationFrame`; a new click starts from the live value (`motion.md` §9) | script |
| A menu that leaves the page scrolling behind | Lock body scroll while open; close on a link, on Escape (focus returns to the toggle), on the backdrop and on resize to desktop; the closed menu is `inert` | script |

## 2. Media hero

Only when the product has footage or photos of its own, or the user supplies them, and a video
ground only where the kind allows an effect (`page-sections.md` §6). No media gives a type-led
page, never an empty image box.

- **The page colour is the media's edge colour**: black footage on a black page, a studio white on
  an off-white page. The edge disappears and nothing flashes.
- **Text sits on the calm part of the media.** Move the media first: `object-position`, or
  oversize it to 110 to 120 % and translate it. Then move the text. Never a scrim, a fade or a wash
  on the photograph (`page-sections.md` §5). A soft shadow on the text alone is the last resort:
  body `0 2px 18px rgba(0,0,0,.42)`, display `0 16px 38px rgba(0,0,0,.32)`. Contrast is measured
  on the brightest frame behind the text (`references/colors.md`).
- **Video**: `autoplay muted loop playsinline`, a `poster`, no transition on the `<video>` element.
  A muted autoplay that cannot start keeps its poster, never a black box.
- **A visible loop seam** (last frame unlike the first): pick loopable footage, or render it in
  advance as a boomerang (forward then backward). Never a runtime fade to black.
- **Phones**: a portrait `object-position`, or the video moves below the copy.
- **Weight**: the hero media is the LCP element, never lazy-loaded, `fetchpriority="high"` on the
  poster or image (`references/performance.md` §7). One video per screen.

## 3. Effect cost

Within the kind's budget, one effect or moment is the **signature**: the single thing the page is
remembered for. The rest stay quiet, and two never compete for the eye in one viewport (spotlight,
magnet, parallax): cut one.

Write the cost next to each in the plan:

| Cost | Means | Allowed |
|---|---|---|
| light | CSS, or a little JS on events, no per-frame work | within the kind's budget |
| medium | per-frame work, filters, a second video | two per page at most |
| heavy | WebGL, a frame cache, several videos, SVG filters on bitmaps | one, only where the kind allows an effect; it is the signature |

The cost is measured with CPU throttling at 4× in the browser's Performance panel, or on a real
phone; without either, write `Not verified` next to it. The signature, when it is an effect, goes
through `references/effects.md` §2.

## 4. Mobile

- Not a stack by default: per section, name what must be seen together at 390 px, then stack, move, crop,
  shorten or replace. Two directions that differ on a desktop differ on a phone too.
- Stat grids 4 → 2×2; hero actions stack, full width, at 560 px or less.
- Display type scales with `clamp()`; the H1 never wraps to one word per line.
- Tap targets 44 px or more; the signature still shows, in its static or touch form.
- A mobile menu opens as a drawer or a sheet with the durations of `motion.md` §2.
