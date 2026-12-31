# Gestures: Motion for React

Sub-child of `references/gestures.md`, read when the project drags with Motion for React.
Detail only: the frame, the rules of every pass, the proof and the report stay in `gestures.md`.

A sheet closed by dragging it down, from Emil Kowalski's `gestures` (github.com/emilkowalski/skills,
MIT, 3ee2f06, read 2026-12-31), adapted:

```jsx
const y = useMotionValue(0);
const last = useRef({ t: 0, v: 0 });

<motion.div
  drag="y"
  style={{ y }}
  dragConstraints={{ top: 0 }}
  dragElastic={0.2}
  dragMomentum={false}
  onDrag={(e, info) => {
    if (!info.delta.y) return;              // Motion can repeat the last move on the next frame
    const now = performance.now();
    last.current = { v: (info.delta.y / Math.max(now - last.current.t, 8)) * 1000, t: now };
  }}
  onDragEnd={(e, info) => {
    const cancelled = e.type === "pointercancel";   // Motion calls onDragEnd for it too
    const rested = performance.now() - last.current.t > 50;
    const v = cancelled || rested ? 0 : last.current.v;       // px per s
    if (!cancelled && v > -200 && (y.get() > THRESHOLD || v > 500)) close(v);
    else animate(y, 0, { type: "spring", visualDuration: 0.4, bounce: 0.2, velocity: v });
  }}
/>
```

- `info.velocity` is an average over 100 ms: never decide with it.

- Motion takes absolute px/s in its `velocity` option, and only a physics spring (`stiffness`,
  `damping`) or `visualDuration` uses it: a `duration` spring starts from rest (motion-dom
  `spring.ts`, commit 95c12c6, 2026-12-15).
- `dragMomentum={false}`: `onDragEnd` hands the release to its own spring, and two must not run.
- A card that leaves by either side: read the side from the motion value, and test the speed times that
  side, as in `gestures.md` §3.
- The distance is `y.get()`, where the sheet is, not `info.offset`, which counts from the grab: a sheet caught
  half closed would spring back.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| `drag` with no `onDragEnd` | The release decides: distance, flick, or back |
| `info.velocity` in the decision | The last move's speed, zero after 50 ms of rest |
| `onDragEnd` on `pointercancel` read as a release | Back to rest |
