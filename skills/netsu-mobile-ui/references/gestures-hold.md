# Gestures: hold to confirm

Sub-child of `references/gestures.md`, read when a control fires after being held.
Detail only: the frame, the rules of every pass, the proof and the report stay in `gestures.md`.

One deliberate action in place of a dialog. Slow where the user decides, fast where the system
answers.

```css
.hold .fill { clip-path: inset(0 100% 0 0); transition: clip-path 200ms ease-out; }            /* release */
.hold[data-holding] .fill { clip-path: inset(0 0 0 0); transition: clip-path 2s linear; }      /* press */
.hold[data-holding] { transform: scale(0.97); }
```

```js
const HOLD_MS = 2000;                       // the same number as the CSS above
let timer = 0;
const stop = () => { clearTimeout(timer); timer = 0; delete btn.dataset.holding; };

btn.addEventListener("pointerdown", (e) => {
  if (timer || e.button) return;
  btn.setPointerCapture(e.pointerId);       // or a mouse that slides off sends no more moves here
  fill.style.transition = "none";           // start from empty, even while the last fill drains
  fill.style.clipPath = "inset(0 100% 0 0)";
  fill.offsetWidth;                         // flush, or the browser never sees the empty state
  fill.style.transition = fill.style.clipPath = "";
  btn.dataset.holding = "";
  timer = setTimeout(() => { stop(); confirmed(); }, HOLD_MS);
});
btn.addEventListener("pointermove", (e) => {
  const r = btn.getBoundingClientRect();
  if (timer && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) stop();
});
for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) btn.addEventListener(type, stop);
btn.addEventListener("click", (e) => { if (e.detail === 0) openConfirmDialog(); });  // keyboard only
```

- 1.5 to 2 s, `linear`: the fill is a progress bar, and progress bars are linear.
- **The timer fires the action, never `transitionend`.** A second press while the fill drains
  reverses the transition, browsers shorten a reversed transition, and the action comes early.
- Sliding off cancels, checked on `pointermove`: a captured pointer, which a touch always is, sends no
  `pointerleave`. `:active` does not know the finger left either.
- A hold has no keyboard form, so the keyboard path is not a fallback but the other half: Enter on
  the focused control opens the confirm dialog. A pointer's own `click`, sent on release, does nothing.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| Fill on an ease curve | `linear`, 1.5 to 2 s |
| `:active` for the fill, `transitionend` for the action | `data-holding` set on press, a timer for the action |
| A second press that resumes a half-drained fill | The fill starts from empty |
