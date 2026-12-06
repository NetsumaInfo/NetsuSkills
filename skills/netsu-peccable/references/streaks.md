# Streaks, habits and coming back

Load this when the request is about getting people to return: a streak, a daily goal, a badge, a
level, a progress grid, a reminder, "make it addictive", "make people come back tomorrow". It owns
the mechanic. `references/onboarding.md` owns the first run; `references/delight.md` owns a single
pleasant moment; `references/states.md` owns what the broken-streak screen says. A phone or tablet app — React Native, Expo, Compose, SwiftUI, UIKit — is `netsu-mobile-ui`, which has its own copy of this file.

## 0. Frame

| | |
|---|---|
| Changes | Builds one return mechanic and the screens that show it |
| Never changes | The product's pricing; which channel a notification uses; any data beyond the counter, the last-active date and the grace state the mechanic needs |
| Asks first | What the user comes to do, and how the product knows they did it. Without an answer, stop — a counter with nothing behind it is the anti-pattern below |
| Stops when | §1's case, §2's lever, §3's minimum action, §4's grace rule and §6's measure are written, and the broken-streak screen exists |
| Returns | The mechanic as a spec, the strings, and the run of §8 |

## 1. Does a streak earn its place

Only when use on most days of the week is what makes the product work — a language, an instrument,
a log, a habit the user came for. A product used less often than that by design does not get a
streak, even when asked for one: build a record of what the user has done instead, and say so in
the report. Say which case it is before writing anything.

## 2. Pick one lever

| Lever | What it uses | Cost |
|---|---|---|
| Loss | The counter is something to lose. A loss weighs about twice a gain of the same size (Tversky & Kahneman, *J. Risk and Uncertainty* 5, 1992; later meta-analyses dispute the size) | Works fast, burns out, and the user blames the product when it breaks |
| Optimism | The counter is a promise the user made themself. Duolingo replaced a `Continue` button with a commitment phrase and retention rose (Lenny's Newsletter interview with Duolingo's streak lead, 2024-12-15; no figure published) | Slower, lasts |
| Attachment | A character that notices. Bandai shipped over 100 million Tamagotchi (Bandai, reported 2025-09-02) on nothing else | Needs a real character, not a mascot sticker |
| Visible pattern | A row of filled cells; an unfinished task stays in mind (Zeigarnik, *Psychologische Forschung* 9, 1927) | Cheapest to build, weakest alone |

One lever, named in the report. Two at once read as pressure. Pick it from the product, not by
taste: loss only where the user already counts this themself; optimism where they state a goal;
attachment only where a character already exists and has a voice; the visible pattern of §5 is the
base under whichever one is chosen, not a fifth choice.

## 3. Make the action minimum

The action that keeps the streak is the smallest unit of real use, not the day's whole goal.
Duolingo moved from "finish your daily goal" to "one lesson", and learners on a streak of 7 days or
more rose by over 40 % (Duolingo blog, 2020-11-19). Show the fuller goal separately, as a target,
never as the condition.

## 4. Build the grace in from the start

A streak with no way back punishes one bad day, and one bad day is not what breaks a habit: over 96
participants, automaticity took a mean of 66 days and a single missed day barely mattered (Lally et
al., *Eur. J. Social Psych.* 40(6), 2010).

- One grace rule, stated in the report as kind, count and duration — a freeze, a repair or a pause
  — available before it is needed and free. Letting learners hold two streak freezes at a time
  raised daily active learners 0.38 % (Duolingo blog, 2022-01-31 — the company's own figure, never
  independently checked).
- Apple's rings can be paused for up to 90 days without losing the award streak (watchOS 11, 2024).
- Never sell the only way back: a repair behind a paywall turns the mechanic into a fine. Anything
  the product sells around the mechanic is cosmetic.
- The broken-streak screen says what is kept — everything learned, every entry written — and offers
  the smallest action, not the lost number in large type.

## 5. Show the progress, then vary it

A grid, a chain or a calendar, one cell per period, with the gap visible. Its own name, if the
product has one worth saying out loud: rings closed, squares, a score out of 100. A measure that
enters the user's vocabulary is worth more than a chart of it.

The signal carries the loop, and prediction is what fires — dopamine neurons respond to the cue
that predicts a reward, not only to the reward (Schultz, Dayan & Montague, *Science* 275, 1997).
So a reward that is identical every day stops working: keep one element unpredictable (which
celebration, which milestone, which message), and keep the rest fixed.

## 6. The honest check

Published evidence says streaks bring people back; it does not say they build the habit. Measure
one thing the product exists for — words learned, sessions logged, entries kept — alongside
returns, and write both in the report. When returns rise while that measure falls, the counter is
working against the product: take its prominence away — off the home screen, out of the
notification — and say so in the report. GitHub removed streak counters from profiles in 2016 so
people would look at their work instead (GitHub blog, 2016-05-19).

## 7. Reminders

One a day at most, at the hour the user set — and none at all when they set none. The countdown
and the guilt-trip notification are the loss lever applied outside the product, where the user
cannot answer; they cost uninstalls. Nothing in this file authorises a notification the user did
not opt into.

## 8. Report and proof

```markdown
## Streak: <product>

Lever: optimism · Minimum action: one entry · Grace: 2 freezes, held in advance, free
Measure behind it: entries kept per week

| Screen | Shows | Says |
|---|---|---|
| Home | 12-cell row, today empty | "11 days. One entry keeps it." |
| Broken | The row, restarting | "Your 40 entries are still here. Start a new row?" |
```

Proof: a run where the streak is broken on purpose, then recovered by the grace rule of §4, with a
capture of each screen and the counter read back from storage afterwards. If the app cannot be run
or storage cannot be read, write `Not verified` and name which of the two is missing.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| A counter on a product nobody uses daily | A record of what the user has done |
| The day's whole goal to keep the streak | The smallest real unit |
| No way back | A freeze or repair, free, available before it is needed |
| The repair sold in the paywall | Sold extras elsewhere, never the only way back |
| An angry mascot and a countdown at 23:00 | One reminder, at the user's hour |
| The lost number in large type | What is kept, and the smallest next action |
| Loss and optimism and attachment at once | One lever, named |
| Returns as the only metric | Returns and one measure of real progress |
