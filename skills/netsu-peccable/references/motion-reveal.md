# Motion: reveals, clips, strokes and split text

Sub-child of `references/motion.md`, read when the change has a scroll reveal, a clipped reveal, a comparison slider, a crossfade that shows two states, an SVG line that draws itself or animated text pieces.
Detail only: the frame, the rules of every pass, the proof and the report stay in `motion.md`.

## 1. Scroll reveal (marketing only)

Content is in the markup and visible with no script. The effect is CSS-only and an enhancement.

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .reveal {
      animation: reveal linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 35%;
    }
    @keyframes reveal { from { opacity: 0; transform: translateY(1.5rem); } }
  }
}
```

- No `opacity: 0` in the base rule, no observer, no `.visible` class: a fast scroller, a printed
  page and JS-off all see the content.
- One hero entrance and one or two moments, never every section, never on the product's own
  screens (`motion.md` §1).
- `animation-timeline` is Baseline 2026 (October 2026, MDN, read 2026-12-16); the `@supports`
  gate stays for older engines and webviews, which show everything at rest.

## 2. Clip-path toolkit

`clip-path: inset(top right bottom left)` animates on the compositor and needs no wrapper.

- **Reveal.** Hide with `inset(0 0 100% 0)`, show with `inset(0)`. The edge with the inset is the
  edge the content grows from. Images and text blocks.
- **Comparison slider.** Two images stacked; the top one is clipped at the handle:

```css
.compare .after { clip-path: inset(0 0 0 var(--split)); }  /* --split set on this element */
```

  The handle is a `button` or `input[type=range]`, operable by keyboard. No transition while it is
  dragged (`gestures.md` §2).
- **Seamless tab colour.** `motion-recipes.md` §8. **Hold fill.** `gestures.md` §7.
- `--ease-in-out` for a reveal that crosses the element, `--ease-out` for one that answers a press.

## 3. Masking a crossfade with blur

Last resort, when two overlapping states read as two objects and no tuning of duration or easing
fixes it.

```css
.swap { transition: filter var(--dur-state) var(--ease-out), opacity var(--dur-state) var(--ease-out); }
.swap[data-transitioning] { filter: blur(2px); opacity: 0.7; }
```

- Under 20 px, in practice 2 to 4 px. Heavy blur is expensive, worst in Safari.
- A feel call code cannot settle: play it at 2 to 5× duration before calling it fixed.

## 4. SVG strokes and split text

From anime.js v4 (github.com/juliangarnier/anime, MIT, commit 271ec67, read 2026-12-17).

- **Line drawing**: `pathLength="1"` on the path, then animate `stroke-dashoffset` from 1 to 0
  with `stroke-dasharray: 1 1`. Never grow the dash from 0 instead: a zero-length dash with a round
  cap paints a dot (seen in Chrome, 2026-12-17).
- **Split text**: pieces get `aria-hidden="true"` beside a visually hidden copy of the sentence, or
  screen readers spell it. A sentence with a link moves as one block; around `<em>`, never flatten.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| Section at `opacity: 0` until an observer fires | Content visible at rest, CSS scroll timeline as enhancement |
| Scroll reveal on product screens | Marketing only, never on a daily surface |
| `blur(12px)` on a crossfade | 2 to 4 px, under 20 |
