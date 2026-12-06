# Onboarding: first use, empty states, hints

Get a new user to the first moment the product proves itself, and let every screen before it earn
its place. Load this only when the user asks about onboarding, first launch, a welcome flow, an
empty first screen, hints or a tour. It does not teach the whole product. A phone or tablet app — React Native, Expo, Compose, SwiftUI, UIKit — is `netsu-mobile-ui`, which has its own copy of this file.

## 0. Frame

| | |
|---|---|
| Changes | The first-use path the user names: empty states, a setup step, hints, a sample |
| Never changes | The product's features and data; other screens, except a permission prompt moved to the moment of use (§5). No tour unless asked |
| Asks first | The first result that proves the product works, when the code and the project's `## Product` section do not say it; and whether that result is shaped by who the user is, which decides §2 |
| Stops when | A new user can reach that result from a fresh install, every screen before it passes §3's test, and the path is written down |
| Returns | The path as steps, the strings, the proof |

Principles from impeccable (`reference/onboard.md`, read 2026-09-17) and GOV.UK-style plain
language (`references/copy-app.md`); the numbers are house rules.

## 1. Name the first result

One sentence: what a new user does first that shows the product working ("the first rushes
sorted by scene", "the first book downloaded"). Everything in this file serves that result.

## 2. Decide whether there is an onboarding at all

Two questions, in this order.

**Is the first result immediate without setup?** A chat box, a converter, a scanner: the product
proves itself on the first screen. Then there is no flow: fix the empty state (§5, first rule),
return it with its string and its capture, and stop — §4, §6 and the table of §7 do not apply.

**Is the result shaped by who the user is?** A tracker, a coach, a plan: then the flow before the
result is where the product learns that, and every screen that does the learning stays. In every
other case the flow is judged the same way, screen by screen, by §3.

Either way, **length is not the metric** and no screen count is a target. Published figures only
remove length as the thing to minimise: Mobbin measured 1 460 onboarding flows across 986 apps at a
mean of about 25 screens, longest in finance (about 40) and health and fitness (about 36)
(mobbin.com, 2026-07-13); Adapty's own cohort reports paid subscriptions per app open rising from
1.20 % at 1–5 screens to 2.33 % at 21 or more (adapty.io, State of Onboarding 2026). Both are
vendor samples, neither shows causation, and both skew to subscription apps. Do not quote either in
the report, and do not cut or add a screen because of them. §3 decides.

## 3. Every screen passes one test

A screen on the path **before** the first result stays only if it gives the user a small win or
shapes what they get. The empty first screen and the screen that delivers the result are exempt:
they follow §5. Three shapes that pass:

- **It asks something the product then uses.** Three or four questions, each one visibly changing
  the plan, the targets or the content that follows. Let the user pick several answers where
  several are true; a single-choice question that should be multiple is a finding.
- **It shows the transformation, not the feature list.** Where the user is now and where the
  product takes them, in their own terms — never "AI-powered tracking, charts and reminders".
- **It is a human being.** One line from the person who built it, signed, once — included only
  when the user supplies the name and the sentence, asked for at the start with the other
  questions, never drafted here. A small team can do this and a large one cannot, which is the
  whole value.

A screen that does none of these is cut. That is the rule; the count that follows from it is not a
target in either direction. Three or four questions and one hint per screen are house limits; the
number of screens is not.

## 4. Walk the path from zero

From a fresh install or an empty account, write each step the user takes until the result:

| Step | Screen | What the user sees | What they must know | Friction |
|---|---|---|---|---|
| 1 | Home, empty | "No projects yet" | Where to start | No action on the screen |

Code-only: read the first-run branches (empty lists, setup gates, permission requests) and say
so.

## 5. Rules

- **The empty screen is the onboarding.** It says why it is empty and gives the next action, in
  place (`references/states.md`, Empty). A sample or a template sits next to that action when the
  product has one.
- **Ask for nothing you will not use.** Permissions, sign-in and settings are asked at the moment
  a feature needs them, with one line of why (`references/states.md`, Permission denied). A
  question that shapes the result (§3) is the exception, and the next screen has to show that it
  did.
- **Defaults work.** A setting the user must change before the first result is a finding. A
  question whose answer the next screen visibly uses (§3) is not one.
- **Hints at the point of use.** One hint, next to what it explains, shown once, dismissed for
  good. Never more than one hint on a screen.
- **A tour only on request, and always skippable.** It never blocks the first screen; it is
  short enough to finish; the product is usable behind it. A step is skippable when no later screen
  depends on its answer.
- **Progress when there are steps.** "Step 2 of 3", with a way back and a way to skip what can
  be skipped.
- **Returning users** never see first-use content again; a "What's new" goes in release notes
  (`references/copy-pages.md` §5), not in a modal on launch.
- **Words.** The product's own words (`### Words we use` in `DESIGN.md`), addressing the user in
  the form that file sets (`tu`/`vous`, `du`/`Sie`, or no pronoun where the language drops it), no
  "Welcome aboard!", no promises the first screen cannot keep.

## 6. Build

1. Fix the empty states and the first action before adding anything.
2. Add a sample or template only when it is built from the product's own shipped content or
   template. An invented demo project is not one.
3. Add hints last, one per screen, stored as dismissed per account — per device where there is no
   account.
4. Strings through `references/copy-app.md`, in every UI language.

## 7. Report and proof

```markdown
## Onboarding: <product>

First result: <one sentence>
Steps before: 7 · after: 3 (reported, not a goal)

| Step | Before | After |
|---|---|---|
| 1 | Empty home with no action | "No projects yet. Drop a folder to start." [Import] |
```

Findings go in `SKILL.md`'s table with their `path:line`: a setting required before the first
result is `P1`; a screen that fails §3, or a single-choice question where several answers are true,
is `P2`. "Before: none" where the product had no flow at all.

Proof: the path walked once from a fresh state (a new profile, cleared storage), with a capture
of each screen, and for every question asked, the later screen that uses the answer; or
"code-only" and the branches read.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| A carousel of features before the first screen | Questions the product uses, or nothing |
| Cutting screens to hit a number | Cutting the screens that fail §3's test |
| A single-choice question where several answers are true | Several allowed, and the next screen shows it |
| "AI-powered tracking, charts and reminders" | Where the user is now, and where this takes them |
| Every permission asked at first launch | Asked when the feature needs it |
| A tour that covers the app | Hints at the point of use, on request a skippable tour |
| "You're all set! 🎉" | The next action, in the product's words |
| Hints on every screen, every visit | One, once, dismissed for good |
| A fake demo project | A sample from the product's own content, or none |
