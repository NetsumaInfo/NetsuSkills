# UI film: illustrated scenes

Sub-child of `references/ui-film.md`, read at its §1 when a film opens on a world instead of a
window: a generated still (a *plate*) the camera moves over, with light and lines drawn on it and
type set in a space left for it. Done well it reads as a designer's shot; done by default it reads
as the same neon city every AI film shows. Ideas from @norwell_tw's ui-motion skill (MIT since 3.0.0,
read 2026-12-29), reworded; its plate script is not shipped.

## 1. The look comes from the account

The plate's style follows `DESIGN.md` and the account's recent posts, never a default:

| The account reads as | Plate family to try first |
|---|---|
| printed, editorial, paper | two-ink risograph, linocut, gouache, halftone illustration |
| playful, rounded, pastel | soft clay 3D, toy-like isometric, flat vector with grain |
| technical, developer | blueprint line drawing, exploded isometric, wireframe with one lit part |
| premium, dark, product-led | macro product photograph, studio light on dark, aerial night photograph |
| warm, human, local | painted scene, film photograph with grain, ink with one colour |

A blueprint drawn in SVG, at 1:1 (enesozturk/dimensional-drawing, MIT, 5c45743, read 2026-12-31): outline
1.6 px, dimension line 0.7, extension line 0.55 starting 3 px off the part and passing 5 px beyond; filled 7 px
arrows, outside when the span is under 28 px; 11 px text with a 4 px stroke in the ground colour; dashes `4 3`
for a slot, `16 3 2 3` for an axis; hatching at 45° every 5 px. Every figure on it is measured (`explain-ui.md` §2).

Write one **plate recipe** at the top of `SHOTS.md` and keep it for the whole film: family, camera
(top-down, isometric three-quarter, macro, aerial), palette as hex from `DESIGN.md` (ground, one
accent), light (time of day, key and rim), texture. Plates that change family by accident read as a
stock montage. Two films for two accounts do not share a family by habit: check the previous films'
`SHOTS.md` first.

## 2. Writing and checking a plate

Generate with whatever image model the user has; upscale to about 2560 px wide and keep the raw
file. A source under 1280 px softens under a push: push at most ×1.35 over a plate.

A prompt names, in this order: **subject and metaphor** from the product's domain (routes for
logistics, rooftops of screens for a dashboard), **camera**, **the empty zone kept for type**
("large empty dark area lower right"), **light**, **palette in hex**, **texture**, the ratio, then
"no readable text, no logos". One subject, one focal point.

Look at every plate before using it, as one 2×2 grid at 960 px: reject fake lettering, warped
interface glyphs, a focal point cut by the frame, an empty zone that is not empty, anything that
imitates a real brand. Regenerate rather than hide a defect under an overlay. A real person, place,
brand or product is never generated as if it were a photograph of it.

## 3. Animating a plate

A plate is never still. Overlays that belong to the place (routes, rings, pinned labels) sit inside
the camera wrapper; titles sit outside it so they do not zoom. Draw overlays in the plate's own
coordinates (an SVG `viewBox` equal to the frame).

| Layer | Values |
|---|---|
| Camera | open from ×1.3 and −2° to ×1.0 in about 6 s `power3.out`; holds drift ×1.0 → 1.06 linear; whip exit `x −260`, blur 14 px, 0.3 s `power3.in` |
| Light up | `brightness(0 → 1)` on the plate, 1.6 s `power2.out`, on the first music hit |
| Route | SVG path drawn with `stroke-dashoffset` to 0, 2.6 s `power2.inOut`; 3 px white core over a 9 px accent stroke; a head dot follows the path in the same tween |
| Glow | blur merged under the source, on strokes and dots only, never on type |
| Pulse, ring | scale 0.5 → 3, opacity 1 → 0, 1.1 s; set the origin in SVG space (GSAP `svgOrigin`), never in px |
| Flare | a 6 px rect at the light, `scaleX 0.05 → 1`, opacity 0.9 → 0, 0.9 s `expo.out`; once per film |
| Vignette | radial gradient to black at 75 %, on every plate |
| Grain | three noise frames swapped every 2 frames, `overlay` at 0.16, above everything |
| Hit flash | white `screen` layer, 0.35 → 0 in 0.35 s, on the music's strongest hits only |

Interface over a plate (a card on a desk, a phone over a street): the UI keeps every rule of
`ui-film.md`; the plate is its ground, dimmed to `brightness(.85-.9)`. Keep large blurs on
full-frame layers for moves under 0.6 s: they slow the render.

## 4. Shots that work

- **One world, several looks**: the same composition restyled (printed, clay, blueprint, the
  brand's own), hard cuts on consecutive music hits, one word per look in a solid chip.
- **Route to the payoff**: a line draws through the world to the element that matters and lights
  it (flare, ring).
- **Race or comparison**: two lanes, each moving at its real measured rate; the winner's number
  lands when it arrives. Numbers come from a measurement, never invented.
- **Anatomy**, for a technical product: the real component close up (×4.4, 2 s), back to ×1.7, its layers
  lift apart, then the dimensioned drawing settles (about 9 s, then a slow push). Strokes draw first,
  fills come 0.5 to 1.2 s later. Between far scales, interpolate the logarithm of the scale, or the
  middle rushes.
- **Dive through a light**: scale ×3.2 into a bright point with blur, an accent flash covers the
  cut, the next scene starts already moving.
- **Pull back to the end card**: the brand's plate from ×1.9 to ×1.0 `expo.out`, a shade on the
  lockup's side.

## 5. Type over a plate

Readable only on a zone planned for it. In order: the empty zone asked in the prompt; a shade
gradient under the type (to 0.85-0.92 black on that side); a solid accent chip. Never across a
route, a glow or a busy cluster; an overlay may cross a title under 0.3 s while moving. Contrast as
in `ui-film.md` §1b rule 11. Type style comes from `DESIGN.md`: a condensed all-caps title is one
choice among many, not the default.

## 6. Music and cuts

With a music bed, measure it before the shot list: beats and energy per 0.5 s (quiet intro, hits,
drop, fade). One scene per musical phrase, cuts on the strongest hits, the end card where the
energy falls.
