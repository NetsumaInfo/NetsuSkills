# Starters: font pairings and palette shapes to draw directions from

A resource. `references/new-ui.md` §4 loads it when it proposes directions, so that the rows of its
table differ and none is the model's usual pick. Nothing here is chosen by default: a candidate
enters `## Look` only when the user picks its direction, with its "Why" tied to `## Product`.

Source: taste-skill 2.5.1, `library/type.json` (41 pairings) and `library/palettes.json` (about
60 palettes), github.com/Leonxlnx/taste-skill, MIT, read 2026-12-10. Pairings and palettes that
match a row of `references/ai-look.md` (Geist, Instrument Serif, cream with terracotta, near-black
with one vermilion accent) are left out. All faces below are on Google Fonts and Fontsource.

## 1. Strong advice on faces

- One family, or a display face plus a text face. A third family is a finding
  (`references/typography.md` §2); four font files in all is the usual ceiling on a marketing
  page (`references/performance.md` §7).
- taste-skill refuses these as unrecorded defaults: Inter, Roboto, Open Sans, Lato, Montserrat,
  Poppins, Space Grotesk, Plus Jakarta Sans. Here they are allowed with a reason in `## Look`
  (a host app's face, an existing brand), never picked "because it is clean".
- Big headings: regular or medium weight with tight tracking reads designed; bold and big reads
  default. Sizes and tracking: `references/typography.md`.

## 2. Pairings by kind of product

Display / text. "same" means one family for both.

| Kind | Candidates |
|---|---|
| Developer tool, infrastructure, security | IBM Plex Sans + Plex Mono · Chivo + Chivo Mono · SUSE · Host Grotesk |
| Productivity and business software | Hanken Grotesk · Onest · Schibsted Grotesk · Familjen Grotesk · Manrope |
| Consumer app with a bright voice | Funnel Display / Funnel Sans · Outfit · Gabarito / Figtree · Urbanist |
| Hardware, vehicles, equipment | Archivo (wide axis) · Mona Sans (wide axis) · Sora / Figtree |
| Game studio, esports | Anybody (wide) / Onest · Archivo · Epilogue |
| Brand with character, consumer goods | Bricolage Grotesque / Figtree · Fraunces / Figtree |
| Law, finance, health, schools | Source Serif 4 / Libre Franklin · Red Hat Display / Red Hat Text · Newsreader / Hanken Grotesk |
| Bookshop, guesthouse, publication | Newsreader / Hanken Grotesk · Literata / Figtree · EB Garamond / Jost |
| Café, bakery, deli, bar | Lora / Nunito Sans · Besley / Albert Sans · Vollkorn / Work Sans · Nunito |
| Workshop, bike shop, trades | Zilla Slab / Rethink Sans · Work Sans · Albert Sans |

A serif display on a warm off-white page is an `ai-look.md` row: pair the serif with a cool or
plain white ground, or record why the product is read like a publication.

## 3. Palette shapes

Pick rows of different shapes for different directions. Hex values are examples of the shape,
each to be measured with `references/colors.md` before use.

| Shape | What it is | Example (page / surface / ink / muted / accent) |
|---|---|---|
| Light neutral, one accent | White or grey page, near-black ink, one saturated accent on the primary action only | `#FFFFFF` / `#F4F4F4` / `#151515` / `#6B6B6B` / `#1A4BE0` |
| Dark neutral, one accent | Blue- or green-tinted dark, light ink, a cool accent | `#0A0D14` / `#131824` / `#E9EDF3` / `#8891A1` / `#5AB9FC` |
| Two-tone | Ink and accent are the same colour on a tinted page; a warm sand page needs a `## Look` reason (`ai-look.md`, warm cream row) | `#E6DBC7` / `#DDD0B9` / `#062B8A` / `#3A5AA8` / `#062B8A` |
| Single field | One section owns a strong flat colour; the rest stays neutral | Page `#FFFFFF`, field `#1F4FD8` with `#FFFFFF` ink |
| Flat loud | Poster colours in separate sections, never mixed in one; recorded in `## Look` (`references/colors.md` §4, landing page) | Base `#E6E0D2`, fields `#ED4B44`, `#F2C21A`, `#18BC42` |
| Photographic neutral | Grey or tan that steps back so photos carry the colour | `#EDEBE7` / `#E2DFD9` / `#1C1B19` / `#6E6A63` / `#2F5D50` |

- The interface stays mostly neutral: colour comes from photos, the product and real logos.
  Accent use follows `references/colors.md` §4.
- Violet, lavender and indigo stay out unless `## Look` records the reason
  (`references/ai-look.md`, Colour).
