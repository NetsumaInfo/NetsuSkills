# UI film: directing a film over 6 s

Resource for `references/ui-film.md`, loaded at its §2 when the film runs over 6 s or has several
scenes. Detail only; the procedure, the checks and the report stay in `ui-film.md`.

A film at one scale reads as a screen recording with eases. Direction means the camera picks one
thing per beat and changes size and place between beats, so the viewer never sees the same frame
twice. Values from @norwell_tw's ui-motion skill (3.0.0, MIT, read 2026-12-29), measured frame by frame on
a 106 s SaaS launch film at 60 fps (43 shots, 17 hard cuts, 6.4 % still frames) and on a 10.8 s
1080×1080 social film; reworded.

## The five beats

Shares of the length (10 s film → seconds). A longer film stretches the middle, not the ends.

| Beat | Share | The viewer gets | Framing |
|---|---|---|---|
| Hook | 15-20 % (0-1.8) | a small story (before, cause, after); the promise in 6 words or fewer lands with the result | tight on the object acted on; the line 100-120 px at 1080 |
| Product, close | 15 % (2.0-3.5) | one detail doing something | ×2-2.5 on the detail |
| Reveal | 5-10 % (3.5-4.2) | where that detail lives | zoom out to ×1.0-1.12 |
| Action → payoff | 20-30 % (4.2-7.7) | one click and what it changed | engaged zoom, crash zoom, payoff at centre stage |
| End card | 20-25 % (7.7-10) | the name and where to go | the last picture of the film: one thing 60-90 % of the width, one short line (`ui-film-story.md`) |

The shot list holds:

- **Hero text at least every 2.5 s**: some word at 6 % of the frame's short side or more (65 px
  at 1080).
- **×2 or more** between the median text size of the widest and of the tightest frame.
- **At least 4 framings** (close detail, wide, engaged on the action, payoff) and **3 kinds of
  seam**, never the same seam twice in a row, at most one show-off seam (zoom-through, box
  stretch, strobe) in any 3 s.
- **Every hold moves to its last frame**: a linear drift, a breath (+3-5 % scale over the hold),
  or the element itself.
- On a 1080 square the wide shot lands at ×1.1-1.12, not ×1.0: at ×1.0 labels drop under the
  phone floor.

## The techniques

**Hook with a lead word.** One word alone at ×1.9 in the centre, drifting to ×2.0 over 0.5 s; it
then travels to its place in the line (0.5 s) while the other words enter around it, 4 frames
apart: `opacity 0 → 1`, `x 56 → 0`, `blur(6px) → 0`, 0.35 s `expo.out`. One word in the accent
carries the promise.

**Zoom through the title into the product.** Last 0.2 s of the title: `scale → 1.35`,
`blur(14px)`, `power3.in`. Swap on the fastest frame; the product lands from 12 % bigger and
`blur(10px)` to its frame in 0.4 s `expo.out`. What the close-up shows is already there on the
swap frame.

**Close detail with its own motion.** Within 0.1 s of landing at ×2.3, the detail does something:
a field typing, a number rolling from a wrong value to the right one in 0.6 s, a scan line, a chip
popping. A pan between two details keeps the scale (0.5 s `power2.inOut`).

**Reveal by zooming out.** Detail to the wide frame in 0.7 s `expo.out`, `blur(6px) → 0` on the
camera over the first 0.35 s; the screen finishes building during the move.

**Engaged zoom.** Before the click: camera to ×1.5-1.6 on the button in 0.65 s `expo.out`, and
everything else dimmed to 0.12 over 0.25 s. Dimmed words may be cut by the frame edge.

**Crash zoom to the consequence.** The button presses and changes state on the click (§4 of
`ui-film.md`); 0.17 s after the click: §3's crash zoom of `ui-film.md`. On
its fastest frame swap the dimming: the other rows to 0.35, the changed one to 1, the clicked
button with the others. The change itself plays at normal speed after the settle.

**Payoff at centre stage.** The notification lands where the screen has room, then lifts to the
centre and grows to ×1.25 in 0.7 s `expo.out` while the app falls back to ×0.8 and dims to 0.22.
On-screen width = width × scale ≤ frame width − 2 × the 4 % margin. It holds 0.9-1.2 s,
breathing.

**End card by stripping layers.** Every layer leaves 3 frames apart (`y 24`, `scale .92`,
`opacity 0`, 0.22 s `power3.in`) except one element in the brand colour. The survivor **becomes**
the mark: a button folds into a square tile, presses once, and on one frame is swapped for the
logo at the same size and place, while the ground changes by a hard cut or by the box stretch below.
Never a logo fading in on a flat ground.

## Seams

A seam reads as one movement when **at least two** of these carry across the cut. The shot list
names them per seam.

| Carrier | Stays the same across the cut |
|---|---|
| Shape | an element with the same silhouette, place and size on A's last frame and B's first |
| Colour | the area the eye is on keeps its colour; a light/dark flip hides behind it |
| Motion | direction and speed continue (A leaves up-left at 40 px a frame, B starts the same) |
| Content | the same words keep typing, the same number keeps counting |

Cut on the brightest, fastest thing, at its peak speed: the 2-6 frames before a hard cut
accelerate and blur.

| Seam | Values |
|---|---|
| Match cut on an anchor | the anchor's box written once and shared by both layers; 3-6 frames before, A's anchor scales 1.05-1.2 and blurs to 6-12 px; B opens at that size and settles in 0.2-0.4 s `expo.out` |
| Box stretch | the element becomes the ground **in its own shape**: a layer of its colour with `clip-path: inset(t r b l round R)` on its box, to `inset(0 round 0)`; one axis first (0.15 s `power3.in`), then the other (0.2 s `expo.out`); B's ground is that colour on its first frame, and B's content is already on it before the box is full: an empty slab reads as a crash. Once per film |
| Ground cut | a hard cut on the beat: one element keeps its place and size, only the ground and the ink change. The safest |
| Layer pulled away | the front layer slides, folds or tears off; the next scene was already under it |
| Colour in a box | the accent element fills its box with flat colour in 1 frame, then fades to pale in 0.05-0.1 s while B builds inside the box |
| Zoom-through | push into a glyph, dot or button, `scale 1 → 10-15`, 0.35-0.5 s `power3.in`; B starts on the same fill colour |
| Text across the cut | A types "Step 1: You sp", B opens with the same characters already written, at another size and stage, and continues |
| Snap-zoom | A's last 2-6 frames: `scale 1 → 1.2-1.6`, `blur 10-25px`, `power2.in`; B opens at ×1.2 decaying to ×1 |
| Morph | one box becomes the next (toast → card, chip → button): animate the box's scale or clip and radius in 0.25-0.35 s `power3.inOut`; only the content inside cross-fades, in 0.1 s |
| Light/dark rhythm | dark stage for a statement, light stage for the product; each flip is a hard cut carried by a match cut or by text |
| Invert strobe | `filter: invert(1)` for 2 frames, normal 1, inverted 1, normal; once per film |

**Never a circle that grows from a click to fill the frame**: it is the default seam of
generated films. **Text first**: every line leaves 0.1-0.2 s before a box stretch or a zoom reaches it, or travels whole with the object that carries the change.

A seam meant as continuous must not show up in the hard-cut list of `ui-film.md` §9 with nothing
carrying across it.

## Cursor in a fast film

In a film over 6 s these values replace the cursor values of `ui-film.md` §4; the click's three
parts and the 0.2 s rule of §4 still hold.

| Rule | Value |
|---|---|
| Leg | an arc, 0.25-0.4 s; arrives `power3.out` with a 2-4 px overshoot |
| Click | ring on the frame the cursor settles (`scale .6 → 1.8`, 0.3 s); squash .85 for 0.06 s |
| Reaction | the UI answers on the next frame |
| Between clicks | short drifts, about 100 px in 0.3 s; never still while the camera is still |
| Look | 28-44 px at 1920; a hand over anything clickable |
| Inside the camera | it stays glued to its target during a push; `scale: 1 / cameraScale` on the same keyframes keeps its size |
| Swarm on a call to action | 4-5 cursors from different corners, 0.04-0.08 s apart, each with its ring, then shrink to 0 |

## Typing as the spine

A film without a voice is carried by type. Narration is split into beats of 2-5 words, one keyword
per beat, in the accent.

| Use | Seconds a character |
|---|---|
| Typing in a field | 0.022-0.03 |
| A narration line | 0.03-0.045 |
| A hero word alone | 0.04-0.06, or the whole word pops (`scale .8 → 1`, 0.12 s) |

A line the viewer must read is revealed word by word and stays `words / 3 + 0.5` s; a word alone that
is part of a run, 0.3 s whole and still.

## Eases by role

| Role | Ease |
|---|---|
| Arrival (camera or element lands) | `expo.out` |
| Camera travel between two frames | `power2.inOut` |
| Leaving, zoom through, crash | `power3.in` |
| Overshoot on a small element | `back.out(1.4-1.7)` |
| Layout settling (rows stepping down) | `power3.out`, 0.45 s |
| Holds and breaths | linear on the film's last hold; `sine.inOut` elsewhere, chained so no stretch goes still |

A look with its own tempo in `DESIGN.md` (a printed look with no overshoot, a playful one that
bounces) replaces this table; the reading times above hold in every look.
