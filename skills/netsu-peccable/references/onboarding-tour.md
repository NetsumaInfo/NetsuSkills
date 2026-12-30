# Onboarding: the guided tour

Sub-child of `references/onboarding.md`, read when the user asks for a tour.
Detail only: the frame, the rules of every pass, the proof and the report stay in `onboarding.md`.

## 1. When and what

A tour starts from a button the user presses (« Visite guidée » in the Help menu, or a link in
the checklist), never on its own at launch: evidence first, then a tour (marketingskills, *Tooltips and guided
tours*). An offer to start one shown at launch (« Visiter » / « Plus tard ») counts as a tour that
starts by itself.

- 3 to 5 steps, each one a key action of `onboarding.md` §1 the user performs; the step advances when the product
  detects the action, not on « Suivant ».
- The product stays usable behind it: no full-screen overlay that blocks clicks.
- Skippable at every step, a step skippable when no later step depends on it.
- The last step has « Terminer » and a close control. It replays from the Help menu and never
  starts again by itself.

## 2. The spotlight

The page dims and a hole frames the
control of the current step.

- **Scrim:** black at 0.5 to 0.6 opacity (libraries: 0.5 to 0.7; 0.2 does not separate the hole).
  On a dark interface, white at 0.10 to 0.14 over a dimmed page instead.
- **Hole:** 8 to 10 px padding, corner radius = the control's radius + the padding. Drawn as one
  SVG path with `fill-rule="evenodd"` (Driver.js, Joyride), redrawn on scroll and resize.
- **The page stays usable** (§1): the scrim has `pointer-events: none`, the
  highlighted control takes the click that advances the step, and a click elsewhere never ends
  the tour by accident.
- **Between steps:** the hole morphs to the next control over 300 to 420 ms with `--ease-out`
  (Driver.js 400, Shepherd 420); the card moves with it. Instant under reduced motion.
- **Off-screen target:** scroll it to the centre, instantly under reduced motion. A target that
  does not appear within 3 s skips its step and logs a warning (`guided-walkthrough`; Joyride
  waits 1 s).
- **Card:** a coach mark (`onboarding-guides.md` §4) with « 2 sur 4 », « Retour » and « Passer » (« Terminer » on the
  last step). Here focus moves into the card at each step, Tab cycles between the card and the
  highlighted control, Esc ends the tour, and focus returns to where it was before (Shepherd).
- A step that opens a panel has a matching action on « Retour » that closes it.
- Walk the tour forwards and backwards at 375 px and 1440 px wide before calling it done.

## 3. Library defaults to override

| Library | Default | Set |
|---|---|---|
| React Joyride | `role="alertdialog"` with `aria-modal="true"` on a page that stays clickable | `role="dialog"`, no `aria-modal` |
| React Joyride | Beacon pulses forever, no reduced motion | 3 pulses, none under reduced motion |
| Intro.js | Skip button labelled « × », overlay click exits | An accessible name, overlay click passes through |
| Driver.js | `smoothScroll: false`, overlay click closes | Smooth scroll except under reduced motion, overlay click passes through |
| Onborda, NextStep | No dialog role, no Esc, scrim 0.2 | Add both, scrim 0.5 |

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| A tour step that says "This is the timeline" [Next] | "Drag the clip onto the timeline", advancing when it is dropped |
| A last tour step with only « Précédent » | « Terminer », and a replay in the Help menu |
| `aria-modal` on a tour whose page stays clickable | A non-modal `dialog` |
