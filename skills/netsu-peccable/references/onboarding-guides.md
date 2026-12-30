# Onboarding guides: show the action

Sub-child of `references/onboarding.md`, read when a first-use path needs a visual guide: an animated
vignette, a hint dot or a coach mark, the tour's card included. It owns how each one looks, moves and
behaves; a live ghost cursor is `onboarding-cursor.md`, a tour `onboarding-tour.md`. Which steps exist, and whether a tour exists at all, stay in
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
| 3 | A coach mark next to the control (§4) | One control is the next step and is not obvious |
| 4 | A hint dot (§5) | The help is optional: a shortcut, a hidden power |
| 5 | A vignette in the checklist or the hint (§3) | The action is a gesture: drag, trim, pinch, a sequence of clicks |
| 6 | A spotlight tour (`onboarding-tour.md`) | The user asked for a tour (`onboarding.md` §8) |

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
- Built either as a rendered loop (`ui-film.md`, muted WebM or MP4 with a poster, last frame equal to the first)
  or live with a ghost cursor (`onboarding-cursor.md`). A rendered loop that no longer matches the screen is a P2.

## 4. The coach mark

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

## 5. The hint dot

A small pulsing dot on a control, which opens a coach mark when clicked (React Joyride's beacon,
Driver.js hints). It invites; it never interrupts.

- A 10 to 12 px dot in the accent colour, inside a hit area of at least 24 × 24 px (WCAG 2.2
  SC 2.5.8). A `<button>` with `aria-label="Astuce : <action>"`, `aria-haspopup="dialog"`,
  `aria-expanded`.
- Pulse: a ring from scale 1 to 2.2, opacity 0.5 to 0, 1.6 s ease-out (Joyride 1.2 s, Driver.js
  2 s), **3 times, then still**. An endless pulse is a finding (WCAG 2.2.2); none under reduced
  motion.
- At most one dot on screen; it disappears for good once opened.

## 6. Proof

1. A capture of each guide at rest, and a strip of the vignette or ghost cursor at 0, 50 and 100 %
   of one loop (`scripts/shoot.mjs`, or Playwright screenshots on a timer).
2. The same screen under `--reduced`: no motion, the payoff frame and a « Lire » button.
3. Keyboard: Tab reaches the hint dot and the coach mark's close; Esc closes; focus comes back.
4. The loop count: after 3 loops the vignette is still and shows « Revoir ».

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| A tour that starts at launch | The lightest guide of §1, a tour only on request |
| A vignette looping forever | 3 loops, then the payoff and « Revoir » |
| A hint dot pulsing forever | 3 pulses, then still |
| A coach mark that vanishes after 4 s | Closes on the action, on close or on Esc |
| `z-index: 999999` | The project's layer scale |
| Three dots and a coach mark on one screen | One guide per screen |
