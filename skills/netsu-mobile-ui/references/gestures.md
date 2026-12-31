# Gestures: drag, swipe and hold

Motion an input drives while it is still happening. `references/motion.md` owns anything that
animates on its own; load it for timing, easing and reduced motion. This file owns the rules a
gesture must satisfy, whatever the platform. Its code is written for a web view: the native APIs
are in `references/compose.md` (`anchoredDraggable`, `VelocityTracker`) and `references/mobile.md`,
row React Native of its Cases (Reanimated, Gesture Handler) — read the rules here, then write the code there. A
browser page or a desktop app is `netsu-peccable`.

## Cases

Check each row against the request and the screen. A row that applies: read its file now, before writing or judging.

| If… | Read |
|---|---|
| The element stops at snap points (a sheet with detents, a carousel), or can be dragged past an edge it returns from | `references/gestures-sheet.md` |
| A control fires after being held | `references/gestures-hold.md` |
| The project drags with Motion for React (`motion` or `framer-motion` in `package.json`) | `references/gestures-motion.md` |

## 1. Does the gesture earn its place

A gesture is a second way to do something, never the only way. Every swipe, drag and hold has a
visible control doing the same job: a close button on the drawer, a dismiss button on the toast, a
menu item for the row action. Gesture-only actions are unreachable by keyboard and invisible to a
screen reader (WCAG 2.2 SC 2.5.1 Pointer Gestures, level A; SC 2.5.7 Dragging Movements, level AA,
read 2026-11-01).

| Gesture | Use for | Never for |
|---|---|---|
| Swipe to dismiss | A toast, a notification, a row the user is done with | A destructive action with no undo |
| Drag a sheet | A bottom sheet, a drawer, a resizable panel | Page scrolling |
| Drag to reorder | A list the user owns | A sorted or filtered list |
| Hold to confirm | One destructive action, instead of a dialog | Anything repeated |
| Pinch, two-finger, long-press menus | Nothing on the web: no discoverable affordance | — |

A destructive swipe ends in an undo that lasts at least 5 s, or it asks.

## 2. Follow the finger

The element tracks the input 1:1 for the whole gesture, with no transition on the dragged
property — every frame of a transition fights the pointer. §4 animates the release.

Pick the axis first and keep it: `clientX`/`translateX` for a row swiped sideways,
`clientY`/`translateY` for a sheet. The code below is the X axis; everything in this
file applies to either.

```js
let drag = null;      // null when idle
let settling = null;  // the release animation of §4
const shift = () => new DOMMatrix(getComputedStyle(el).transform).m41;  // .m42 for Y

el.addEventListener("pointerdown", (e) => {
  if (drag || e.button) return;             // a second finger never takes over a live drag
  el.setPointerCapture(e.pointerId);        // the drag survives leaving the element's bounds
  const base = shift();                     // where it is on screen now, even mid-settle
  el.classList.add("dragging");             // .dragging { transition: none; user-select: none }
  el.style.transform = `translateX(${base}px)`;
  settling?.cancel();
  drag = { id: e.pointerId, base, from: e.clientX, x: e.clientX, t: e.timeStamp, v: 0, moved: false };
});

el.addEventListener("pointermove", (e) => {
  if (e.pointerId !== drag?.id) return;
  const step = e.clientX - drag.x;
  if (!step) return;
  drag.v = step / Math.max(e.timeStamp - drag.t, 8);  // px per ms, SIGNED, this move only
  drag.x = e.clientX;
  drag.t = e.timeStamp;
  if (!drag.moved) {
    const d = drag.x - drag.from;
    if (Math.abs(d) < 10) return;           // still possibly a tap
    drag.moved = true;
    drag.from += Math.sign(d) * 10;         // no 10 px jump, and a flick sent as one move still counts
  }
  el.style.transform = `translateX(${drag.base + drag.x - drag.from}px)`;
});
```

`pointercancel` is not optional: the browser fires it when the gesture is taken over (a system
edge swipe, a context menu). It always returns to rest, whatever the distance. So does
`lostpointercapture`, when the capture goes without a release.

A drag that ends over a control must not also click it: `pointerdown` on that control stops
propagating, or the click handler ignores an event whose `pointerup` followed a move.

- **Pointer events, not touch events.** One path for finger, pen and mouse.
- **`setPointerCapture`** on press. Without it the drag dies when the pointer leaves the element
  (`sonner/src/index.tsx:321`, `vaul/src/index.tsx:276`, read 2026-11-01).
- **Keep the grab offset.** The element moves by the pointer's delta, not to the pointer's
  position: snapping its centre to the finger on grab breaks the illusion of holding it.
- **Keep the last move's speed and time**: release decides with them (§3).
- **Movement threshold before committing**, about 10 px: below it the gesture may still become a
  tap. Detect the plausible gestures in parallel and cancel the losers once the direction is clear.
  Recognisers that only report a final state (`swipeleft`-style events) throw away the tracking
  this file is about.
- **Ignore extra pointers.** One drag, one `pointerId`, on press, move and release: switching
  fingers mid-drag otherwise teleports the element to the new one.
- **`touch-action` declares the axis you own**: `pan-y` on a horizontally swiped row, `pan-x` on a
  vertical sheet handle, `none` only where you really handle every axis — users cannot scroll past
  an element that claims them all.
- **Write `transform` on the element**, never a variable on its parent: a custom property change
  on a parent recalculates styles for every child.

```js
el.style.setProperty("--swipe", `${d}px`);  // ❌ recalc on every child
el.style.transform = `translateY(${d}px)`;  // ✅ this element only
```

## 3. Release: distance or velocity

Never distance alone — a flick travels almost nothing and must still dismiss.

Velocity is the speed of the **last move**, and zero when that move is more than 50 ms old. A finger
that stops sends no more moves, so its last one still looks fast. An average, over the whole gesture
or its last 100 ms, hides a quick change of direction.

```js
const release = (e) => {
  if (e.pointerId !== drag?.id) return;     // lostpointercapture also follows every pointerup
  const { base, from, x, t, v, moved } = drag;
  drag = null;
  el.classList.remove("dragging");
  const cancelled = e.type !== "pointerup";
  const offset = base + (moved ? x - from : 0);
  const speed = cancelled || e.timeStamp - t > 50 ? 0 : v;
  const side = Math.sign(offset);           // the side it is already on
  const flick = speed * side > 0.5;
  const back = speed * side < -0.2;         // a flick home means "no", even past the threshold
  if (!cancelled && moved && side && !back && (flick || Math.abs(offset) >= THRESHOLD)) dismiss(side, speed);
  else settle(0, speed);
};
for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) el.addEventListener(type, release);
```

`THRESHOLD` is a distance for an element of fixed size (45 px for a toast or a row) and a fraction
of the travel for one the user resizes (0.25 of a drawer's height). Never a pixel count on
something whose height depends on its content.

Something to dismiss leaves only by the side it is on: dragged right then flicked left, it comes
back, it does not fly out on the left. A sheet that travels between two ends is the other case: the
**sign of the velocity** picks the end and outranks the position. Dragged up but released
downwards, it closes.

The 0.5 and 0.2 px/ms are Emil Kowalski's (`gestures`, 500 and 200 px/s, read 2026-12-31). The
velocities below are averages over the whole swipe, distance divided by total time: with the last
move they fire on a slow drag, where 1 px in 8 ms is already 0.125. Read from source 2026-11-01,
the averages checked 2026-12-31:

| What | Value | Where |
|---|---|---|
| Toast swipe distance | 45 px | `sonner/src/index.tsx` `SWIPE_THRESHOLD` |
| Toast dismiss velocity, whole swipe | > 0.11 px/ms | `sonner/src/index.tsx` `onPointerUp` |
| Drawer close distance | 0.25 of the drawer's height | `vaul/src/constants.ts` `CLOSE_THRESHOLD` |
| Drawer close velocity, whole swipe | > 0.4 px/ms | `vaul/src/constants.ts` `VELOCITY_THRESHOLD` |
| Drawer settle | 500 ms, `cubic-bezier(0.32, 0.72, 0, 1)` | `vaul/src/constants.ts` `TRANSITIONS` |
| Scroll lock after a scroll | 100 ms | `vaul/src/constants.ts` `SCROLL_LOCK_TIMEOUT` |

## 4. Settle with a spring, and hand the velocity over

Release is the one place in this skill where a spring earns its place: it starts from the value and
the velocity the finger had, so a reversed gesture never restarts from zero. Duration-based easing
cannot do that, and neither can `@keyframes`.

- **Pass the release velocity** as the spring's initial velocity, or there is a visible seam
  between finger and animation. With Motion for React: the file of Cases.
- **Bounce 0.1 to 0.3, only after a gesture that carried momentum** (a flick, a throw, a drag
  release). This is the one exception to the no-bounce rule in `references/motion.md` §3: a menu
  that merely faded in never overshoots. In Apple's terms, damping 1.0 by default, about 0.8 after
  momentum; response 0.3 to 0.4 s — response is time to target, not a duration.
- **Animate from the live value, not the target.** On an interrupt, read the element's current
  transform and start there. Starting from the target is the jump users see when they grab a
  closing sheet.
- **Decompose 2D motion into independent X and Y springs.** One spring on the 2D distance desyncs
  as soon as the two axes carry different velocities.
- **Never lock input during the settle.** A sheet the user grabs mid-close follows the finger
  again; it does not finish closing and then reopen.
- Without a motion library, the velocity still has somewhere to go: WAAPI takes the release speed as
  its duration, which is the cheapest honest handoff:

```js
function settle(target, speed, done) {
  const from = shift();
  const ms = Math.min(done ? 250 : 500, Math.max(150, Math.abs(target - from) / Math.max(Math.abs(speed), 0.3)));
  el.style.transform = `translateX(${target}px)`;   // the resting place lives in the style
  settling = el.animate([{ transform: `translateX(${from}px)` }, { transform: `translateX(${target}px)` }],
    { duration: ms, easing: done ? "cubic-bezier(0.23, 1, 0.32, 1)" : "cubic-bezier(0.32, 0.72, 0, 1)" });
  settling.onfinish = done ?? null;
}

function dismiss(side, speed) {             // past the edge of the screen, not one width away
  const box = el.getBoundingClientRect();
  settle(shift() + side * (side > 0 ? innerWidth - box.left : box.right), speed, () => el.remove());
}
```

  Never `fill: "forwards"`: the finished animation keeps winning over `style.transform`, and the
  next drag moves nothing. No CSS transition on `transform` on this element either.

  A plain `transition: transform 500ms var(--ease-drawer)` restored on release is the floor: it
  ignores the velocity, so a flick and a slow drag land at the same speed. Acceptable for a sheet,
  not for a gesture the user reverses.

## 5. Resistance past the edge

Past a natural boundary the element keeps moving, less and less. A hard stop reads as a bug. Never
`return` on the over-drag. The formulas are in the file of Cases.

## 6. Exit the way it entered

A toast that slid in from the bottom leaves through the bottom. A row swiped left leaves left. The
entrance is what teaches the gesture, so the paths have to match.

Use percentages, not pixels: `translateY(100%)` is the element's own height whatever its content —
how Sonner places toasts and Vaul hides the drawer. That holds for an element that sits on the edge.
A card or a row in the middle of a wide screen leaves past the edge of the screen (§4), or it vanishes
in plain sight; its own width is enough when its list clips it.

The exit is a dismissal, so it is quick: 150 to 250 ms, `var(--ease-out)`, not the 500 ms a sheet
takes to settle. Then the row leaves the layout: remove the node in the animation's
`onfinish` (§4), and let the list close the gap rather than the row — a `LinearTransition` on
the list, or `transition: height` on nothing at all and an instant reflow. A row that fades but
keeps its space reads as a failed delete.

**Focus does not vanish with the row.** Dismissing from a button inside it leaves focus on
`document.body` and a keyboard user at the top of the page. Move focus to the next row's control,
or to the list itself, before the node goes.

## 7. Hold to confirm

One deliberate action in place of a dialog: 1.5 to 2 s, `linear`, fired by a timer, cancelled when the
finger slides off, with a keyboard path beside it. The code is in the file of Cases.

## 8. Accessibility

- Every gesture has a visible control doing the same thing (§1).
- A slider or picker previews while held and commits on release at any distance; `pointercancel` or
  Escape restores the start value. Only the committed value is announced; it has step buttons.
- Touch targets at least 24 × 24 px (SC 2.5.8, AA); 44 × 44 px for a drag handle.
- A drag handle is a `button` with `aria-label`, not a styled `div`.
- Reduced motion keeps the gesture — the finger drives it — and drops the decoration: the spring
  becomes a 150 ms `ease-out`, the stacked peek behind a sheet stops moving.
- A swipe that deletes is destructive and needs the undo of §1. A swipe that only dismisses
  something already seen — a notification, a toast — is not, and needs none.
- While a sheet is open: focus trapped inside it, Escape closes it, the page behind does not
  scroll. With the keyboard open, a sheet keeps the caret and the typed text while dragged and after it settles.

## 9. Proof

- **A real device, not emulation.** Gestures are the case where DevTools touch emulation is not
  evidence: serve the dev server on `0.0.0.0`, open it by LAN IP from a phone, drive it with a
  finger. iOS: Safari, Develop, the device. Android: `chrome://inspect`.
- Drag past every boundary and let go: nothing freezes, nothing jumps.
- Flick with almost no distance: it dismisses. Move fast, hold still, then lift: it returns.
- Drag one way past the threshold, flick back: it returns, and does not leave by the other side.
- Hold to confirm: release near the end and press again at once; it still takes the whole time.
- Drag out, back, and release: it returns with no visible restart.
- Begin a drag, then add a second finger: nothing teleports.
- Grab the element mid-settle: it follows again.
- Keyboard-only pass: every gesture action reachable without a pointer.

Anything checked only in emulation is reported `Not verified`, naming the device check it needs.

**Last check.** End the report with `Cases that applied: <rows>; files read: <names>`, or `none`. A row
of Cases that applied with its file unread: read it, check the work against it, then finish.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| Distance threshold only | Distance **or** velocity over the measured threshold |
| `touchstart` / `touchmove` handlers | Pointer events with `setPointerCapture` |
| Element centre jumps to the finger on grab | Keep the grab offset, move by the delta |
| A transition on the dragged property while dragging | `transition: none` while dragging |
| `--swipe-amount` on the parent | `transform` on the element |
| Release animates from the target value | Animate from the live on-screen value |
| Release ignores the finger's velocity | Hand the velocity to the spring |
| Input locked until the settle finishes | Interruptible at every frame |
| Swipe is the only way to dismiss | A visible button does the same thing |
| Destructive swipe with no undo | 5 s undo, or a confirm |
| Bounce 0.6 on a sheet | 0.1 to 0.3, and only after momentum |
| Velocity averaged over the drag, or left over from a finger at rest | The last move, zero after 50 ms |
| A flick home dismisses the card on the other side | It leaves only by the side it is on |
| `fill: "forwards"` on the settle | The target in `style`, the animation over it |
| No `pointercancel` handler | Back to rest, whatever the distance |
| The swipe's `pointerup` also clicks the button under it | The click suppressed after a move |
| Focus left on `body` after the row goes | Moved to the next control first |
| Exit as slow as the settle | 150 to 250 ms for a dismissal |
| "Works in the device toolbar" | A finger on a real phone, or `Not verified` |
