# Page sections: a site or landing page, by kind of business

A resource. `references/copy-pages.md` §3, `references/new-ui.md` §3 and `references/review-ui.md` load it when the surface is a
whole page that presents a business or a product. It holds strong advice, not bans: a choice
against a line here is fine when `## Look` or the fact sheet gives the reason.

Source: taste-skill 2.5.1, `references/sections.md`, `sections-library.md`, `layout-v4.md`,
`photos.md`, `effects-usage.md` (github.com/Leonxlnx/taste-skill, MIT, read 2026-12-10). Ideas
reworded; its exact pixel grid is left out, `DESIGN.md` owns spacing. The Event, Portfolio,
Publication and Club rows are from Hallmark (github.com/Nutlope/hallmark, MIT, 2026-11-11), `references/anatomy.md`.

## 1. Name the kind first

The kind decides what a visitor asks, which pictures exist and how much motion the page may
carry. Write it on the first line of the plan.

| Kind | Examples | What carries the page |
|---|---|---|
| Software | App, SaaS, AI, developer tool, fintech | The product's real screens, as live HTML or captures |
| Game | A game, a studio's title | Key art, in-engine shots, the world |
| Physical product | Furniture, bike, hardware, food sold online | Photos of the product whole, in use, in detail |
| Service | Clinic, law firm, agency, trade | Photos of the work, the people, the rooms |
| Place | Café, bakery, restaurant, guesthouse, shop, gym — anything with a door to walk through | Photos of the place and what it sells; hours and address |
| Event | Conference, festival, show | Date, place and tickets |
| Portfolio | A person's or a studio's work | The work itself and a plain contact |
| Publication | Newsletter, magazine, podcast, release | The latest issue and the archive |
| Club | Association, class, team, community | A real session: when, where, the first visit |

A maker who opens a shop door is a place. An agency stays a service.

## 2. The visitor's questions, in order

Every page answers: what is it, is it for me, why believe it, how does it work, what does it
cost, what if it goes wrong, what now. A section exists only to answer one of them with facts the
fact sheet holds; no fact, no section (`references/copy-pages.md` §1). Typical order per kind —
a checklist of questions, not a template to fill:

| Kind | Usual sections after the hero |
|---|---|
| Software | One real app window early (list beside the open item); 2–3 features, each in a different layout; integrations if real; proof if real; pricing; FAQ; close |
| Game | Trailer or key art; the world; what you do (3–5 shots, one verb each); platforms and editions with real store marks; close (wishlist, pre-order) |
| Physical product | The range within the first three sections; 2–3 benefits, each shown in a photo; specs; proof; FAQ (5 questions at most); close |
| Service | What you do, with prices "from" when stated; the work (3–6 photos); how it goes; the people; booking with the address |
| Place | Visit (address, hours, directions) as the second screen, never only in the footer; the offer (menu, prices, rooms); the place; orders or booking; footer with address and hours |
| Event | Programme with times; speakers or line-up; getting there; tickets and prices; FAQ |
| Portfolio | 3–6 pieces, each with its context and result; who; contact |
| Publication | Latest issue; what it covers and how often; archive; subscribe |
| Club | A session, when and where; the first visit; levels and prices; join |

## 3. Composition: strong advice

- **Each section shows a real thing**: a photo, the product's UI, a real logo, a still diagram.
  Two text-only sections side by side read as a document, not a page. A price list, an FAQ, a
  spec table or a form may stand without a picture, once each.
- **One object never carries the page.** The product shown whole leads the hero and at most two
  more sections, each a different view; a recolour or crop is the same view. Other sections use
  use-scenes, close-ups, people, a diagram.
- **Every promise in a heading has its picture.** "Holds four crates" needs the photo of four
  crates; otherwise cut the promise.
- **Merge short blocks.** A quote, a logo row, a stat line or a short FAQ shorter than about half
  a screen joins the section above as its last element, without its own heading or background.
- **Vary the layout.** One card layout (2×2, bento, three cards) at most twice per page;
  neighbouring sections never share a layout. After two visual sections, one calm one (quote,
  prices, FAQ); the last third before the close stays calm.
- **Two boxes deep at most.** A card holding a UI panel drops its own frame, or the panel runs
  flush.
- **Split sections**: text on one side, picture on the other, tops aligned; keep the same side
  through the page, and put a calm section between two splits so neighbours still differ (`references/ai-look.md`, side-swapping row). On a phone, text first.
- **The main action reads the same** in the nav, the hero, the close and the phone's bottom bar,
  and it is the only filled button in each view.
- **Proof is small and exact**: a named quote with a face, a figure with its source, real
  customer logos with permission. No proof, no proof section (`references/copy-pages.md` §6, invented proof).

## 4. Hero

- The main heading names the category and the buyer or the place in 2–8 words: "Payroll app for
  restaurant teams", "Bakery on Mill Street". A game: its name and genre.
- The line under it says how it works or the main benefit with one checkable fact; a place puts
  today's hours there.
- Two actions at most (one on a place). The picture is the work itself: the app window, the
  product, the room.
- An app shown in a device frame, or a web app in one window, never tilted, never the kit's
  sample text.

## 5. Photos

- One ratio per row (4:5, 4:3, 3:2 or 1:1), equal sizes in a row; one light and one colour grade
  across the set.
- No caption under a photo; licence credits go in one footer line, never one link per photo.
- No filter, grain, duotone, blend or gradient on a photograph. Text on a photo only in the hero
  and one band per page, on a calm area, measured (`references/colors.md`); never on a place.
- Never the same photo twice, including a crop or a mirror. Never a stock face presented as staff
  or a customer, never another business's room or product shown as the client's.
- A product with no photos: real stand-in photos of the same kind of thing, listed in the report
  for the client to replace. A drawn box or a mood picture (sky, fog, forest) is not a stand-in.
- Before a capture of a real product is published: no real name, email, token, file path or debug
  overlay in it.
- A stand-in photo comes from a source whose licence was read, with its credit kept.
- Weight and loading: `references/performance.md` §7.

## 6. Motion and effects by kind

Motion follows `references/motion.md`; the guards, the media hero and each effect's cost class are
in `references/landing-build.md`. On a whole page its budget depends on the kind:

| Kind | Effects (shader, WebGL, video ground) | Moments per page | Timed loops |
|---|---|---|---|
| Software, game, technical hardware | One, in the hero or its own section | 1, or 2 on a page of 8+ sections | None by default; one, with a pause control, only when the user asks for it (`references/motion.md` §8) |
| Physical product, service | None | 1–2, photo- or type-led | None |
| Place | None; flat colours, no glass, no gradient | 1–2, photo- or type-led | None |
| Event, portfolio, publication, club | None | 1–2, photo- or type-led | None |

On a whole page, a **moment** is one purposeful motion a section is built around, in its own section, never inside
a card. Examples that suit every kind: a photo that fades in once (about
1 s); words of one statement lighting up as it scrolls; 3–5 full-width photo chapters
uncovering each other. Tech pages may add: figures that count up once; giant type with a photo
inside; a pointer spotlight on the hero frame. Never two moments in one section or in
neighbouring sections.

Every moment and effect has its **still**: the finished state on a phone, under reduced motion,
without script and when the module fails. Words are in the HTML in their final place and are
never hidden on load. An effect the user asks for by name overrides this table, and
`references/effects.md` then applies.

## 7. Before handing over

- [ ] The kind is written on the plan's first line, and each section names the question it answers
- [ ] No section without a fact from the fact sheet; every heading promise has its picture
- [ ] The product shown whole three times at most; no layout used more than twice; neighbours differ
- [ ] One ratio per row, no captions, no filtered photo, credits in one footer line
- [ ] Main action worded the same in nav, hero, close and phone bar
- [ ] Effects and moments within the kind's row of §6
