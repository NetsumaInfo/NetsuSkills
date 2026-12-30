# Premium: why it looks cheap, and the nine checks that fix it

Load this when the request is about how the product *feels* rather than any one screen: "it looks
cheap", "it looks vibe-coded", "it looks like a template", "make it feel high-end", "make people
want to pay for it". It is a pass over a build that already works. For one screen that looks
wrong, load `references/review-ui.md`; for values inside a screen that is already right, load
`references/details.md`. A browser page or a desktop app is `netsu-peccable`, which has its own copy of this file.

## 0. Frame

| | |
|---|---|
| Changes | Nothing in this file. Each fix is made by the file named in §2's last column; this file decides what needs one, and in what order |
| Never changes | The product's features, its data, its structure, its palette |
| Asks first | Which flows count as the main ones, when the project's `## Product` section — in `PRODUCT.md`, `DESIGN.md` or the repository's `AGENTS.md` — does not say |
| Stops when | The nine checks carry a verdict on the named flows |
| Returns | The verdict table of §5, then the fixes applied in §2's ranking order |

Verdicts: `pass`; `fix`, with what is wrong; `Not verified`, naming the run that is missing; `n/a`,
naming why the product has no such moment. Every check is answered on a real run on hardware, with
two exceptions: check 5 and the mechanical half of check 6 come from the scan, and are then
confirmed on screen.

## 1. Pick the flows

Up to three: the first run, the main action, and the flow that handles money or data loss where one
exists — fewer when it does not. A pass over every screen produces a list nobody applies.

## 2. The nine checks

| # | Check | Fails when | Load for the fix |
|---|---|---|---|
| 1 | After every action, the user knows what just happened | A button does its work with no change on screen | `references/states.md` |
| 2 | Anything with a cost is undoable, or confirmed first | A send, a delete or a payment with neither. A cost is money spent, data lost, or a message that reaches someone else | `references/states.md` |
| 3 | The next action is on the screen | The user finishes a step and the screen does not say what follows | `references/onboarding.md` |
| 4 | State changes move, and the hand feels them | A panel, sheet or page appears with no transition; a commit, a detent or a refusal with no haptic | `references/motion.md`, `references/mobile.md` §2 |
| 5 | One icon family, one stroke weight | Two libraries, or mixed line and filled weights in one group | `references/details.md` |
| 6 | The same thing looks and is called the same everywhere | Two spacings, two button sizes or two words for one concept across screens | `references/extract.md` |
| 7 | Empty and zero states carry the product's character | The empty state is a generic phrase ("No data", "Nothing here yet") or has no next action | `references/states.md`, `references/copy-app.md` |
| 8 | The worst moments are designed | Offline, payment refused, permission denied, quota reached: a raw error, a blank screen, or nothing | `references/stress-test.md` |
| 9 | Each pattern has a real reference behind it | No named product is cited as the reference for a pattern this skill chose | `references/variants.md` |

Rank the failures: check 8 first, then 1, 2 and 3, then 4 to 7 and 9 by number. Within one check,
the flow handling money or data loss comes first. A bad moment costs more than a missing
transition.

## 3. How to answer each check

**Checks 1–3, on a real run.** On each screen of the flow, in order: do the main action, then write
what the screen said happened, what undoes it, and what to do next. A row with a blank cell is the
finding. Gmail's undo-send is the shape to copy: the action completes, and a single quiet control
takes it back for a few seconds.

**Check 4.** A state change that appears with no transition is a finding only when the user is
following it with their eyes — a sheet, a panel, a page, a value they just changed. An instant
change in a list or a grid is correct, and `references/motion.md` says why. Ask for one transition
at a time, named ("the sheet rises from the bottom edge, 240 ms"), asking the user to pick when the
design file is silent; a request to "animate the app" returns the stock set.

Haptics are the second half of this check, and the one almost always missing. The strength follows
how often the moment happens: the lightest type where the user taps repeatedly, a stronger one for
a change of place or a commitment, and nothing at all during continuous movement.
`references/mobile-native.md` §17 holds the call for each moment. A haptic is never the only feedback —
many users have them off and most Android hardware is coarse — and the verdict on one is
`Not verified` until it was felt on hardware.

**Check 5.** `node <skill dir>/scripts/scan.mjs ui <paths>` reports `icon-libs` when more than one
icon library is imported, and `emoji-icon` where an emoji stands in for an icon. Weight mixing it
does not catch: read the group. In a navigation bar, one deliberate exception is allowed and
useful — the current item filled, the rest in line weight, so position reads without the label.

**Check 6.** Open the same component on two screens side by side and compare padding, height, radius
and label. Drift between screens is what a user crossing them in two seconds feels and never
reports. The scan's `vendor-component` and `compose-material-import` findings are the mechanical
half of this: a library primitive reached a screen instead of the project's own component, so that
screen drifts by construction.

**Check 7 and 8.** `references/states.md` holds what each state shows and says; `stress-test.md`
holds how to force them. Force them for real: cut the network mid-request, make the payment fail in
the provider's test mode, empty every list, revoke the permission. Both files own their content;
this one only says that the premium pass covers them.

**Check 9.** Before inventing a pattern, find the same problem solved in a product people pay for,
and say which one in the report. One reference per pattern, named — not a mood board.

## 4. Proof

One capture per fix, of the real render, before and after. A verdict on feel — "it now feels
premium" — is not a finding and does not go in the report. What goes in is the state that was
missing and now exists.

## 5. Report

```markdown
## Premium pass: <flows>

| # | Check | Verdict | Where | Fix |
|---|---|---|---|---|
| 8 | Worst moments | fix | `checkout.tsx:84` | Payment refused showed the provider's raw code; now what to check and a way to support |
| 1 | What happened | fix | `share-dialog.tsx:31` | Share closed silently; now a confirmation naming the recipient |
| 5 | Icon family | pass | — | One library, 1.5 px throughout |
| 4 | Movement | Not verified | — | Needs a run with a real device; only the code was read |
```

Then the findings table of `SKILL.md`'s report, with `path:line` on each.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| A gradient, a glass panel and a glow, called premium | The nine checks, inside the project's own look |
| "Animate the whole app" in one request | One named transition at a time |
| Polishing the happy path and shipping a raw error on the failure path | Check 8 first |
| "No data" on every empty screen | The product's character and the next action |
| A second icon library for one nicer glyph | One family, one weight, the current nav item filled |
| A verdict that it feels premium now | The missing state, named, with a capture |
| Nine checks over twenty screens | Three flows, answered |
