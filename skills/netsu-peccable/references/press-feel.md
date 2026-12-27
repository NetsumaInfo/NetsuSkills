# Press feel: one system for every control

A resource. `references/motion.md` §5 and `references/components.md` load it when building or
reviewing controls that are clicked or tapped: buttons, icon buttons, chips, tabs, menu items,
rows that act like buttons. It owns how the press is built and timed. The press scale, the
tokens (`--dur-state`, `--ease-out`, `--press`) and reduced motion stay in `motion.md`; what
changes after the press is in `references/click-feedback.md`.

## 1. One state layer, every control

Hover, press and focus are one system, written once, not styled button by button. A control that
forgets its pressed style is the first thing that makes a product feel cheap.

- Every interactive component gets the same four answers: hover (fine pointer only), pressed,
  focus-visible, disabled. The component contract lists them (`components.md` §3).
- Draw hover and press as a layer of the control's own text colour over its background, so one
  rule works on every variant, light or dark:

```css
.pressable { position: relative; isolation: isolate; }
.pressable::before {
  content: ""; position: absolute; inset: 0; border-radius: inherit; z-index: -1;
  background: currentColor; opacity: 0; pointer-events: none;
  transition: opacity var(--dur-state) var(--ease-out);
}
@media (hover: hover) and (pointer: fine) {
  .pressable:hover::before { opacity: var(--layer-hover, 0.08); }
}
.pressable:active::before { opacity: var(--layer-press, 0.12); transition-duration: 40ms; }
```

  Starting values: hover 8 %, press 12 %, dragged 16 % (Material 3 state-layer tokens, as
  published in Flutter's `gen_defaults/data/state.json`, read 2026-12-17). Tune them in
  `DESIGN.md` `## Look`, then check that every state is easier to see than rest, never harder
  (Vercel Web Interface Guidelines, MIT, read 2026-12-17; `colors.md` owns the contrast rule).
- The press scale of `motion.md` §5 goes on the same class, so the layer and the scale arrive
  together.
- A pointer that slides off while pressed keeps the hover look until the release (Motion's hover
  gesture defers the end); touch never triggers hover.
- Small controls grow their hit area, not their look: the native checkbox or switch input sits
  invisible over the control with `inset: -6px`; on `(pointer: coarse)` a switch grows to about
  40×24 (affectUI (github.com/flohoeller/affectui, MIT, commit 8c4be48, read 2026-12-17)).

## 2. Timing: in fast, out slow

- **Press in at once, release slower.** The press shows within 50 ms of pointer-down; the return to
  rest takes `--dur-state`. In CSS the transition of the state being entered is used, so set the
  short duration on `:active` and the long one on the rest state:

```css
.btn { transition: transform var(--dur-state) var(--ease-out); }   /* release */
.btn:active { transform: scale(var(--press)); transition-duration: 40ms; }  /* press in */
```

  (Josh W. Comeau, "Building a Magical 3D Button", updated 2026-05-05: 34 ms for the press, a
  slower return.)
- **A fast tap must still show.** A tap shorter than one frame never paints `:active`. On touch,
  where it matters (a primary action, a toggle), set `data-pressed` on `pointerdown` and remove it
  no sooner than 100 ms later. House rule, from a Jetpack Compose report of the same problem.
- Frequent, low-novelty presses (a command menu, a stepper, a keyboard shortcut) get the colour
  change only, no travel (Rauno Freiberg, "Invisible Details of Interaction Design", 2023-07).

## 3. Press mechanics a custom control must copy

A native `<button>` already does all of this. A control built from a `div`, a card that is also a
link, or a canvas hit area must do it too, through React Aria `usePress` or Motion's tap gesture
rather than by hand (react-aria.adobe.com/usePress and motion.dev gestures, read 2026-12-17).

| Behaviour | Rule |
|---|---|
| Released outside | Cancels: no action. Leaving and coming back before the release still counts. Motion reports a cancel as `onTapCancel` |
| Scroll during the press | Cancels (React Aria) |
| Action timing | Fires on release. Only continuous controls (slider, drag handle, press-and-hold) act before; a destructive action always waits for the end of the gesture |
| Keyboard | Enter and Space both activate; Motion's tap gesture on a `div` handles Enter only (motion-dom `press/utils/keyboard.ts`, commit 95c12c6), so add Space or use a `<button>`. Chrome shows `:active` while Space is held, Firefox does not (bug 68851, open) and no browser does for Enter: mirror the pressed style on `[data-pressed]` when keyboard presses must show |
| iOS Safari | `:active` applies only when the element or the page has a `touchstart` listener (WebKit bug 310540, 2026-03). Add one, passive, once: `document.addEventListener("touchstart", () => {}, { passive: true })` |

## 4. Raised buttons

Only when `## Look` asks for depth (a playful or tactile brand); flat is the default.

- The face sits on a darker edge layer. Press moves the face down 2 px; the edge stays, so the
  button visibly sinks. Move layers with `transform`, never animate `box-shadow` or `border`
  (Comeau, same article).
- No hover lift on a raised button: hover changes colour (`motion.md` §5). Comeau's springy
  release (a cubic-bezier with y 1.5) is left out: `motion.md` §3 allows no overshoot in product UI.

## 5. Hover intent

- **Tooltip**: opens after about 600 ms of hover; once one has closed, the next opens instantly for
  400 ms, so scanning a toolbar is fast (Base UI defaults: `delay` 600, provider `timeout` 400,
  read 2026-12-17; Radix: 700 and 300). Keyboard focus opens it without delay. It stays about
  120 ms after the pointer leaves, so crossing a gap does not flicker it (affectUI `GRACE`).
- **Submenu**: a pointer crossing diagonally toward the submenu must not close it. Use the
  library's safe area (Floating UI `safePolygon`, the menus of Radix or Base UI); never a hand-built
  timer.
- **Hover-opened menus**: about 100 ms before opening (Base UI `Menu.Trigger` `delay`), so a
  pointer passing through opens nothing.

## 6. Proof

Run `scripts/press.mjs` on the page or the `/_states/<component>` route (`components.md` §8):

```bash
node <skill dir>/scripts/press.mjs http://localhost:5173/_states/button shots
```

It hovers, holds the mouse down, then releases off the control so nothing is clicked, and
Tab-focuses each visible control. `shots/press-sheet.png` puts rest, hover, pressed and focus side
by side: open it and look at every row. It blocks on a control with no visible keyboard focus and
warns on no hover, nothing while held, a pressed scale under 0.95, a target under 24 px and
`transition: all`. It reads end states with transitions turned off, so timing, touch, iOS, sound
and haptics stay unchecked: write them as `Not verified` unless seen on a device. Text fields,
selects and plain links are checked for keyboard focus only.
