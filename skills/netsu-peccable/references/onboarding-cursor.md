# Onboarding: the ghost cursor

Sub-child of `references/onboarding.md`, read when a vignette or a demo is played live in the interface, with a fake pointer that acts.
Detail only: the frame, the rules of every pass, the proof and the report stay in `onboarding.md`.

A fake pointer that travels to a control and acts on it, inside a vignette or a demo stage. It
never acts on the live interface: it plays on a copy of the component, marked `inert` and
`aria-hidden="true"`, so the user's focus and data are untouched.

- **Path:** a soft curve, never a straight teleport (`ui-demo`, `stageshow`). The control point
  sits 20 % of the distance off the straight line.
- **Travel:** `cubic-bezier(0.45, 0, 0.1, 1)` (`stageshow`), 450 ms plus 0.5 ms per pixel,
  capped at 900 ms.
- **Landing:** the tip lands on the lower right of the control, so the cursor never covers the
  label it clicks (`stageshow`). It stays where it pressed.
- **Press:** a 180 ms pause, then the cursor scales to 0.88 for 90 ms and back; a ring grows from
  the tip, 0 to 28 px, opacity 0.35 to 0, 350 ms ease-out. The control shows its real pressed
  state for at least 100 ms (`references/press-feel.md` §2).
- **Drag:** press, then the cursor and the dragged item travel together; release over the target.
- **Typing:** 30 to 40 ms per character (`ui-demo`: 25 to 40).
- **Touch demos:** a 32 px translucent dot instead of the arrow, never the macOS cursor on a phone
  screen (`stageshow`).
- **Each loop resets** the cursor and the copy to their first state; state leaking between loops
  is the most common bug.
- **Real pointer wins:** when the user's mouse enters the stage, the demo pauses and the ghost
  hides (`playthru`).

```js
// Ghost cursor on a demo stage. steps: [{ act: "click"|"drag", target, to? }]
const TRAVEL = "cubic-bezier(.45,0,.1,1)";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
function tip(stage, sel) {
  const s = stage.getBoundingClientRect(), t = stage.querySelector(sel).getBoundingClientRect();
  return { x: t.right - s.left - Math.min(14, t.width / 3), y: t.bottom - s.top - Math.min(8, t.height / 3) };
}
async function travel(ghost, from, to, carry) {
  const d = Math.hypot(to.x - from.x, to.y - from.y);
  const cx = (from.x + to.x) / 2 - (to.y - from.y) * 0.2, cy = (from.y + to.y) / 2 + (to.x - from.x) * 0.2;
  const pts = Array.from({ length: 13 }, (_, i) => {
    const k = i / 12, u = 1 - k;
    return [u * u * from.x + 2 * u * k * cx + k * k * to.x, u * u * from.y + 2 * u * k * cy + k * k * to.y];
  });
  const opts = { duration: Math.min(900, 450 + d * 0.5), easing: TRAVEL, fill: "forwards" };
  const runs = [ghost.animate(pts.map(([x, y]) => ({ transform: `translate(${x}px, ${y}px)` })), opts)];
  if (carry) runs.push(carry.animate(pts.map(([x, y]) => ({ transform: `translate(${x - from.x}px, ${y - from.y}px)` })), opts));
  await Promise.all(runs.map((a) => a.finished));
}
async function press(stage, ghost, el, at) {
  await wait(180);
  el.dataset.pressed = "";
  ghost.animate([{ scale: 1 }, { scale: 0.88 }, { scale: 1 }], 180);
  const ring = Object.assign(document.createElement("span"), { className: "ghost-ring" });
  ring.style.translate = `${at.x}px ${at.y}px`;
  stage.append(ring);
  ring.animate([{ scale: 0, opacity: 0.35 }, { scale: 1, opacity: 0 }], { duration: 350, easing: "ease-out" }).finished.then(() => ring.remove());
  await wait(120);
  delete el.dataset.pressed;
}
export async function playDemo(stage, steps, reset) {
  const ghost = stage.querySelector(".ghost");
  let at = { x: stage.clientWidth * 0.5, y: stage.clientHeight + 24 };
  reset(); ghost.style.transform = `translate(${at.x}px, ${at.y}px)`;
  for (const s of steps) {
    const el = stage.querySelector(s.target), to = tip(stage, s.target);
    await travel(ghost, at, to); at = to;
    if (s.act === "click") { await press(stage, ghost, el, at); el.click(); }
    if (s.act === "drag") {
      // Aim where the item will sit once dropped, so nothing jumps on release.
      el.dataset.pressed = ""; const sr = stage.getBoundingClientRect(), dest = stage.querySelector(s.to);
      const dr = dest.getBoundingClientRect(), ir = el.getBoundingClientRect(), cs = getComputedStyle(dest);
      const end = { x: dr.left - sr.left + dest.clientLeft + parseFloat(cs.paddingLeft) + (at.x - (ir.left - sr.left)),
                    y: dr.top - sr.top + dest.clientTop + parseFloat(cs.paddingTop) + (at.y - (ir.top - sr.top)) };
      await travel(ghost, at, end, el); at = end;
      delete el.dataset.pressed; stage.querySelector(s.to).append(el); el.getAnimations().forEach((a) => a.cancel());
    }
  }
  await wait(1000);
}
```

The page around it: the stage is `position: relative; overflow: hidden`; `.ghost` is an
absolutely placed 20 px arrow SVG at `top: 0; left: 0` with its tip at the origin and
`transform-origin: 0 0`; `.ghost-ring` is a 28 px circle with `margin: -14px` at the same origin.
The caller runs `playDemo` up to 3 times from the `IntersectionObserver`, skips it under reduced
motion, and calls `getAnimations().forEach(a => a.cancel())` on pause.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| A cursor that teleports or covers the label | A curved path, landing on the lower right |
| A ghost cursor clicking the live interface | A copy marked `inert` and `aria-hidden` |
