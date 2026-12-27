# Onboarding: first use, empty states, hints

Get a new user to the first moment the product proves itself, and let every screen before it earn
its place. Load this only when the user asks about onboarding, first launch, a welcome flow, an
empty first screen, a getting-started checklist, hints or a tour. It does not teach the whole product. A browser page or a desktop app is `netsu-peccable`, which has its own copy of this file.

## 0. Frame

| | |
|---|---|
| Changes | The first-use path the user names: empty states, a setup step, the getting-started checklist, its vignettes, hints |
| Never changes | The product's features and data; other screens, except a permission prompt or a setting moved to the moment of use (§5). No tour unless the user asks for one (§8). No analytics or network call added (§10 proposes them) |
| Asks first | The first result that proves the product works and the 2 to 4 key actions before it, when the code and the project's `## Product` section do not say them; whether that result is shaped by who the user is, which decides §2 |
| Stops when | A new user can reach that result from a fresh install, every screen before it passes §3's test, and the path is written down and timed |
| Returns | The path as steps, the strings, the proof |

Principles from impeccable (`reference/onboard.md`, read 2026-09-17 and 2026-12-14), the
`onboarding` skill of coreyhaines31/marketingskills (v2.0.8, read 2026-12-14), Apple HIG
*Onboarding* (read 2026-12-14) and GOV.UK-style plain language (`references/copy-app.md`); the
numbers in this file (2 to 4 key actions, 3 to 5 tour steps, 3 to 5 s vignettes, one hint per
screen) are house rules unless a source is named next to them.

## 1. Name the first result and its key actions

One sentence: what a new user does first that shows the product working ("the first rushes
sorted by scene", "the first book downloaded"). Then the 2 to 4 actions a user must perform to
get there, in order ("import a clip → place it on the timeline → cut it → export"). Everything in
this file serves that result.

Both are a hypothesis until measured: the action that matters is the one users who stay perform
and users who leave do not, compared on cohorts followed long enough, and even then it is a
correlation, not proof that forcing the action keeps anyone (marketingskills, *Find your aha
moment*). Write them as "hypothesis" in the report until the project has that data.

## 2. Decide whether there is an onboarding at all

Two questions, in this order.

**Is the first result immediate without setup?** A chat box, a converter, a scanner: the product
proves itself on the first screen. Then there is no flow: fix the empty state (§5, first rule),
return it with its string and its capture, and stop — §4, §6 to §10 and the table of §12 do not
apply. The proof is then the capture of the first screen and its empty-state string.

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
they follow §5. Four shapes that pass:

- **It asks something the product then uses.** Three or four questions, each one visibly changing
  the plan, the targets or the content that follows. Let the user pick several answers where
  several are true; a single-choice question that should be multiple is a finding.
- **It shows the transformation, not the feature list.** Where the user is now and where the
  product takes them, in their own terms — never "AI-powered tracking, charts and reminders".
- **It is a human being.** One line from the person who built it, signed, once — included only
  when the user supplies the name and the sentence, asked for at the start with the other
  questions, never drafted here. A small team can do this and a large one cannot, which is the
  whole value.
- **The user performs a key action** of §1, in the real product, on their own content or the
  product's sample.

A screen that does none of these is cut. That is the rule; the count that follows from it is not a
target in either direction. Three or four questions and one hint per screen are house limits; the
number of screens is not.

## 4. Walk the path from zero

From a fresh install or an empty account, list **every** step until the result: each screen,
field, click, permission prompt, download and wait. Then remove each step the user does not have
to take to reach the result now (cut it, defer it to the moment of use, pre-fill it), and rebuild
the path from what is left (marketingskills, *Minimum path to value*: inventory, remove,
reconstruct).

| Step | Screen | What the user sees | What they must know | Friction |
|---|---|---|---|---|
| 1 | Setup wizard, step 1 of 6 | "Language" | Nothing: the OS already says French | Asked what the system knows |
| 2 | Home, empty | "No projects yet" | Where to start | No action on the screen |

Time the walk once, with a stopwatch or the capture timestamps: seconds and clicks from launch to
the result, before and after. Code-only: read the first-run branches (empty lists, setup gates,
permission requests, downloads) and say so; the time is then `Not verified`.

## 5. Rules

- **The first screen is the workspace.** After launch, a new user lands in the product itself,
  never in a settings carousel. Setup that is not needed for the first result waits for the moment
  of use (Apple HIG, *Onboarding*: postpone nonessential setup, start with reasonable defaults).
- **The empty screen is the onboarding.** It says why it is empty and gives the next action, in
  place (`references/states.md`, Empty). A sample or a template sits next to that action when the
  product has one.
- **Detect, do not ask.** Language, theme, region, text size and units come from the system. Asking for one the system already gives is a finding.
- **Defaults work.** A setting the user must change before the first result is a finding. A
  question whose answer the next screen visibly uses (§3) is not one.
- **Dependencies install themselves.** A runtime, an encoder or a model the product needs ships in
  the installer or downloads in the background, while the product stays usable. The user never
  installs, picks or locates one, and never sees its package name.
- **What it does, not what it is.** No library, format, model or path name on a first-run
  screen (ONNX, whisper.cpp, SAM 2.1, `/Users/…/Library`). Name the capability: « Transcription :
  prête », « Transcription : téléchargement, 40 % ». Technical detail goes behind a « Détails »
  disclosure.
- **One state per capability.** Each capability shows one state from one source of truth: ready,
  downloading, unavailable with the reason. "Installed" next to "no model found" for the same
  capability is a P1.
- **One onboarding.** A setup wizard next to a checklist, or a wizard next to a tour that
  starts at launch, is two onboardings. Keep one path: the workspace, its empty states and the
  checklist of §6. A tour the user asked for (§8) runs instead of the checklist's hints, never
  next to them.
- **Ask for nothing you will not use.** Permissions, sign-in and settings are asked at the moment
  a feature needs them, with one line of why (`references/states.md`, Permission denied). A
  question that shapes the result (§3) is the exception, and the next screen has to show that it
  did.
- **Hints at the point of use.** One hint, next to what it explains, shown once, dismissed for
  good. Never more than one hint or vignette on a screen, the checklist itself
  not counted.
- **Progress when there are steps.** "Step 2 of 3", with a way back and a way to skip what can
  be skipped. Continue and skip respond before the entrance animation ends.
- **Returning users** never see first-use content again; a "What's new" goes in release notes
  (`references/copy-pages.md` §5), not in a modal on launch. "Seen" and "dismissed" are stored per
  account and per onboarding version, per device where there is no account: a new version may
  show its new steps once, an old hint never comes back.
- **An exit, then the next action.** When the first result is reached or the user leaves the
  path, the screen says what to do next in the product's words. Never a dead end, never "You're
  all set!" alone.
- **Words.** The product's own words (`### Words we use` in `DESIGN.md`), addressing the user in
  the form that file sets (`tu`/`vous`, `du`/`Sie`, or no pronoun where the language drops it), no
  "Welcome aboard!", no promises the first screen cannot keep, none of the sentences of
  `references/copy-app.md`, *Sentences that say nothing*.

## 6. The getting-started checklist

When the first result needs 2 or more key actions, the workspace carries a « Premiers pas »
checklist instead of a tour.

- The key actions of §1, 2 to 4 items, in the order that reaches the result fastest, the quickest
  win first. Each item is a verb and an object (« Couper un clip »).
- An item is checked when the product **detects the action done**, never when the user reads
  something. Work already done before the list opened counts as done.
- Progress shown (« 2 sur 4 »). Closing it is one click and is remembered; it reopens from the
  Help or Settings screen.
- Clicking an item takes the user to the place where the action happens, with one hint or one
  vignette (§7) there, within the one-per-screen limit of §5.
- When the last item is checked, one line names the result and the next useful action; then the
  list goes away.

## 7. Vignettes: show the gesture

A key action that is a gesture (drag a clip to the timeline, trim an edge, pinch to zoom) gets a
short animated vignette next to its checklist item, empty state or hint. Two ways to build it:

| Way | When | Built with |
|---|---|---|
| A rendered loop | The screen around the action changes rarely | netsu-peccable's UI film case (site cards and loops), at the size the vignette is shown, exported as a muted MP4 bundled with the app |
| A live demo in the real UI | The screen changes often, or the action is on a real component already on screen | The real component, with a ghost cursor or a pulse acting on it, from `references/motion.md` |

Rules for both:

- One vignette, one action, the one of its step; 3 to 5 s, looping, muted.
- It shows the product's real interface, its real words and its real data or sample, never a
  drawing of another app.
- The step's text stays next to it: the vignette illustrates the sentence, it never replaces it.
- A pause control, and none of it plays when the OS reduce-motion setting is on: a still frame of
  the payoff shows instead.
- A rendered vignette that no longer matches the screen is a P2: re-render it in the change that
  alters the screen, or use the live way.

## 8. A tour, only when the user asks

A tour starts from a button the user presses (« Visite guidée » on the Help or Settings screen, or a link in
the checklist), never on its own at launch: evidence first, then a tour (marketingskills, *Tooltips and guided
tours*). An offer to start one shown at launch (« Visiter » / « Plus tard ») counts as a tour that
starts by itself.

- 3 to 5 steps, each one a key action of §1 the user performs; the step advances when the product
  detects the action, not on « Suivant ».
- The product stays usable behind it: no full-screen overlay that blocks taps.
- Skippable at every step, a step skippable when no later step depends on it.
- The last step has « Terminer » and a close control. It replays from the Help or Settings screen and never
  starts again by itself.

## 9. Paid features

A locked feature shows a « Pro » badge where it lives. The offer opens when the user clicks the
locked feature, never in the middle of a key action of §1, and never before the first result is
reached. Once it is, the checklist may carry one Pro item last (« Essayer le masque intelligent ·
Pro »), which follows §6 like the others. Apple HIG, *Onboarding*: let people experience the app
before prompting for purchases (read 2026-12-14).

## 10. Measuring the path

Propose, never add: an event per key action of §1 and per checklist item, so the path can be read
as a funnel (launches, each key action, the result) with the time from launch to the result. The
events stay on the device unless the user opts in, with two equal buttons and nothing pre-checked.
Write the proposal in the report and add nothing until the user says yes; `netsu-implement` builds
it then.

## 11. Build

1. Fix the empty states and the first action before adding anything.
2. Remove or defer every setup screen that fails §3 and §5.
3. Add a sample or template only when it is built from the product's own shipped content or
   template. An invented demo project is not one.
4. Add the checklist (§6), then the vignettes (§7), then hints, one per screen.
5. Strings through `references/copy-app.md`, in every UI language.

## 12. Report and proof

```markdown
## Onboarding: <product>

First result: <one sentence> (hypothesis | measured)
Key actions: import → place on timeline → cut → export
Launch to result: 14 min, 63 clicks → 3 min, 11 clicks
Steps before: 9 · after: 4 (reported, not a goal)

| Step | Before | After |
|---|---|---|
| 1 | Setup wizard, 6 screens | Workspace, transcription model downloading in the background |
| 2 | Empty home with no action | "No projects yet. Drop a folder to start." [Import] |
```

Findings use the scale and cap of `SKILL.md`, one row each (where with `path:line`, what,
fix, severity): a setting required before the first result, a dependency the user must
install, a contradictory state or a first screen that is a wizard is `P1`; a screen that fails §3, a technical name on a first-run screen,
a tour that starts by itself, or a single-choice question where several answers are true is
`P2`. "Before: none" where the product had no flow at all.

Proof: the path walked once from a fresh state (app data cleared or a fresh install), timed, with a
capture of each screen and of each vignette's payoff frame, and for every question asked, the
later screen that uses the answer; or "code-only" and the branches read.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| A settings carousel before the first screen | The workspace, with defaults and detection |
| "Installed: whisper.cpp" next to "No transcription model" | « Transcription : téléchargement, 40 % » |
| A carousel of features before the first screen | Questions the product uses, or nothing |
| A tour that opens at launch and shows panels | A checklist of key actions, checked when done |
| A tour step that says "This is the timeline" [Next] | "Drag the clip onto the timeline", advancing when it is dropped |
| A last tour step with only « Précédent » | « Terminer », and a replay in the Help or Settings screen |
| A vignette of a drawn, generic app | The real screen, one action, 3 to 5 s, paused under reduced motion |
| A Pro upsell modal at first launch | A badge, and the offer on click, after the first result |
| Analytics added to measure the funnel | The events proposed in the report, added once the user agrees |
| Cutting screens to hit a number | Cutting the screens that fail §3's test |
| Every permission asked at first launch | Asked when the feature needs it |
| "You're all set! 🎉" | The next action, in the product's words |
| A fake demo project | A sample from the product's own content, or none |
