# Onboarding guides: show the action

A resource. `references/onboarding.md` §7 and §8 load it when a first-use path needs a visual
guide: an animated vignette, a ghost cursor, a hint dot, a coach mark or a spotlight tour. It owns
how each one looks, moves and behaves. Which steps exist, and whether a tour exists at all, stay in
`onboarding.md`.

Sources, read 2026-12-18: source code of Driver.js 1.14, Shepherd 16, Intro.js 8.7, React Joyride
3.2, Reactour 3.8, Onborda 1.2 and NextStep 2.3; NN/g *Mobile tutorials* (2020) and *Onboarding
tutorials vs contextual help* (2023); Chameleon's tour benchmarks (vendor); WCAG 2.2 SC 2.2.2 and
2.5.8; the skills `stageshow` (benjitaylor, MIT), `guided-walkthrough` (amanaiproduct),
`canon-onboarding` (Dragoon0x, MIT), `ui-demo` (affaan-m, MIT) and Apple TipKit. Numbers without a
source next to them are house rules.

## 1. Pick the lightest guide that works

Go down this list and stop at the first line that teaches the key action (`onboarding.md` §1).
Every line down costs the user more attention (the order of `canon-onboarding`).

| # | Guide | Use when |
|---|---|---|
| 1 | The interface itself: a clear label, a good default | Always first. A guide never fixes a control nobody understands |
| 2 | Empty state with the action and a sample | The screen is empty (`onboarding.md` §5) |
| 3 | A coach mark next to the control (§5) | One control is the next step and is not obvious |
| 4 | A hint dot (§6) | The help is optional: a shortcut, a hidden power |
| 5 | A vignette in the checklist or the hint (§3, §4) | The action is a gesture: drag, trim, pinch, a sequence of clicks |
| 6 | A spotlight tour (§7) | The user asked for a tour (`onboarding.md` §8) |

Why this order: tutorials shown up front did not raise task success and made tasks feel harder
(NN/g, 70 users, 2020); help pulled at the moment of need beats help pushed at launch (NN/g, 2023).
Short tours that the user starts finish more often: 72 to 74 % at 3 to 4 steps against 16 % at 7 or
more, 67 % when clicked against 31 % when timed (Chameleon, vendor data, completion is not
success). Never quote these figures in the product.

## 2. Rules for every guide

- **One at a time.** One coach mark, hint dot or vignette playing per screen (`onboarding.md` §5).
- **Words.** Its title is the action (« Glisse un clip sur la timeline »), its body
  one or two sentences, 140 characters at most (Appcues).
- **Text carries the meaning.** Every animation sits next to a sentence that says the same thing.
  The animation is `aria-hidden="true"`; the sentence is read.
- **Anchored on `data-guide="…"`**, never on a class or a generated id, so a restyle does not
  break it (`guided-walkthrough`).
- **Never on a timer.** A guide closes when the action is done, on its close control, or on Esc.
  It never disappears by itself while the user reads.
- **Stored once.** Closing or finishing is saved per account and per guide version
  (`onboarding.md` §5, Returning users) and never shown again; a replay lives in Help.
- **Layers.** Its z-index comes from the project's layer scale (`references/layout.md`), not
  `999999` like the library defaults.

## 3. The vignette card

A small looping clip beside a checklist item, an empty state or a coach mark.

- Size: designed at the size it is shown, 200 to 280 px wide, 16:10 or 4:3. Text inside stays 11 px
  or more at that size (`css-animation-skill`), or it is cropped closer.
- One action, 3 to 5 s, muted, the payoff held 1 s before the loop restarts.
- **It plays at most 3 times**, then stops on the payoff frame with a « Revoir » button. A loop
  that runs longer than 5 s next to other content needs a pause control (WCAG 2.2.2, level A);
  stopping by itself is that control's floor, a visible pause button is still required.
- It starts when half of it is in view and pauses when it leaves (`IntersectionObserver`,
  threshold 0.5).
- Under `prefers-reduced-motion: reduce` it does not start: it shows the payoff frame and a
  « Lire » button.
- Built either as a rendered loop (`references/ui-film.md` §7, muted WebM or MP4 with a poster)
  or live with the ghost cursor of §4. A rendered loop that no longer matches the screen is a P2.

## 4. The ghost cursor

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

## 5. The coach mark

A small card pointing at one control, shown when the user reaches it (an event, never a delay
after launch: TipKit rules, NN/g 2023).

- Placed 10 to 12 px from the control, with an arrow; 240 to 320 px wide (library defaults run
  250 to 400). It flips to the side with room and never covers the control it explains.
- A heading with the action, one or two sentences, an optional vignette, a close button with an
  accessible name (« Fermer l'astuce », never a lone « × » without a label).
- **Non-modal:** `role="dialog"` with `aria-labelledby` and `aria-describedby`, no focus trap, no
  scrim, the page stays usable. It does not steal focus when it appears; it is announced once in
  a polite live region. Esc closes it and returns focus where it was.
- It closes when the user does the action, and the product reacts (`references/click-feedback.md`).

## 6. The hint dot

A small pulsing dot on a control, which opens a coach mark when clicked (React Joyride's beacon,
Driver.js hints). It invites; it never interrupts.

- A 10 to 12 px dot in the accent colour, inside a hit area of at least 24 × 24 px (WCAG 2.2
  SC 2.5.8). A `<button>` with `aria-label="Astuce : <action>"`, `aria-haspopup="dialog"`,
  `aria-expanded`.
- Pulse: a ring from scale 1 to 2.2, opacity 0.5 to 0, 1.6 s ease-out (Joyride 1.2 s, Driver.js
  2 s), **3 times, then still**. An endless pulse is a finding (WCAG 2.2.2); none under reduced
  motion.
- At most one dot on screen; it disappears for good once opened.

## 7. The spotlight tour

Only when the user asked for a tour (`onboarding.md` §8). The page dims and a hole frames the
control of the current step.

- **Scrim:** black at 0.5 to 0.6 opacity (libraries: 0.5 to 0.7; 0.2 does not separate the hole).
  On a dark interface, white at 0.10 to 0.14 over a dimmed page instead.
- **Hole:** 8 to 10 px padding, corner radius = the control's radius + the padding. Drawn as one
  SVG path with `fill-rule="evenodd"` (Driver.js, Joyride), redrawn on scroll and resize.
- **The page stays usable** (`onboarding.md` §8): the scrim has `pointer-events: none`, the
  highlighted control takes the click that advances the step, and a click elsewhere never ends
  the tour by accident.
- **Between steps:** the hole morphs to the next control over 300 to 420 ms with `--ease-out`
  (Driver.js 400, Shepherd 420); the card moves with it. Instant under reduced motion.
- **Off-screen target:** scroll it to the centre, instantly under reduced motion. A target that
  does not appear within 3 s skips its step and logs a warning (`guided-walkthrough`; Joyride
  waits 1 s).
- **Card:** a coach mark (§5) with « 2 sur 4 », « Retour » and « Passer » (« Terminer » on the
  last step). Here focus moves into the card at each step, Tab cycles between the card and the
  highlighted control, Esc ends the tour, and focus returns to where it was before (Shepherd).
- A step that opens a panel has a matching action on « Retour » that closes it.
- Walk the tour forwards and backwards at 375 px and 1440 px wide before calling it done.

### Library defaults to override

| Library | Default | Set |
|---|---|---|
| React Joyride | `role="alertdialog"` with `aria-modal="true"` on a page that stays clickable | `role="dialog"`, no `aria-modal` |
| React Joyride | Beacon pulses forever, no reduced motion | 3 pulses, none under reduced motion |
| Intro.js | Skip button labelled « × », overlay click exits | An accessible name, overlay click passes through |
| Driver.js | `smoothScroll: false`, overlay click closes | Smooth scroll except under reduced motion, overlay click passes through |
| Onborda, NextStep | No dialog role, no Esc, scrim 0.2 | Add both, scrim 0.5 |

## 8. Proof

1. A capture of each guide at rest, and a strip of the vignette or ghost cursor at 0, 50 and 100 %
   of one loop (`scripts/shoot.mjs`, or Playwright screenshots on a timer).
2. The same screen under `--reduced`: no motion, the payoff frame and a « Lire » button.
3. Keyboard: Tab reaches the hint dot and the coach mark's close; Esc closes; focus comes back.
4. The loop count: after 3 loops the vignette is still and shows « Revoir ».

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| A tour that starts at launch | The lightest guide of §1, a tour only on request |
| A cursor that teleports or covers the label | A curved path, landing on the lower right |
| A ghost cursor clicking the live interface | A copy marked `inert` and `aria-hidden` |
| A vignette looping forever | 3 loops, then the payoff and « Revoir » |
| A hint dot pulsing forever | 3 pulses, then still |
| A coach mark that vanishes after 4 s | Closes on the action, on close or on Esc |
| `aria-modal` on a tour whose page stays clickable | A non-modal `dialog` |
| `z-index: 999999` | The project's layer scale |
| Three dots and a coach mark on one screen | One guide per screen |
