# Gestures: snap points and resistance

Sub-child of `references/gestures.md`, read when the element stops at snap points (a sheet with detents, a carousel), or can be dragged past an edge it returns from.
Detail only: the frame, the rules of every pass, the proof and the report stay in `gestures.md`.

## 1. Snap points

With snap points, velocity alone never closes the sheet or sends it to an end: a fast flick must not
pass a point the user aimed at (`vaul` disables velocity swiping when snap points are set). Velocity
only moves the projected end point below.

**Momentum projection**, for snap points: snap to the point nearest where the throw would *end*,
not where the finger left.

```js
// decelerationRate 0.998 reads like native scrolling, 0.99 snappier
const project = (v /* px/s */, rate = 0.998) => (v / 1000) * rate / (1 - rate);
const target = nearestSnapPoint(currentPosition + project(releaseVelocity * 1000)); // gestures.md §3 gives px per ms
```

## 2. Resistance past the edge

Past a natural boundary the element keeps moving, less and less. A hard stop reads as a bug; real
things slow before they stop. Never `return` on the over-drag — an element frozen mid-gesture is
the exact failure this prevents.

Both functions below take the **overshoot as a positive magnitude**, not the raw position: at an
input of 0 the Vaul formula returns about −16, so it is applied past the edge and clamped, never
across the whole drag.

```js
// vaul/src/helpers.ts:90, read 2026-11-01. Applied as Math.min(dampen(overshoot) * -1, 0)
const dampen = (v) => 8 * (Math.log(v + 1) - 2);

// iOS-style rubber band, when the boundary has a known size
const rubberband = (overshoot, dimension, c = 0.55) =>
  (overshoot * dimension * c) / (dimension + c * Math.abs(overshoot));
```

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| Snap to the nearest point to the release | Snap to the projected endpoint |
| Hard stop at the boundary | Damping, movement that never reaches zero |
