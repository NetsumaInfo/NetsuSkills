# UI film: a product video, an app demo or a looping UI card

Turn the product's interface into motion design: a launch or feature film, an app demo video, an
animated card for a website, a looping product visual. Built in HTML and rendered to video
(HyperFrames, Remotion, Motion Canvas or any HTML-to-video tool). Load this when the user asks for one, or says
such an animation looks flat, static, small, generic or AI-made. The tool's own API is in its own
agent skills (`npx skills add remotion-dev/skills`, `npx skills add heygen-com/hyperframes`,
checked 2026-12-16); this file covers the direction. A short loop made in one page (a logo
animation, a square social clip) can be encoded to MP4 in the browser with Mediabunny
(`Vanilagy/mediabunny`, MPL-2.0: using it is free, changes to its own files must be published;
read 2026-12-17), or to a GIF with gifenc (`mattdesl/gifenc`, MIT), then measured with §9 like
any render.

This is a film of the interface, not the interface: `references/motion.md` rules for product
screens (frequency tiers, no idle motion, data that never moves for style) do not apply inside the
film. Its own rules are below.

## 0. Frame

| | |
|---|---|
| Changes | One composition project (HTML, its timeline, its `SHOTS.md`) and its render. The product's screens are rebuilt in it as HTML, from the product's own code or captures of it |
| Never changes | The product's own code and screens. The film shows them; it does not restyle them |
| Asks first | Where it will be watched and how wide (§1), the length, sound or silent, and any reference film, all in one message. Unanswered: §1 defaults, 6 s for a film and 5 s for a card, silent, no reference |
| Stops when | The render passes every line of §9 and the payoff frame is clean |
| Returns | `SHOTS.md`, the render, the §9 measures, the payoff frame and the contact sheet |

Ideas from @norwell_tw's ui-motion skill (version 1 read 2026-12-12, version 2.0 read 2026-12-13;
numbers measured there frame by frame on agency launch films and hand-tuned site cards), reworded. A reference video the user gives wins
over these numbers, once measured the same way (§9).

## 1. Size and story, before any code

1. **Display width.** Site card about 380 px wide, a post on a phone about 390 px, a desktop film
   about 1280 px. Not stated: 1280 for a 16:9 film, 390 for a 1:1 or 9:16 post, 380 for a card.
2. **Legibility floor.** A word the viewer must read measures at least
   `12 × frame width / display width` px in the rendered frame (font size × camera scale), so it
   shows at 12 px or more where it is watched (1080 card shown at 380 px → 34 px; 1920 film on a
   phone → 59 px). Reach it with camera
   scale, never by shrinking the layout. The payoff screen too: frame the one new slot, not the
   whole week.
3. **Three story labels per shot, at most**, reach the floor, plus the screen's own title.
   Everything else is real short text in muted ink: a calendar keeps its day numbers, a table its
   column heads, a form its labels and placeholders. Grey bars stand only for paragraphs, never
   for a field or a list about to fill.
4. **One action and its payoff per shot**: "picks 10:30 → slot confirmed", not "shows the app".
5. **The action fills the frame.** The region acted on plus its context spans at least half the
   frame width at every moment. A panel that only waits (skeleton, empty box) stays on screen
   0.5 s at most, and never on frame 0.
6. **Budget time backwards from the payoff** (the last visible consequence). The final state
   stays readable at least 2 s after it; in a film with an end card, the end card is that final
   state, and a payoff lifted to centre stage holds 0.9-1.2 s before it (`ui-film-directing.md`). In a 6 s film the payoff lands by about 3.8 s: the title
   gets 1.3 s at most, the form 1.5 s. Cut a beat rather than shorten the payoff.

**The look comes from `DESIGN.md`** and the product's own screens: their colours, font and icons.
The film never brings its own palette. A film for an account (a brand's site, Instagram, TikTok,
LinkedIn) also matches that account's recent posts: dark, printed, poster or playful.

**A real system or app screen** (iOS Messages, an incoming call, Control Center, a lock screen, a
known app) is never drawn from memory. Collect the maker's own images first (newsroom, user
guide, official video frames) into a folder outside the project, note sizes and glyphs as
numbers, then compare each built screen with its reference side by side (§9) until no difference
is left. Status bar and island or notch on every phone screen; system glyphs, never emoji.

**A drawn iPhone** (from Apple's images): screen 776 × 1656 px, so 1 pt = 1.975 px; draw it at that
size and scale the set, never the reverse. Body 820 × 1700 px, radius 150; screen at (22, 22),
radius 128; status bar 54 pt, time 17 pt semibold; island at rest 126 × 37 pt, 11 pt from the top;
home bar 220 × 8 px, 16 px from the bottom. The Dynamic Island opens in iOS order: compact content
leaves, the black shape grows alone (spring about 0.55 s), expanded content arrives only when the
shape is nearly open; closing runs the other way; never on the lock screen. A sheet that opens from
a small element (mini-player → player) starts with that element's exact shape and colour, then
grows. A finger tap: the finger travels, presses, a ripple leaves. Font: the system stack; never
bundle SF, never redraw an SF Symbol or an app icon: export the real ones on a Mac and keep them in
the film's folder, unpublished.

**An illustrated scene** (a world instead of a window: a generated still the camera moves over):
load `references/ui-film-scenes.md` before making one.

## 1b. Text in its box

A label leaving its pill, a word under another, a line cut by its card read as a broken screen,
however good the camera.

1. **The box follows its text.** No fixed `width` or `height` on an element that holds text;
   fixed sizes belong to the stage, the window, grid columns and tiles.
2. **One flow per block.** Words that belong together (name and amount, icon and label) sit in one
   flex or grid row with a `gap`; position the block absolutely, never the words inside it.
3. **Padding comes from the role**, multiples of 4, one value per role in the whole film. At 1080
   wide (×1.78 at 1920): pill or chip 4-8 / 12-16 px around 26-32 px text; button 48 px sides,
   84 px high; field 24 px sides, 84 px high; list row 12 / 16 px; card 16-32 px; tooltip
   16 / 24 px; notification 20 px. Never under 0.4 em on the sides.
4. **Gaps.** Label to its value 4-8 px; between blocks 16-24 px, the same for every pair of a kind;
   a text and a block it does not belong to, 24 px apart or inside it, never across its edge.
5. **One-line controls stay on one line** (`white-space: nowrap`, width from the text). Too long:
   shorten the label, never shrink the font under the floor.
6. **A film never truncates**: no ellipsis, no line clamp, no `break-all`. Paragraphs
   `max-width: 28-40ch`, `text-wrap: pretty`; titles `text-wrap: balance`.
7. **Centre with flex or grid**, never with a `line-height` equal to the box height. UI text
   line-height 1.2-1.3, titles 0.9-1.05.
8. **Lay out with the longest real string** (the biggest amount, the longest name, French or German).
9. **A clipping container cuts between lines**, never through one: size it to whole lines or rows.
10. **Move the block, not the text's layout**: scale or translate it; never animate `font-size`,
    `width`, `padding` or `letter-spacing` of text on screen.
11. **Contrast on what is behind**: a word over a picture, a glow or a stroke reaches 3:1 against
    the darkest and lightest parts of its ground, 4.5:1 when that ground varies more than the text
    contrasts with it. Fix with a flat backing, a shade, or by moving the text.

## 2. The shot list

Load `references/ui-film-render.md`, then copy `assets/SHOTS.md` into the project and fill it before
writing code. Its `Banned:` line names
the defaults this film refuses. Every row fills every column; times in the table are the times in
the code.

- **No static row.** Between moves the camera drifts: x 15-25 px/s with a linear ease, or scale
  ±2 %/s. A hold that ends the film drifts linearly to the last frame: an ease-in-out hold slows
  to zero and leaves its last 0.3 s still.
- **The focus point is where the next thing happens.** The element acted on sits in the middle
  60 % of the frame, at legibility scale.
- **A cut lands on motion**: the next shot enters already moving.

A film over 6 s, or with several scenes: load `references/ui-film-directing.md` before filling
the table (the five beats, the seams, the fast-film cursor).

## 3. Camera: one wrapper, one tween

Wrap the whole set in one camera element (full frame, `transform-origin` at the frame centre).
Animate only its `x`, `y` and `scale`, as keyframes on **one** tween; two tweens on one camera
property stutter. Think in set coordinates:

```js
const W = 1920, H = 1080, CX = W / 2, CY = H / 2;
const aim = (fx, fy, s) => ({ scale: s, x: -s * (fx - CX), y: -s * (fy - CY) });   // set point to frame centre
const toScreen = ([fx, fy], c) => [CX + c.x + c.scale * (fx - CX), CY + c.y + c.scale * (fy - CY)];
```

| Move | Values |
|---|---|
| Reveal after a cut | ×1.5-1.8 on the first element → ×1.0 in 1.2-2 s, `expo.out`; a site card from ×1.15-1.2 at most. Chain into a linear drift, never into an ease-in-out |
| Push on an action | ×1.2-1.3 on the target, 0.45 s `power2.inOut`, then held and drifting, never returned; site card ×1.1-1.12 |
| Crash zoom to a consequence | 0.1 s `power3.in` to a scale 3 % past the target's, `blur 0 → 10 → 0` px, settle 0.3 s `power2.out`; once or twice per film |
| Motion blur | `filter: blur()` on the camera, 6-14 px mid-move, 0 at arrival; set `filter: none` after, since any filter on an ancestor empties `backdrop-filter` inside |
| Pull back for the payoff | ×1.0-0.97, 0.3-0.6 s `power2.inOut` |
| Scroll as transition | the page moves up 40-50 % of the frame in 0.45-1 s `expo.out`; at most 1.2 × H in one scroll, farther: cut on its fastest frame |

**Words and the frame edge.** At every camera keyframe, every word sits wholly inside the frame
with a margin of 4 % of the short side (43 px at 1080), or wholly out, or dimmed under 0.35
opacity. Check the leftmost and rightmost word of each shot with `toScreen()`. A word too near the
edge: push **more** until its neighbours leave whole, or dim them. The window's dots, address bar
and sidebar stay whole or leave the frame.

## 4. Cursor and clicks

- **Size**: the larger of 4 % of frame height and 18 px at display width (1080 card at 380 px →
  52-60 px; 1920 film → 44-48 px). Shadow `0 4px 10px rgba(0,0,0,.25)`; black with a white
  outline on light grounds.
- **Path**: an arc. Animate `x` with `power2.inOut` and `y` with `power3.out`, 0.3-0.6 s a move,
  slowing into the target.
- **A click is three things within 0.15 s**: cursor squash to `scale .86` for 0.07 s and back,
  from its tip; a ring from the tip (`scale .3 → 1.5`, `opacity 1 → 0`, 0.35 s `power2.out`,
  3 px accent border); the target presses (`scale .96-.88`, 0.15 s) and changes state.
- **A visible consequence within 0.2 s of the click**: the press and the target's new state count;
  a payoff that follows a crash zoom (`ui-film-directing.md`) may land after it. The change is never under the cursor: the tip rests on the
  button's edge, away from its label, or leaves within 0.15 s.
- **After the last click** the cursor leaves the payoff within 0.4 s, clear of its text or out of
  frame.

## 5. Changing screens

Order of preference: **scroll** (same page continues) → **morph** (the clicked element grows into
the next view) → **match cut on the click** → hard cut while moving. Never crossfade two full
screens: for 0.3 s the viewer sees both and reads neither.

- **Title → interface.** By default the interface enters while the title is still leaving (0.2-0.3 s overlap,
  same direction), framed on its first readable element. The window is opaque from its first
  frame and sits above the title; animate its position, never its opacity. A film over 6 s may
  zoom through the title instead, once (`ui-film-directing.md`).
- **The next screen arrives built.** Its grid, headers and existing items are in place as it
  enters; only the payoff element animates, within 0.2 s of the screen settling.
- **Frame 0 is the thumbnail**: the title or the product, already readable on frame 0. A title
  that rises or types is never the frame-0 title: open on it in place, or blurred-in and legible.
- **No empty frame between scenes.** The next scene is on screen 0.1-0.2 s before the last one
  leaves. A bare ground is allowed only while it carries a transition, or as one blackout of
  0.3 s at most right before the payoff.

## 6. Elements arriving

- **Arrival**: opacity 0 → 1 and `y 6-10 px → 0`, 0.45 s `power3.out` (cards add `scale .96 → 1`).
  Position, size and layout may move on a **spring** instead (about 0.45 s with a 0.1 bounce for a
  row, 0.5 / 0.12 for a panel, 0.3 / 0.15 for a chip); opacity and colour stay on a short curve. A
  small element may overshoot (`back.out(1.4)`). An exit takes 40-50 % of the arrival's time, one
  curve, never a spring. Only one layer enters at a time; a title stays still while the layer behind
  it enters.
- **A changing total** rolls: one whole, readable number on every frame, never a blur of digits.
- **Lists**: rows `y 16 → 0`, 40 ms apart. When one item is chosen, dim the others to 0.25. A row
  that leaves takes its gap with it: the rows below rise as it fades. A hole reads as a bug.
- **Typing**: 22-45 ms a character, a line written on screen 2 s at most (Manim `Write`). The final text is written in the HTML and revealed; the
  placeholder goes at the first character; a caret follows.
- **Numbers and charts**: a key number counts up in 0.8-1.2 s `power3.out` while its chart draws
  left to right over the same span; the camera pushes on the number as it lands. Frame 0 starts the
  count at about 60 % of the final value with a third of the chart drawn, never "0" over an empty
  chart. A clip that reveals a line ends past it (inset to −60 px): the end dot is never cut in half.
- **Numbers agree**: every figure comes from one data set written once in the script; the text is
  derived from it (`toLocaleString`), never typed twice. Daily values sum to the total.
- **The screen stays true**: a state change updates every place that shows it on the same beat (a
  reply sent: the row turns done **and** "4 open" steps to 3).
- **The notification is the payoff**: an opaque or glass card in the project's style, icon tile,
  one bold line, one muted line. It sits in front of the window in a zone planned empty, at least
  24 px clear of any text, row or inner panel edge; the window's outer edge is the only edge it may
  cross. It rises 10 px with `scale .96 → 1` in 0.45 s, then floats ±4 px. It lives outside the
  camera (it must not zoom); place it with `toScreen()` for the camera state it appears in.

## 7. Site cards and loops

- **Composition**: a ground from the project's palette; the browser window large and cropped,
  bleeding off one or two edges, so only the acting region is in frame. Window dots and the
  product's real domain centred in the bar. The ground stays visible on at least two edges in
  every shot, at least 6 % of the frame at the tightest push: lay the content out compactly
  (within about 85 % of the frame) instead of pushing harder.
- **One story per card**: 4-6 s, one action, one payoff.
- **Loop**: the last frame equals the first. Hide the reset inside a motion: the camera returns
  to the opening framing while changed parts fade back over 0.3-0.4 s. Never a cut to the start.
- A site card plays muted: no sound.

## 8. Sound (films only)

Only when §0 says sound is on: a film over about 15 s that tells something gets a music bed and one effect per visible cause
(click, notification readable, scene change, number landing); a short film for sound-on gets the
effects. At most 4 struck sounds in any second. Each attack lands one frame after its picture,
never before. Music comes from the user or a licensed source, never generated in code. Master the
final render to −14 LUFS with a true peak at or under −1 dBTP, and check it:

```bash
ffmpeg -i out.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):"   # I: -17 to -13 LUFS, Peak <= -1 dBFS
```

## 9. Render and measure

Render at **30 fps** (HyperFrames: `data-fps="30"` on the root; Remotion: `fps={30}` on the
`<Composition>`). The camera blur and the eases carry the motion; 60 fps doubles the render time for
a gain few viewers see. 60 only when the user asks, or to copy a 60 fps reference frame for frame.
At 30 fps a crash zoom is 3 frames: keep its blur, it carries the speed. Then, on every render:

```bash
ffmpeg -i out.mp4 -vf "freezedetect=n=0.003:d=0.3" -an -f null - 2>&1 | grep freeze_   # stills of 0.3 s or more
ffmpeg -i out.mp4 -vf "fps=10,scale=240:-1,tile=8x8" -frames:v 1 sheet.jpg              # 10 frames/s strip
ffmpeg -i out.mp4 -vf "fps=2,scale=360:-1,tile=5x4" -frames:v 1 phone.jpg               # phone floor
ffmpeg -ss <payoff + 0.5> -i out.mp4 -frames:v 1 payoff.png                             # payoff, full size
ffmpeg -i out.mp4 -vf "select='gt(scene,0.3)',showinfo" -an -f null - 2>&1 | grep pts_time   # hard cuts
```

For a loop, compare the first and last frames: `ffmpeg -i out.mp4 -frames:v 1 first.png`,
`ffmpeg -sseof -0.05 -i out.mp4 -frames:v 1 -update 1 last.png`, then
`ffmpeg -i first.png -i last.png -lavfi ssim -f null - 2>&1 | grep -o "All:[0-9.]*"` (≥ 0.98). For a real system
screen: `ffmpeg -i frame.png -i ref.png -filter_complex "[0]scale=-1:760[a];[1]scale=-1:760[b];[a][b]hstack" cmp.png`.

| Check | Pass |
|---|---|
| Still stretches (`freezedetect`) | none over 0.3 s, except one deliberate hold before the payoff of 0.5 s at most; still frames 10 % of the film at most, and no single second over 30 % still |
| Empty frames (sheet) | no frame of bare ground between two scenes, unless it carries a transition or is the one blackout before the payoff |
| Text in its box (§1b) | on the sheet and the payoff frame: no word out of its box, cut by a container, on two lines in a button or pill, or over another word |
| Contact sheet | no 1 s stretch where nothing moves; every cut lands on motion; no washed-out or empty frame |
| Phone sheet at 360 px | the 1-3 story labels readable in every cell where the camera is not mid-move |
| Payoff frame | the notification, the cursor (40 px clear in a 1080 frame) and the frame edge cover no word; same check on each screen's first frame |
| Words at the frame edge | none cut or inside the 4 % margin at any keyframe (§3) |
| Hard cuts | each one lands on motion and has a carrier (`ui-film-directing.md`) |
| Loop seam (cards) | SSIM ≥ 0.98 |
| 9:16 film | no word held in the top 200 px or bottom 250 px, where the platform draws its own interface |
| Sound | §8 loudness; each effect heard |

**Fresh eyes (films).** Give the phone sheet alone to a subagent that has no context and ask what
the product does, what was clicked and what changed. Any of the three wrong or missing: the story is
not on screen yet; fix the beat it missed.

**Look cheaply**: run the numeric checks first; look only once they pass, at one 2×2 grid of
frames 800 px wide (`tile=2x2`), not at separate full-size images. Loops of render → check → fix can
run in a subagent that returns only the failing rows and the grid path.

Any failure: change the layout or the camera, render again, measure again. A preview or a
snapshot does not prove the render: look at frames pulled from the delivered file.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| The whole UI centred, camera still for the whole film | A shot list with scale and focus per shot; push on actions; drift between |
| A full calendar or form at 14 px in a card | Crop to the acting region at the legibility floor; mute the rest |
| Only the cursor moves; holds of 0.4-0.6 s | Camera drift, staggered builds, payoff 0.2 s after the click |
| 60 fps by reflex: twice the render time | 30 fps; 60 only on request or to copy a 60 fps reference |
| `width: 120px` on a pill, name and amount as two absolute spans | The box sized by its text and its role's padding, one flex row (§1b) |
| A crossfade from one screen to the next | Scroll, morph, or a cut on motion |
| The title fades out, then the UI fades in, blank frame between | The UI enters while the title leaves, framed on content |
| A small flat toast in a corner | The notification in a planned zone, rising and floating |
| A payoff screen shown whole | The one thing that changed, at legibility scale |
| Judged from five snapshots | `freezedetect`, a 10 fps sheet and the payoff frame, on every render |
| A phone screen drawn from memory, emoji reactions, no status bar | The maker's own images, then side by side until no difference |
| Figures typed by hand that disagree | One data set, every figure derived |
| Pushing less so words keep their margin | Push more until the neighbours leave whole, or dim them |
| Indigo, Inter and a glow because the film has no brief | The project's `DESIGN.md` and its real screens |
