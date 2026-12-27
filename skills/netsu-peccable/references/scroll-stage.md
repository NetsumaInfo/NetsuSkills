# Scroll stage: a pinned scene the visitor drives

A resource. `references/effects.md` §3 loads it when the user asks for a scroll-driven scene on a
landing page or portfolio: a film scrubbed by the scroll, layers that part, a path that draws
itself, a sideways reel. It is the page's one signature moment (`page-sections.md` §6), never a
product screen, and it costs the "heavy" class of `landing-build.md` §3.

Ideas from Scrolltide's AI Studio skill (github.com/scrolltide/ai-studio-skill, skill text MIT,
commit c8f31ea, read 2026-12-17), reworded. Its `library/` builds are all rights reserved: never
copy them, never run their asset downloads, never rebuild one "as it is".

## 1. Geometry

- An outer section of `N svh` holds an inner `position: sticky; top: 0; height: 100svh`. Progress
  `p` from 0 to 1 is how far the outer section has scrolled past the pin.
- Length: one beat 200 to 450 svh; a full film about 600 svh; a reel about 80 to 90 svh per card.
  Longer feels stuck, shorter feels like a jump.
- Choreography is written as `[start, end]` windows of `p` per element, never as times.
- Sticky stops pinning when an ancestor has `overflow` `hidden`, `auto` or `scroll`, or a
  `transform`. Stop sideways scroll with `overflow-x: clip` on `html, body`.
- `svh`, not `vh`: the phone's bars must not change the stage length mid-scroll.

## 2. One loop

- One `requestAnimationFrame` loop for every stage. It skips a stage that is off screen and a
  frame where `p` moved less than 0.00005.
- Read every rect first, then write every style. Write to `element.style`, never to framework
  state, and never put a CSS `transition` on a property the loop writes: it lags behind the scroll.
- A layer faded to opacity 0 that holds a link or a button gets `inert` while faded: it stays
  clickable and focusable otherwise. `inert` hides its text too: keep text that must stay readable
  outside that layer.
- A frame comes from the scroll position alone: no stored step, no summed wheel delta.
- Smooth scrolling (Lenis, `lerp` about 0.09) takes over the wheel: a new dependency, only with
  the user's yes, and off under reduced motion. Reduced motion keeps the mapping (the visitor
  drives it) and stops any drift.
- Where only opacity and transform move, CSS `animation-timeline: view()` does it without a loop
  (`motion-recipes.md` §11).

## 3. A film scrubbed by the scroll

Scrub a sequence of frames on a `<canvas>`, never `video.currentTime`: seeking a video stutters.

- One continuous shot, no cuts, 12 to 20 s at 24 fps: 290 to 480 frames.
- Two cuts: landscape 1600 wide, WebP quality 72; phone 9:16 crop 720 wide, quality 70. Aim for
  15 to 40 KB a frame. `ffmpeg -i film.mp4 -vf "fps=24,scale=1600:-2" -c:v libwebp -quality 72 f%03d.webp`.
- Load coarse to fine: the first frame, then every 32nd, 16th, 8th… down to every frame, six
  requests at a time. Paint the nearest loaded frame, so a fast scroll never shows a blank.
- Keep `HTMLImageElement`s, not `ImageBitmap`s: a bitmap pins its pixels (about 5.7 MB at
  1600×900), and 480 of them crash a phone.
- No preloader screen (`performance.md`): the first frame is the poster, shown at once.
- **Holds**: map `p` to film time through a monotone cubic over `[p, seconds]` beats
  (Fritsch–Carlson). Two beats with the same seconds make a hold where text can be read; the
  curve never runs the film backwards.

## 4. Layers that part

- Cut every layer from one render at the same canvas size and the same `object-position`, or
  they slide apart on another screen ratio.
- The title sits between the middle and near layers, so the foreground passes in front of it.
- Leaving, near layers move faster than far ones; the far layer settles from about `scale(1.14)`
  to 1, the foreground from more. `will-change: transform` on the layers only.
- The next section starts with a band of its own colour under the last layer, so no seam shows.
- This is parallax: it is the page's one moment, never next to another (`landing-build.md` §3).

## 5. A path that draws itself

- One path per leg, each drawn in its own window of `p` (line drawing: `motion-recipes.md` §16).
- A marker riding the path sits at `getPointAtLength(getTotalLength() * k)`, `k` the leg's eased
  progress; a number beside it uses the same `k`, so they never disagree.
- The caption changes only when the step changes, in an `aria-live="polite"` region; a running
  number stays `aria-live="off"`.

## 6. Sideways reel

The vertical scroll moves a row of cards sideways. The card nearest a focus line (about 62 % of
the viewport width) is full size and full opacity; the others dim and shrink a little with their
distance. Keep it to a row the visitor would browse anyway (work, products, chapters).

## 7. Proof

```bash
node <skill dir>/scripts/shoot.mjs http://localhost:5173 shots --scroll 0,25,30,33,36,50,75,100
```

`--scroll` captures each percentage of the page's height on every view (`scroll-NN.png`), then
blocks when the page did not reach a stop, and warns when two neighbouring stops look identical
(a stage that does not move). Add stops inside each hold. Open the shots in order; then a second
run with `--reduced` (reduced motion emulated), and the film's frame weight read in DevTools Network.
Run the stops backwards into a second folder (`shots-back --scroll 100,50,0`) and compare the files
of the same name. Then reload mid-stage in the browser tool: same position, same frame.
