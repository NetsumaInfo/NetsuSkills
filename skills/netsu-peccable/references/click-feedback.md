# Click feedback: what every action answers

A resource. `references/motion.md` §5 loads it when a control
changes something: a like, a follow, a selection, a counter, a list that gains or loses a row, a
reorder. It covers what the interface does after the press. The press itself, its durations and
curves stay in `motion.md`, and so do the tokens used below (`--dur-state`, `--dur-enter`,
`--dur-exit`, `--shift`, §2); loading, success and error wording is in `references/states.md`.

## 1. Three answers, one beat

A click is answered three times, and the user sees all three or the action feels broken:

1. **The press**, on pointer-down (`motion.md` §5).
2. **The object changes state**: the heart fills, the chip turns selected, the row turns done.
   At once when the result is local or optimistic; otherwise the loading state of `states.md`.
3. **Every other place that shows that state changes in the same render**: the count beside the
   heart, the "4 selected" in the toolbar, the badge in the sidebar, the total under the list. A
   count left behind reads as a fake screen.

Before writing the handler, list the places that show the state, in the component's contract
(`components.md` §3). One store or one query owns the value; every place reads it, none keeps a
copy.

## 2. Numbers that change

- **The number moves, its unit never does.** In "12 480 vues", "€ 48,20" or "3 / 10", the unit,
  the currency and the separator stay still while the digits change (example from @kaigooddev on
  X, 2026-12-16: a view count from 0 to 12 480 in 0.6 s, "vues" fixed). Put the unit outside the
  animated span, set `font-variant-numeric: tabular-nums`, and give the number's box the width of
  its final value, aligned on the side that touches the unit:

```html
<span class="stat"><span class="stat-n" style="min-width: 6ch">12 480</span> vues</span>
<!-- .stat-n { display: inline-block; text-align: end; font-variant-numeric: tabular-nums; } -->
```

- A value the user reads in a product screen swaps or rolls only on a real change
  (`motion-recipes.md` §10). A count-up from a lower value is for a marketing stat seen once:
  a moment of `page-sections.md` §6, 0.6 to 2 s, `ease-out`, ending on the exact final text.
- React: NumberFlow (`@number-flow/react`, github.com/barvian/number-flow, MIT, read 2026-12-16)
  keeps `prefix` and `suffix` out of the animation and formats through `Intl.NumberFormat`. Its
  documented samples use 750 ms for the digits and 350 ms for the fade; in product UI bring both
  down to the project's `--dur-state`.
- A total derived from items updates with them, in the same render (§1). Never animate a total
  that disagrees with its rows, even for one frame.

## 3. Optimistic toggles

Like, follow, star, pin, mark as read, reorder: the state flips at once and the request follows
(`states.md`, Optimistic, owns when it is allowed and what to say on failure).

- React 19: `useOptimistic(value, reducer)`, with the setter called inside `startTransition` or an
  action. The optimistic value shows only while the action is pending, and React puts the real
  value back when it ends. That makes the rollback on failure automatic (react.dev, read 2026-12-16).
- A burst of clicks on one toggle aborts the previous request and sends the last value; the
  screen shows the last click.
- The rollback is visible: the heart empties with the same transition it filled with, and the
  reason appears where the user is looking.

## 4. Selection and toggles

| Control | Answer |
|---|---|
| Checkbox, selectable chip | Background and border change at once. The check draws with `stroke-dashoffset` from full to 0 over `--dur-state`, `ease-out`; `aria-pressed` or `aria-checked` flips on the same frame |
| Switch | The thumb travels with `transform`, `--dur-state`, `ease-out`; the track colour changes with it. Prefer the native `<input type="checkbox" switch>` where the stack allows: Safari 18 on iOS gives it system haptics (Safari 18 release notes, 2024) |
| Selection in a list | The chosen row changes background at once; the others never move. Multi-select shows the count in the action bar, updated in the same render (§1) |
| Copy to clipboard | Icon swap and label change (`motion-recipes.md` §9); "Copied" stays 1.5 to 2 s |

## 5. Rows that arrive, leave or move

Only for an occasional change the user caused (accept, archive, delete, add one item, reorder by
hand). A list that changes on every keystroke or scroll changes instantly (`motion.md` §1), and so
does any change moving more than 20 rows.

- **Arrive**: the new row fades and rises `--shift` over `--dur-enter`; the rows below make room
  with it, by `transform`, never by animating `height` or `margin` (`motion.md` §4).
- **Leave**: the row fades over `--dur-exit` while the rows below rise by `transform` to close the
  gap. A gap left open reads as a bug. With Undo (`states.md`), the row comes back to its place.
- **The tool for both, and for reorder and expand in place**: the View Transitions API. Since
  Chrome 137, `view-transition-name: match-element` names every moving row without a unique id,
  same-document only; `view-transition-class` styles them all with one rule:

```css
.row { view-transition-name: match-element; view-transition-class: row; }
::view-transition-group(*.row) { animation-duration: var(--dur-state); }
```

  (developer.chrome.com, "View transitions in 2025", 2025-10-08, read 2026-12-16). Where it is
  unsupported, the list changes without animation; never a hand-built FLIP instead.

## 6. Wrong input, duplicates and limits

A refusal is an answer too, and it points at the thing refused. Values from the `-clean` components
of affectUI (github.com/flohoeller/affectui, MIT, commit 8c4be48, read 2026-12-17).

- **A field turns invalid on submit or blur**: the field nudges sideways once, 320 ms,
  −3 px then +2 px then back, `--ease-out`; the error fades into the line already reserved under
  it (`layout-shift.md`), 260 ms, rising 3 px. Never on each keystroke.
- **Wrong code in a code field**: the slots nudge once (420 ms, −6, +5, −3, +2 px), input pauses,
  then the slots clear and focus returns to the first one before 1 s, with the message.
- **A duplicate** (a tag or an email already in the list): no error text; the existing item
  flashes its tinted background once, 700 ms, so the user sees where it already is.
- **A held stepper** repeats after 400 ms, then every 120 ms, each tick 0.9× the last down to
  40 ms; it stops at the limit and that button turns disabled. Only the text swaps
  (`motion-recipes.md` §10).
- Reduced motion: no nudge, no flash travel; the error text and colour still appear.

## 7. Haptics and sound

- Never the only cue: every haptic or sound pairs with a visible change.
- Only on a user gesture, short, for a discrete event (Apple HIG, Playing haptics, read
  2026-12-16). `navigator.vibrate()` is not Baseline (MDN, modified 2025-11-30): feature-detect it,
  and expect nothing on iOS.
- No sound in a product without the user's consent and a mute (`references/delight.md` §3). Keep
  it for rare moments that end something: a delete, a reward, a sent payment, never every click
  (Benji Taylor, "Family Values", 2024-07-08). React: `use-sound` (github.com/joshwcomeau/use-sound,
  MIT, read 2026-12-17) with `interrupt: true` so fast repeats cut the last sound instead of
  stacking; it plays nothing before the first user gesture or before the file has loaded.
- iOS web has no vibration API. Libraries such as `web-haptics` (MIT) click a hidden
  `<input type="checkbox" switch>` to borrow its system haptic; the `ios-haptics` README gives
  iOS 17.4 to 26.4 and says 26.5 patched it (read 2026-12-17, not verified on a device). Treat it
  as a bonus that may do nothing, never as the feedback.

## 8. Check

- [ ] For each action: the press, the object's new state and every other place showing it, in a
      capture of the running screen taken after the click.
- [ ] A counter with a unit: the DevTools Animations panel at 10 % speed, or a screen recording
      stepped frame by frame: the unit does not move.
- [ ] An optimistic toggle with the network cut (DevTools, Offline): it flips, then rolls back
      with a message.
- [ ] Ten fast clicks on one toggle: one final state, matching the server.
- [ ] Reduced motion: every state change still shows, instantly.
