# Roast: walk the app as a new user

Install and use the product the way a new user does, from a fresh state to the first result, and
report everything that slows them down: setup, words, icons, findability, text. Load this when the
user asks to roast the app, test it as a new user, check the first-run experience end to end, or
find why people do not get it. One screen's critique is `references/review-ui.md`; designing the
first-run path is `references/onboarding.md`.

## 0. Frame

| | |
|---|---|
| Changes | Nothing. The walk and the report. Fixes only when asked, through the case file that owns them |
| Never changes | The code, the user's data, an account's settings. No purchase, no message sent, no deletion during the walk. One exception: the test app's data cleared on a test device or emulator (§1), agreed at the start |
| Asks first | Whether the agent may run the app (`AGENTS.md`, `CLAUDE.md`), which build, how to reach a fresh state (§1), the first result when `## Product` does not state it, and the 3 leaders when it names none, all in one message |
| Stops when | Every step of §3 is done or blocked, and the report of §7 is written |
| Returns | The report of §7, its captures and its interaction log. With no `DESIGN.md`, `references/setup.md` runs report-only: its draft goes at the end of the report, nothing is written |

Method ideas from jezweb's `ux-audit` and `onboarding-ux` skills and impeccable's
`critique-rubric.md` (read 2026-12-14), reworded.

## 1. Before the walk

Write these down first, so the walk tests them instead of discovering them:

```text
First result: <onboarding.md §1, one sentence>
Key actions: <2 to 4, in order>
Core tasks after it: 1. <verb + object>  2. ...  3. ...
Category leaders: <3 products the users already know, conventions.md §1>
Fresh state: <fresh install | app data cleared>, <device or emulator, OS version>
```

The fresh state is real: a fresh install on a test device or emulator, or the app's data cleared
there (`adb shell pm clear <package>` on an emulator; on iOS, delete and reinstall the
development build). Never on the user's own phone without asking. A walk on the developer's own
profile is not a new-user walk: say so and mark the onboarding checks `Not verified`.

## 2. Two people, one walk

Walk once, and judge every step as both:

| Person | Knows | Red flags for them |
|---|---|---|
| The trade expert, new to this product | The leaders' words, shortcuts and layout | A renamed concept, a missing standard shortcut, Export hidden, a command in an unusual menu, a tour that cannot be skipped |
| The first-timer | Nothing about the trade's tools | A technical name, an icon with no word, an empty screen with no action, no sign that an action worked, no next step |

## 3. The walk

Log every step as you go, one line each; the log is the proof:

```text
| # | Action | Seen | Capture | Time |
| 1 | Launch after install | Setup wizard, "Langue", 1 of 6 | <scratch>/roast-01.png | 0:04 |
```

1. **Launch.** From the fresh state. Time starts here.
2. **Ten seconds.** On the first screen, before any click, write what the product is for and where
   to start. Judge only from what the screen shows: when you cannot state both
   without `## Product` or the code, it is a finding.
3. **Reach the first result** through the key actions, as a user would: no reading the code to find
   the way. Every place you hesitate, guess or search is a step in the log.
4. **Tap every control** on the path once. A control that does nothing visible (no change, no
   message, no request) is a finding.
5. **Do the core tasks** after the first result, using the gestures and navigation the leaders
   use; on a simulator, feel (scroll, haptics, frame rate) is `Not verified`.
6. **Leave and come back.** Swipe the app away and relaunch: first-use content must not return; the last project
   must open or be one click away.

Stop the clock at the first result. Stop the app and every process the walk started before writing
the report, and say so.

## 4. Checks on what the walk showed

Each one points to the file that owns the rule; a failure is a finding with that file as its Rule:

| Check | Owner |
|---|---|
| Wizard before the workspace, asked what the system knows, a dependency to install, a technical name, a contradictory state, two onboardings, a tour that starts by itself, no next step | `references/onboarding.md` §5 to §9 |
| A word or a glyph the leaders say or draw otherwise; a menu item longer than 3 words | `references/conventions.md` |
| No visible main output action, a sheet with no visible close, back that does not leave it, a gesture unlike the platform's | `references/review-ui.md` §5, Findability |
| A sentence that says nothing, an error with no fix, a word outside `### Words we use` | `references/copy-app.md` |
| A missing empty, loading or error state | `references/states.md` |
| An icon on the wrong side, or a group half with icons | `references/icon-placement.md` |

A finding takes the severity its owner file gives; where it gives none, P2. A word or glyph the
market says otherwise is a P3 question, as `references/conventions.md` sets.

## 5. The five support questions

After the walk, write the five questions this new user would send to support, most blocking first
(« Où est le bouton pour exporter ? », « C'est quoi la détection de la langue ? »). For each, write
where the product answers it on screen, "out of reach" (the answer exists behind a step the user
cannot get to) or "nowhere". Each "out of reach" or "nowhere" is a finding: P1 when it
blocks the first result or a core task, P2 otherwise.

## 6. Evidence and verdict

- Every finding carries: the steps to reproduce (log numbers), what was seen, what was expected,
  its capture (or the timestamp in a recording of the walk), the smallest fix, and the code location as `path:line` when found, else
  `code: Not verified`.
- "Consider improving X" is not a finding: where, what, the fix.
- **Verdict gate.** The verdict is `Incomplete` when nobody walked the app (the agent, or the user in
  a recording they supplied), the state was not fresh, a step of §3 was skipped, or a finding has
  neither a capture nor a timestamp. An `Incomplete` roast lists what is
  missing and gives no other verdict.
- Otherwise one line: whether a new user reaches the first result alone, and the biggest reason
  they would not.

## 7. Report

Severity, ranking and the 15-finding cap are in `SKILL.md`. Write it in the user's language.

```markdown
## Roast: <product>, <build>

Fresh state: fresh install, Pixel 7 emulator | Walk: 23 steps, launch to first result 14 min, 63 clicks
Verdict: <one line, or `Incomplete`: what is missing>

### Keep
- <a specific strength, with where it is>

### Findings
| Where | Seen → expected | Fix | Rule | Severity |
|---|---|---|---|---|
| Setup carousel, screen 1 (`roast-01.png`, `app/onboarding/Language.tsx:12`) | Asks the language → detected from the OS | Remove the step | `onboarding.md` §5 | P1 |
| Editor screen (`roast-09.png`, code: Not verified) | Export only in the "more" menu → visible button | Add [Exporter] to the top bar | `review-ui.md` Findability | P1 |

### Support questions
| Question | Answered on screen |
|---|---|
| Où est le bouton pour exporter ? | Nowhere |

### Proposed events
<the key-action events of onboarding.md §10, proposed, not added>

### Interaction log
<the log of §3, one line per step>

### Since the last roast
| Finding | Fixed / partly / still open / not checked |

### Not observed
- <steps, states or platforms not walked, and why>
```

"Since the last roast" appears only when a previous report is given; the earlier findings are
re-walked, never copied as fixed.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| A roast written from reading the code | The app walked from a fresh state, every step captured |
| Walking on an install already set up | A fresh install or cleared app data |
| "The onboarding could be smoother" | Step 4 of the log, what was seen, what was expected, the fix |
| A verdict when half the walk was skipped | `Incomplete`, and what is missing |
| Adding analytics to measure the walk | The events proposed in the report |
| A score out of 40 | One verdict line and the findings table |
| Only problems | Two or three things to keep |
| The dev server left running after the report | Stopped, and said so |
