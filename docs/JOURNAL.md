# Test journal

One entry per merged skill. Evidence that the three tests in rule 11 passed.

| Date | Skill | Trigger | Non-trigger | Execution | Notes |
|---|---|---|---|---|---|
| 2026-09-15 | `netsu-readme` | 9/9 | 10/10 | slop audit over 15 real repositories | two defects found by the tests and fixed before merge |
| 2026-09-16 | `netsu-implement` | 9/9 | 10/10 | NetsuRush, upscale target resolution | the run exposed a real defect: it stopped mid-implementation to ask |
| 2026-09-16 | `netsu-implement` | — | — | NetsuRush, preview optimisation in the Adobe panel | questions stayed up front; review found a pre-existing blocker, then a flaw in its own fix |
| 2026-09-16 | `netsu-peccable` | 13/13 (rerun: 22/22 routed) | 12/12 | NetsuRush copy and UI reviews (read-only), a new screen built and rendered | three blind runs found 10 scanner bugs and 12 instruction defects, all fixed; lexicons for six languages |
| 2026-09-17 | `netsu-peccable` | — | — | report-only reviews of five real projects in up to six languages | coverage audit of 20 design skills; catalog checks added; two reviews said not validated, all findings fixed |
| 2026-09-17 | `netsu-peccable` | 17/17 (re-test 10/10) | 7/7 | not run yet on a project | sixteen framed children for impeccable's and Krehel's requests; one review said not validated, all fixed |
| 2026-09-17 | `netsu-peccable` | — | — | NetsuRush, five framed requests, report-only and code-only | the frames held; the run found raw i18n keys on screen that the scan missed; 12 defects fixed, three scanner checks added |
| 2026-10-07 | `netsu-icon-motion` | 10/10 | 11/11 | NetsuIcon, eight still icons of one pack animated by an agent that had only the skill | the blind run reported 18 defects in the skill and in the tool's guide, all fixed; the fixed text has not been run blind again |
| 2026-10-07 | `netsu-icon-motion` | — | — | NetsuIcon, two packs, sixteen icons, a hover and a click each, by two agents that had only the skill | the skill now asks for two reactions; the two blind runs reported 24 more defects, all fixed; three icons were retouched by hand afterwards |
| 2026-10-07 | `netsu-icon-motion` | not run | not run | not run | third rewrite, after the user saw the result: types (action, switch, state), phases of a press, named props, lines that run; **untested**, by decision, until NetsuIcon's switches have been tried |
| 2026-10-07 | `netsu-icon-motion` | not run | not run | NetsuIcon, the same two packs redone by two agents that had only the third rewrite | two switches that stay, a sheet of paper for the bin, wind that runs; 24 more defects reported, all fixed; an envelope and a larger sheet added by hand; the description is still unrouted |
| 2026-10-07 | `netsu-icon-motion` | not run | not run | NetsuIcon, an expressive manner added to the same sixteen icons by two agents that had only the trimmed skill | 33 and 34 tool calls for eight icons, against 39 to 76 before; 20 more defects reported, all fixed; the description, which gained "subtler or more expressive", is still unrouted |
| 2026-10-07 | `netsu-icon-motion` | not run | not run | NetsuIcon, the same sixteen icons reviewed by two agents that had only the fifth rewrite: say how the thing works, keep the clips that follow it, rewrite the others | 5 icons kept, 11 retouched; 26 and 32 tool calls for eight icons; 46 defects reported, fixed in the text except three; seven of the rewritten clips had followed their verb row to the letter, so the rows were wrong; the description is still unrouted |
| 2026-10-31 | `netsu-peccable` | unchanged | unchanged | not run | the P0–P3 scale and a 15-finding cap moved into the parent, where three children had each redefined the scale; **untested** |
| 2026-10-31 | `netsu-implement` | unchanged | unchanged | not run | both verdict scales named in the parent, `argument-hint` added; **untested** |
| 2026-10-31 | `netsu-memory-audit` | unchanged | unchanged | not run | the verdict scale moved out of `references/evidence.md` into the parent; **untested** |
| 2026-12-06 | `netsu-mobile-ui` | 10/10 | 8/8 | not run on a screen | renamed from `netsu-rush-mobile-ui` and generalised; the critique found both skills claiming mobile web |
| 2026-12-06 | `netsu-peccable` | 10/10 | 8/8 | not run on a screen | mobile cases handed to `netsu-mobile-ui`; `premium.md`, `dashboard.md`, `streaks.md` added; the vendor-component rule and its two scanner checks |
| 2026-12-06 | `netsu-implement` | 5/5 | 7/7 | a real defect in `netsu-agents-md/scripts/check.mjs`, before and after | 807 lines to 266: `review.md`, `verify.md`, `fast.md` and `full.md` cut, the Opus 5 guide forbidding what `review.md` ordered; a decision discipline replaces the reversible default; 16 of 17 critique issues taken |
| 2026-12-06 | `netsu-agents-md` | 4/4 | 2/2 | `scripts/check.mjs` on two real instruction files | new skill, writes the file while `netsu-memory-audit` keeps the audit; beat `agents-md` and `create-agentsmd` on routing; the run found two defects in its own script |
| 2026-12-06 | `netsu-mobile-ui` | unchanged | unchanged | not run: no device here | `performance.md` rewritten for native from Android, Apple, React Native and Compose primary pages; 46 lines of desktop and web residue cleared out of 11 children; **untested on a device** |
| 2026-12-10 | `netsu-icon-draw` | 5/5 | 9/9 | NetsuIcon, `archive` and `forward` added to a copy of a mail pack by an agent that had only the skill | new skill, ideas from Jaksenc/icon-design (MIT), nothing copied; two critique passes (12 and 12 issues, fixed); the run on the final text found 3 small gaps, left open |
| 2026-12-10 | `netsu-icon-motion` | routed in the same set | — | not run | the description names `netsu-icon-draw` for drawing; nothing else changed |
| 2026-12-10 | `netsu-app-icon` | routed in the same set | — | not run | the description names `netsu-icon-draw` for interface icons; nothing else changed |
| 2026-12-10 | `netsu-peccable` | unchanged | unchanged | not run | from Leonxlnx/taste-skill 2.5.1 (MIT, ~20 reference files read), ideas reworded, nothing copied: three resources added (`voice-registers.md`, `page-sections.md`, `starters.md`) and wired from setup, new-ui, copy-pages, review-copy; three dated rows in `ai-look.md`; a page budget in `performance.md` §7; WebGL checks in `effects.md`; 5 lexicon rows in `words-en.md`; a default-cast row in `copy-pages.md`. Its hard bans are written as strong advice a `## Look` reason can override, matching `ai-look.md`; pairings and palettes that hit an `ai-look.md` row left out. Critique pass: see below
| 2026-12-10 | `netsu-mobile-ui` | unchanged | unchanged | not run | same source: `voice-registers.md` (same file), the scrim row in `ai-look.md`, the lexicon rows, the default-cast row and the checkable fact in `copy-pages.md`; page sections, starters, web budgets and effects stay web-only |
| 2026-12-10 | `netsu-peccable` | unchanged | unchanged | one blind run on a scattered-icons screen (16 icons, 7 sizes): 13 findings, fixed screen keeps 6 icons at 16 px | new resource `icon-placement.md` (which elements get an icon, which side, groups all-or-none, toolbars, the icon table), from Apple HIG, NN/g, Carbon, Atlassian, Fluent 2, Material, ONS; wired from new-ui, components, details, review-ui and the `DESIGN.md` template |
| 2026-12-13 | `netsu-peccable`, `netsu-mobile-ui` | see below | unchanged | **NOT PROVEN**: no film rendered with the new rules | ui-motion V2.0 brought in: 30 fps default, §1b text in its box, springs, drawn iPhone sizes, new resource `ui-film-scenes.md`; a film of a phone app now routes to netsu-peccable (gap of 2026-12-12 closed) |
| 2026-12-12 | `netsu-peccable` | 3/3 (demo video, looping UI card, Remotion film) | 5/5 | **NOT PROVEN**: no film built and rendered with the case; its ffmpeg checks run on a test clip | new case `ui-film.md` (product video, launch film, looping UI card) and resource `ui-film-directing.md`, template `assets/SHOTS.md`; ideas from @norwell_tw's ui-motion skill (no licence in the archive: reworded, kit and scripts not copied, its scripts replaced by ffmpeg commands). Description trimmed to fit (1002 chars). Critique: see below |
| 2026-12-10 | `netsu-mobile-ui` | unchanged | unchanged | not run | same `icon-placement.md` and the same wiring |
| 2026-12-13 | `netsu-implement` | 3/3 (NaN receipt, flaky CI test, crash on save) | 2/2 (explain-only → none, keep-behaviour cleanup → netsu-refactor) | a planted bug in a scratch Node project (`Total: NaN EUR`, origin one file upstream): reproduced, test seen red, fixed at the origin, real mutation run | from obra/superpowers (MIT, commit 522986d): two resources `bugfix.md` (from systematic-debugging, root-cause-tracing, condition-based-waiting) and `tests.md` (from test-driven-development, writing-good-tests), wired from Before the first edit; third failed hypothesis is a second mid-run stop; four anti-patterns; `--plan` steps name files and checks. Description 806 chars (over 500 aim since before). Critique: see below |
| 2026-12-16 | `netsu-peccable` | unchanged (no description edited) | unchanged | `shoot.mjs` run on 3 test pages: a broken one (5 blocking items per view, exit 1), a clean one (exit 0), one with `overflow-x: clip` and an inert menu (exit 0 after the fix); **NOT PROVEN**: the two new resources not followed on a real page | new script `shoot.mjs` (ported from MotionSites' `shoot.py`, MIT), resources `landing-build.md` and `click-feedback.md`, fix loop in `new-ui.md` §7, platform lines (field-sizing, base-select, animation-timeline, speculation rules, WCAG 2.2 = ISO), a library table in `effects.md`. Critique: see below |
| 2026-12-17 | `netsu-refactor` | 4/4 (900-line file, import cycle, what first, no new cycle) | 5/5 (CSV button, wrong total, diagram, prettier component, PR bug review) | `analyze.mjs` on this repo: `before` 27 findings exit 1, `after --new-only` comparable with no new finding exit 0, `task` returns the task JSON; `--language py` kept by `after` after the fix. **NOT PROVEN**: no full refactor run on a real finding | first commit of the skill; two critique passes, see below |
| 2026-12-27 | `netsu-peccable` | unchanged | unchanged | the §3 rules built from the text in a 240-frame test page, Chrome, desktop, phone and reduced motion: 16 decoded frames at most, same picture down and up | `scroll-stage.md`: decoded window, follow, words on the film, from a shared zip with no licence, reworded; critique pass by a fresh agent, 8 issues, fixed; **not** run on a real project page |
| 2026-12-30 | `netsu-peccable` | unchanged (no description edited) | unchanged | one blind run on a piano tuner's screen, report only: expected, drawn and free rows, the drawn one kept five of six axes | one direction of a new interface starts from a draw (`scripts/draw.mjs`); method from mankidev/antialgorithm (MIT), nothing copied. **NOT PROVEN**: no screen built from a drawn row. See below |

---

## `netsu-readme` — 2026-09-15

### Trigger and non-trigger

Method: a subagent was shown **only** the descriptions of six installed skills — `netsu-readme`,
`readme-i18n`, `deslop`, `copy-editing`, `writing-shape`, `find-docs` — with no skill body, and
asked which fires for each sentence. It was told to mark a pick MARGINAL when it was reachable
only by inference rather than by matching the description's own words.

First run, against the original description: 7/7 trigger, 8/8 non-trigger, but two real defects.

- `set up my github profile page` fired only by inference. The description said "for a GitHub
  profile", grammatically subordinate to "README", and the sentence contained neither the word
  README nor any listed verb.
- Translation was absent from the exclusion list, leaving `netsu-readme` and `readme-i18n`
  contending for "update the localized README variants".
- The description also spent budget on procedure — "Explores the repository first, asks only what
  it cannot read, agrees a plan, then writes" — which contributes nothing to selection. Rule 4:
  the description exists to decide yes or no. Moved to the body.

Second run, after rewriting the description: **9/9 trigger, 10/10 non-trigger, 0 undecidable.**
Four cases marked marginal, none of them a wrong pick:

| Case | Why marginal |
|---|---|
| `j'ai besoin d'un README pour ce repo` | Fires on semantics; only "README" matches literally. Non-English phrasing is an untested assumption, not designed behaviour |
| `document the API endpoints` | Correctly excluded, but `find-docs` retrieves documentation rather than authoring it — a near-miss, not a match |
| `write a blog post about the project` | `writing-shape`'s description is too terse to arbitrate cleanly |
| `remove the AI slop from my repo` | Names neither code nor README. `deslop` wins on default scope, but a greedy dispatcher could co-fire |

Verb list widened afterwards to cover "clean up", "shorten" and "add a section", which the second
run showed were reachable only through "improve".

### Execution

Run against 15 real repositories on the reference machine, French and English, exercising
`voice.md` end to end. Two defects surfaced that no amount of review had caught:

**1. The spaced em-dash check fired on every French README.** NetsuRush 12 occurrences in 1,350
words, Netsuspeech 18 in 1,461 — all above the threshold, all correct French typography, which
sets dashes spaced by rule. The marker was measured on English text and the skill applied it
blind. Fixed: the rule is now scoped to English, and §5 requires checking the document language
before running any typographic check.

**2. Every `grep -P` in the skill failed silently.** Git Bash on Windows ships a grep built
without PCRE. `-P` returns nothing and exits clean, so the check *looks* like it passed. Every
pattern was rewritten without `-P`, using `LC_ALL=C` with `[^ -~]` to catch non-ASCII, and
verified to produce the same counts as a reference implementation. Rule 10, portability.

**3. A true positive, and the reason the skill exists.** The context-leak grep found a third
party's full name, Twitter handle and Gmail address in the README of a **public** repository —
left over from a copied template and never replaced, alongside two further template remnants.
Neither the author nor any reviewer had noticed it. Filed as separate work.

Detection results across the corpus, for reference:

| Signal | Result |
|---|---|
| Emoji-led headings | 2 of 15 READMEs, at 15/28 and 17/39 headings — the clearest generated-output signature in the set |
| Tier-A vocabulary | Near zero. 0 or 1 hit in 13 of 15 files |
| Context leak | 1 true positive, 1 false positive (a French sentence containing a path-like string) |

The near-zero vocabulary score against a strong emoji-heading score is worth recording: on this
corpus the structural markers carried the signal and the word list did not. Consistent with the
finding in `voice.md` that lexical tells decay while structure persists.

### Merge checklist

Passed, after one fix: `references/sections.md` was referenced from `project.md` but not from the
parent, which rule 1 forbids. The parent now names it as a resource rather than an entry point,
and rule 1 was extended to define that distinction — umbrella children come in two kinds and the
parent must say which.

---

## `netsu-implement` — 2026-09-15

Merged from two installed skills the author uses by hand: `apex` (adaptive, 17 steps, 909 lines)
and `oneshot` (narrow, 40 lines). Both carry `disable-model-invocation: true`, so neither can
ever fire on its own — which is the whole reason a replacement was worth writing.

### What upstream had already decided

`Melvynx/aiblueprint`, checked at commit of 2026-09-10. On 2026-09-06 it landed
`chore(skills): slim catalog to Apex style`: `apex/SKILL.md` went from **124 lines to 28**, and
all seventeen files under `steps/` are byte-identical to the copy installed here. Only the entry
file was cut. Independent arrival at rule 2 — the parent routes, the depth lives below.

`oneshot` is no longer in the public catalog at all. It moved to the paid bundle and was
redefined there as a *fixed* sequence, positioned by its own documentation as the alternative to
`apex` rather than its companion: adaptive checkpoints on one side, a fixed order on the other.
The copy installed here predates that and describes something else again.

So the two skills being merged were never designed to compose. The merge is a gate, not a union:
step 0 classifies the request and picks a path.

### Trigger and non-trigger

Method as for `netsu-readme`: a subagent was shown **only** the descriptions of eleven skills —
`netsu-implement`, `netsu-readme`, `systematic-debugging`, `requesting-code-review`,
`test-driven-development`, `writing-plans`, `executing-plans`, `commit`, `refactor`, `deslop`,
`improve` — with no bodies, and asked to route nineteen sentences. A pick reachable only by
inference had to be marked MARGINAL.

**9/9 trigger, 10/10 non-trigger, 0 marginal** on this skill's own picks. The single MARGINAL in
the run went to `writing-plans`, whose description never contains the word "plan".

Four genuine two-way contentions, all resolved by description wording rather than by luck:

| Sentence | Contender | What decided it |
|---|---|---|
| `fix the bug where the trim handle jumps back to zero` | `systematic-debugging` | A direct order to fix, not a request to investigate. The exclusion clause "without changing code" carries this |
| `can you make the export button actually export?` | `systematic-debugging` | The literal phrase "just make it work" is in the description |
| `here is the plan in plans/invite.md, execute it` | `executing-plans` | "hands over a plan, an issue or a task file to execute", almost verbatim |
| `one shot this: rename the upscale engine label` | `refactor` | "rename" is refactor's word, but "one shot this" is an exact string match |

Two exclusions were load-bearing: `review my code before I merge` and `open a PR for this branch`
both routed away, and the second to `NONE` rather than to a wrong pick.

Worth recording: `test-driven-development` describes itself as *"Use when implementing any
feature or bugfix, before writing implementation code"* — near-total lexical overlap with this
skill — and it was **never picked once**. Specificity beat generality on every sentence.

### Second pass — flags, and deciding the kind of check

Three gaps closed on review by the author.

**Flags.** The gate decides well, but there was no way to overrule it, and no way to say "plan
only". APEX's answer was twelve flag pairs, twenty-two tokens; nobody retains that. This skill
takes five concepts — `--fast` / `--full`, `--plan`, `--review` / `--no-review`, `--proof` /
`--no-proof`, `--resume <run-id>` — and says what happens without them. The two negative flags
are obeyed on high-risk work and named in the report as a skipped control, rather than being
quietly refused or quietly dropped.

**Validation did not choose anything.** The first draft said to read the package scripts and run
the relevant checks — which is what a model does anyway, so by rule 0 it earned no space.
Rewritten around two decisions it can actually get wrong: the **level** the acceptance criterion
demands (static, unit, integration, real run, read-back — and a weaker one never substitutes for
a stronger one required), and the **kind** keyed to what the diff touched. Fourteen rows, each
naming the check that proves it *and* the check that looks like proof and is not: a UI component
against a test that asserts on props without mounting; a race against one green run; a packaged
app against the development build; deleted code against a suite that still passes.

**Review did not choose either.** Now three ordered questions — what gets reviewed (the
uncommitted diff for this task, never `HEAD~1`), who reviews it (a cold re-read by the author on
low risk, named as such and not passed off as independent; one fresh context on medium; one per
lens on high), and what each lens hunts for, in failure classes rather than themes: an id from
the request used to fetch with no ownership check, a permission enforced in the UI but not the
handler, a column dropped in the same deploy as the code that stopped writing it, a listener
never removed.

### The flags broke the description, and the routing test caught it

Putting the flag tokens in the `description` so a bare `--fast` would fire looked free. It was
not. Re-running the blind routing test on the flag forms returned one severe bad pull:

> `--review this branch before I merge` → **netsu-implement**

The description listed `--review` as a trigger and, one sentence later, excluded *"reviewing or
debugging without changing code"*. A token match walked straight into the case the exclusion
clause exists to prevent — and the sentence is near-identical to `review my code before I merge`,
which routes correctly to `requesting-code-review`. A self-contradiction inside a single
description, not an edge case. `--proof check the upscale output` had a milder version of it.

The fix is a distinction worth keeping: **a flag belongs in the description only if it can carry
a request on its own.** `--resume <run-id>` and `--plan the notification system` have no other
words to fire on — without the token, the first matches nothing and the second goes to
`writing-plans`. `--review` and `--proof` never appear alone; they modify an implementation
request that already fires on `add`, `fix`, `implement`. So they stay in the flags table and come
out of the description, with the reason written next to them so nobody helpfully adds them back.

Re-run after the fix: **4/4 clean.** `--review this branch before I merge` routes to
`requesting-code-review`, `--resume <run-id>` and `--plan the notification system` to this skill,
both on literal token matches rather than inference.

Two residues, examined and left alone.

`--proof check the upscale output` now has no home at all — it routes to `systematic-debugging`
by inference, marked marginal. That is the correct outcome: a request to prove existing behaviour
is not a request to change code, and no installed skill owns it. The gap is in the skill set, not
in this description.

`--plan` overlaps `writing-plans` by name. No contradiction — nothing here excludes planning, and
a user typing `--plan` wants this skill's contract and task graph, which is what they get. On the
reference machine `writing-plans` carries `disable-model-invocation: true` and cannot fire at
all, so the contention is theoretical today. Kept, and recorded rather than quietly ignored.

One clarification the re-run produced. A token match fires the skill, but this description says
nothing about what resuming *means* — `20260915T204500Z-invite-flow` carries no signal of its
own. That is rule 4 working as intended: the description decides yes or no, and the body teaches
the mechanic. A description that explained resume would be spending always-loaded budget on
something only the body needs.

Worth noting what the test is actually good for. Both defects it has found on this skill were
invisible to reading: the first time a description that fired only by inference, this time a
description that contradicted itself four lines apart. Neither survives contact with a dispatcher
that sees nothing but descriptions.

Sizes after the pass: parent 79 of 100; children 69 / 168 / 72 / 109 of 300. Description 523
characters.

### Third pass — the diff itself, on 2026 numbers

The first two passes governed the plan and the checks. Neither governed what lands in the file,
and a correct plan produces a bad diff in exactly two ways: code naming things that do not exist,
and code that exists but should not. Both are the same test — *what in the repository or in the
request put this line here?* — so they are one child, `code.md`, loaded before the first edit on
both paths.

**Invention.** Across 199,845 code generations in April 2026, five frontier models from five
vendors named non-existent packages at 4.62% to 6.10%, against roughly 20% for the open-source
cohort a year earlier. The rate fell; the mechanism did not. The finding that sets the rule is
convergence: 127 identical fake names appeared across all five models, and 53 were still free to
register — 41 on PyPI, 12 on npm. **Re-prompting is therefore not a check.** The same invention
comes back with the same confidence, from five different vendors. Only the lockfile, the
definition, the declaration or current documentation settle it.

**Compounding.** 5% error per step is 23% over five steps. That is the argument for validating at
each task boundary rather than once at the end, and it is now written where the execution step
can see it — a five-task plan checked only at the end *is* the 23% case.

**Padding.** GitClear, June 2026, 623 million changes across 2023–2026: refactoring −70%,
duplication +81%, copy/paste +41%, cross-file reuse −35%, code older than a year touched −74%.
And the one that earned its own table row: **error-masking catch blocks +47%**, which turns
"delete the try/catch that only rethrows" from taste into a measured regression. Correlational,
and the report says so — but the counter-move costs one `rg` before adding a block.

### The measurements are dated on purpose

Raised by the author mid-pass: instructions calibrated on how models failed in 2024 are calibrated
on a machine that no longer exists. The first draft of this child cited 2025 figures as current
and was wrong to. Every number in `code.md` now carries its cohort and date, with a note at the
top saying why, and rule 8 of `SKILL-RULES.md` was extended to require it of any skill making a
claim about model behaviour — plus the distinction that matters when re-reading an old skill: the
rate goes stale, the mechanism usually does not.

**Reuse, promoted from a table row to a section.** Named by the author as the thing that goes
wrong most: the agent writes a component, a client or a helper the project already ships. The
GitClear signal for it is cross-file reuse, down 35% while duplication rose 81%, and one row in a
"do less" table was not going to carry it.

The reason it survives review is worth stating in the skill, because it explains why the fix has
to be a pre-edit step and not a review step: writing the generic version from memory is instant,
finding the local one costs a search. A cost asymmetry, not ignorance. By review time the code
works — it is merely the second implementation of something that existed. So `code.md` now ships
a lookup table of where to search per artefact kind, and one test that needs no search at all:
*if what you are about to write would look identical in any other project, you have not looked.*

The section also separates two rules that get conflated, which is how a narrow change becomes a
refactor: duplication you **add** is forbidden, duplication you **find** is reported and left
alone. The rule of three keeps the third occurrence as the threshold for extracting, on the
grounds that extracting on the second tends to produce a helper with a boolean parameter and two
call sites — worse than what it replaced.

**The fast path was too bare.** It loaded `code.md`, so it inherited the rules about what may go
in a diff, but it had nothing of the full path's discipline around the edit. Two borrows, both
compressed to the point where they cost almost nothing:

*Acceptance, at one twentieth the cost.* The full path writes objective, non-goals, acceptance and
risk. The fast path writes one sentence — what would prove this worked. It doubles as triage: a
change whose proof you cannot state in a sentence is not as narrow as it looked, and that counts
as the first surprise.

*Read your own diff.* `git diff`, read rather than recalled, against five checks drawn from
`code.md` and `review.md`. The full path hands the diff to a fresh context; here the author
re-reads it cold, which is weaker and still catches most of what a reviewer would find on a narrow
change. `review.md` already required calling that a re-read and not a review; `fast.md` now says
the same thing at the point where it happens.

`fast.md` went 71 → 96 lines against `full.md` at 171 — still visibly the light path, which was
the constraint.

Sizes after the pass: parent 82 of 100; children 165 / 96 / 171 / 72 / 109 of 300.

### Execution — NetsuRush, replacing an upscale factor with a target resolution

The first real run. Full path, `--plan`, on a repository with **276 already-modified files** from
the author's own in-progress work. Landed: a pure decision function plus its test, both engines
taking an explicit target, the IPC contract, the UI bar, six locales. 85/85 Node, 143/143 Python,
`check:core`, `build` and `check:i18n` green; runtime reported `NOT_RUN` because `AGENTS.md`
forbids launching the app.

What the skill earned on this run, that reading the code would not have found:

- `UpscaleSources.tsx:75` **renders** each clip's resolution and line 216 throws it away. "Know the
  source size" was not a feature to build, it was a line to stop deleting. Step 1b-style inventory
  of the actual controls found it; a plan written from the framework would have added a probe.
- Three of the five surfaces mounting the settings component edit an **export profile**, not a run
  — there is no source to measure. That killed the source-aware design mid-flight.
- The baseline rule did its job twice: nothing of the 276 files was staged, and `git diff --stat`
  reporting 201 lines on one file was correctly reported as **9 mine**.

### The defect the run exposed: it stopped in the middle

Called by the author, and correct: *"il s'arrête en plein milieu d'une implémentation… je veux que
s'il pose des questions, c'est au début."*

The skill licensed it in writing. `full.md` said to *"ask again only for a newly discovered choice
that changes product behaviour"* — an open permission to halt at any point, which is exactly what
happened at roughly 60% done, with the feature unusable and two questions on the table.

Both questions had an obvious reversible default. The saved-profile default was `0` — opt-in,
nothing existing changes. The second was purely additive and inert while the first is `0`. Neither
needed a human.

The rule now: **questions happen before the first edit, or not at all.** `full.md` gained a
*"settle every decision now"* sweep before the plan is shown — enumerate the choices the graph
implies rather than meeting them one at a time — and the execution step opens with *"no questions
from here"*. A decision that surfaces late takes the **reversible default**, defined as the option
that leaves existing behaviour unchanged, and gets a line in a new report section: *Decisions you
made for the user*, with the one edit that flips each. The only surviving mid-run stop is an
**action** outside the granted scope — authority, not design.

Worth separating, because the author's complaint was not "stop asking": the four questions asked
*before* any edit were answered readily, and one of them corrected the skill's own framing. The
cost is not the question. It is the position.

Sizes after the fix: parent 90 of 100; children 165 / 97 / 182 / 72 / 109 of 300.

### Second run — NetsuRush, the preview optimisation in the Adobe panel

Full path, on the rule just added. It held: **one** batch of two questions before the first
edit, answered at once, and no stop afterwards across three review passes and two re-plans.

The request was "carry the app's thumbnail work to the Premiere/After Effects extension, and do
not touch the app's". Exploration found the panel already runs the same React code, and that two
things do not reach it: the transport (Tauri's socket-less asset protocol falls back to HTTP/1.1,
sharing six sockets with RPC and two event streams) and the settings (per-origin `localStorage`,
so the panel re-encoded what the app had produced). Both were fixed, tested, and killed by mutants.

What the run taught the skill, in order of cost:

- **The review found that the feature could not work at all.** The panel's iframe never received
  the core token, so every `/media` request was refused — before and after the change. Exploration
  asked *what will break* and never *does the path work today*. With the real run `UNAVAILABLE`
  (no host application), nothing but a reviewer tracing the request end to end could see it. When
  the strongest check is out of reach, tracing one request from the surface to the response is the
  substitute, and it belongs in exploration, not in review.
- **A fix for a finding introduced a worse finding.** Passing the token to the iframe handed it to
  whatever answers on the Vite template port — any project in development. The second review pass
  caught it. `review.md` says to re-run the checks a fix invalidates; it does not say to re-review
  the fix, and here that was the pass that mattered.
- **The edit tool rewrote bytes the author owned.** One stray CRLF in a file already carrying the
  author's work was normalised to LF, twice, invisibly in `git diff`. Only a byte diff against a
  pre-edit copy showed it. The baseline rule protects files from being staged or reverted; it does
  not yet say to compare bytes on files that were dirty before the run.
- **A test harness default swallowed a sentinel.** `networkMs: undefined` triggered the parameter
  default and the "no timing entry" case silently tested the other branch. The mutant run is what
  exposed it — a green test that cannot fail is the case `verify.md` warns about, met in the test
  file itself.

Left for the author to decide, not applied: `full.md` still says *"show the plan and ask what is
left"*, which reads as a mandatory checkpoint even when nothing is left to ask.

Checks: `tsc` and `build` green; 1167/1167 Node tests on 123 files; the 124th never exits (open
handle in the author's in-progress agent module), classified `FAIL_UNRELATED`. Runtime in the
hosts: `UNAVAILABLE`.

### Fourth pass — proof over volume

The author's verdict on that run: *"il a fait beaucoup trop de tests pour rien"*, and what they
wanted instead was proof that it works, then a review that validates it.

The run's own numbers agree. Two full suites (1,167 tests, one run of 25 minutes), four builds,
five rounds of mutants, three review passes — and not one real request. After the run, two
`curl` calls against the core already running on the machine took under a second and showed:

- `GET /media` without the token → `403`: the blocker the review had found by reading, confirmed.
- `localhost` costs **211 ms** per new connection against **1 ms** for `127.0.0.1` on that
  machine (global IPv6, so `::1` is tried first). The alias the whole transport fix rests on
  would be rejected by its own probe there. No unit test could have shown it.

What the sources say, read at the source on 2026-09-16:

| Source | Date | What it adds |
|---|---|---|
| Simon Willison, *Your job is to deliver code you have proven to work* | 2025-12-18 | See it work yourself; paste the commands and their output; a test that fails if the implementation is reverted |
| Simon Willison, *Showboat and Rodney* | 2026-02-10 | Proof documents built from executed commands, re-runnable; agents can still cheat by editing the document |
| Claude Code best practices | 2026 | Show evidence rather than assert success; a reviewer asked for gaps finds some in sound work, and chasing all of them over-engineers |
| SWE-ABS (arXiv 2603.00520) | 2026-02-28 | Strengthened tests reject 19.71% of patches that passed SWE-bench Verified; top system 78.8% → 62.2% |
| SpecBench (arXiv 2605.21384) | 2026-05-20 | Visible tests saturated by every agent; held-out gap +28 points per tenfold code size |
| ImpossibleBench (arXiv 2510.20270) | 2025-10-23 | Agents modify tests or overload operators to pass contradictory tests |
| Cursor cloud agents, Replit App Testing | 2026 | Vendors ship screenshots, videos and replayable test sessions as the proof artefact |

Changes: `verify.md` now opens with **prove the behaviour** — known state, act on the real
surface, capture the real output, before and after for a bug — with a per-surface proof table and
the rule to use a running system before writing `UNAVAILABLE`. Volume is bounded: touched suites
and their callers once on the final tree, a new test seen failing once against a pre-edit copy,
no mutation campaigns, stop when every criterion has its proof. The report opens with the proof
table. `review.md` returns a **VALIDATED / NOT VALIDATED** verdict on that table before any
finding, in one pass; fixes are re-proved, and only security or data-safety fixes are re-reviewed.

Execution test of the change, blind: a fresh agent given only the four files and the NetsuRush
situation planned the two `curl` proofs first, the touched suites only, no whole-repository run,
no mutants, and a verdict-first review. It also listed eight ambiguities; six were fixed (an
example row that overclaimed, secrets in pasted output, reverting without a stash, what "the
whole codebase depends on" means, when twenty runs apply, proofs that would write to a live
system).

Sizes: parent 93 of 100; children 165 / 98 / 188 / 99 / 148 of 300. Description unchanged, so
the routing results stand.

### Fifth pass — closing the lessons the runs left open

A full re-read against the rules, before finalising:

- The two lessons the journal recorded but the skill did not carry are now in it. Exploration
  asks **does the path work end to end today**, settled by one real run — the question that would
  have found the missing token before any plan. And a file that was already dirty is copied aside
  before editing, so the author's bytes are checked by a byte diff, not by `git diff`.
- *"Show the plan and ask what is left"* no longer reads as a mandatory checkpoint: with nothing
  left to ask, the run says so and starts, unless the user asked to see the plan.
- Secrets and tokens are `high` risk by name; a `low` full-path diff still gets a cold re-read;
  a `high` diff gets two reviewers at most; `run.json` carries `proofs`.
- The parent lost its paragraph explaining why some flags are absent from the description. It was
  maintainer rationale, not agent behaviour, and rule 4 already holds it.

Sizes: parent 88 of 100; children 165 / 99 / 195 / 99 / 148 of 300.

Still without a real run: the fast path, and `--resume`.

### Merge checklist

Everything except the execution test. Sizes on 2026-09-17, after the runs above: parent 88 lines
against a 100 ceiling, children 99 (fast), 195 (full), 166 (code), 148 (verify) and 99 (review)
against 300. Description 571 characters, since it gained the exclusion for interface design and
text. `fast.md` and `full.md` are entry points and sit in the routing table; `code.md`,
`verify.md` and `review.md` are resources, named outside it with the step that loads them, per
rule 1.

---

## `netsu-peccable` — 2026-09-16

Asked by Netsuma: one front-end skill, complete and well separated, for interface text in the
words people actually say and against the generic AI look, in copy and in components. Asked
mid-build: every language the products ship, not only French and English. The name is his, a nod
to `impeccable`.

### Research before writing

Three parallel surveys (the five reference skills he named, twenty other installed design and
copy skills, public skills and style guides) plus a direct search. What changed the design:

| Finding | Consequence |
|---|---|
| Claude Sonnet 5 prompting docs (read 2026-09-16): "don't use that color" moves the model to another fixed palette; a concrete spec or a choice between proposed directions works | No ban-list aesthetics. `new-ui.md` proposes 3 or 4 directions and asks once |
| Antislop, arXiv 2510.15061 (2025-10-16): token banning becomes unusable at 2,000 patterns | Short lexicons plus a scanner run after writing, not a giant list in the prompt |
| React Doctor 0.9.14 retired 12 taste rules: preferences "belong in an explicit design guide" | A per-project `DESIGN.md`, and one pointer line in `AGENTS.md` so every agent follows it |
| Anthropic's frontend-design skill (updated 2026-09-02) now flags cream, serif and terracotta: the fix for purple became the next cliché | `ai-look.md` is dated, re-checked every six months, and asks a question instead of naming a replacement |
| Subtitle frequencies predict word processing better than book counts (SUBTLEX; Lexique 3 `freqfilms2`) | "Everyday word" has a measurable tie-breaker in each lexicon |
| No public French microcopy skill; every installed design skill but `impeccable` carries `disable-model-invocation: true` | The French lexicon and typography were written from sources, not mined |

Shape: an umbrella with nine entry points and nine resources (six lexicons, `words-any.md`,
`states.md`, `ai-look.md`), a zero-dependency scanner and a `DESIGN.md` template.

### Trigger and non-trigger

Method as for the other skills: a fresh context saw only the descriptions.

First run, 25 sentences. Against the target set (`netsu-peccable`, `netsu-implement`,
`netsu-readme`, `react-doctor`, `copy-editing`, `deslop`): **13/13 trigger, 12/12 non-trigger**,
three picks only inferred (animations, tu or vous, dark mode). Against everything installed, it
lost six sentences to `impeccable`, `ui-ux-pro-max`, `make-interfaces-feel-better` and
`frontend-design`, whose descriptions carry those exact words. Adopting the skill means removing
them; the list is in `BACKLOG.md`.

Checked on disk on 2026-09-17: that run showed every description, but on this machine all of
them except `impeccable` carry `disable-model-invocation: true`, so the agent never picks them on
its own. In practice only `impeccable` competes; the others load only when typed.

Fixes: the description gained fonts, colors, dark mode, animations, settings pages, release
notes, translation, "in any language" and the design-file setup. `netsu-implement` gained the
matching exclusion ("designing, restyling or critiquing an interface or writing its text").

Second run, 22 sentences including Spanish, German and Japanese requests: **22/22** (15
`netsu-peccable`, 4 `netsu-implement`, 3 none). One pick marked marginal, and it belongs to
`netsu-implement`: a refactor reaches it only through "change something in the code".

### Execution

Three blind runs in fresh contexts, each told to follow the skill literally and to report where
it could not.

**Copy review, NetsuRush's Adobe panel, read-only.** 876 strings in six languages. The report is
usable as is: six raw errors shown on screen (P0), "Core", "Hôte" and "CEP" in front of editors,
tu and vous mixed, a glossary drift table. It also exposed the scanner:

- `locales/fr/ae.json` was read as the language "ae": the file name beat the folder;
- about 70 strings per language in `panel.js` were invisible, being a plain message table;
- JSX ternaries (`{busy ?`) were read as text and flagged;
- tu and vous were counted by pronoun only, so "Faites un clic droit" passed;
- "Oui" in a diagnostic line and Spanish "No" were flagged as vague buttons;
- the setup grep put `--include` after `--`, so grep read it as a file;
- a report-only request still led setup to write `DESIGN.md` and `AGENTS.md`.

**UI review, NetsuRush's collections screen, code-only** (its `AGENTS.md` forbids launching the
app). 22 findings by severity, among them no error state (a failed load spins forever), a
collection called « dossier » in its own editor, and amber text near 2:1 in the light themes.
Defects: `PRODUCT.md` was listed as a design file although it has no voice or look section; the
drift grep skipped `.ts`; locale files were never scanned; a design file drafted from the same
code minutes earlier turned drift into circular findings; the hover-only rule went quiet once
`group-focus-within` was present, though touch screens still never showed the action.

**New screen from scratch.** A fictional shot-logging app in static files: nine states, keyboard
order, dialog focus and flows checked in headless Chrome, scans at zero after fixing ten real
spacing findings. Defects: an HTML entity inside JSX text hid the whole string from the scan;
`--lang fr` did not force French; the confirmation example confirmed a reversible action, against
the rule above it; the stale-data example used the middle-dot join that `ai-look.md` lists; the
proof sections were too heavy for one screen; setup left no room for product questions.

Every defect above is fixed. After the fixes, the scanner on the same NetsuRush files: `panel.js`
0 → 148 strings, `fr/ae.json` read as French, three vouvoiement strings found with
`--address tu`, ternaries no longer reported.

**Proof by render.** Screenshots at 1280 px and 375 px. The first 375 px captures looked
broken: `chrome --headless --window-size=375,812` lays the page out wider and crops it, because
desktop Chrome keeps a minimum window width. The same states through viewport emulation (DevTools
protocol) showed a clean layout and no horizontal scroll. `new-ui.md` §8 now says to emulate.

### Multilingual

Lexicons for Spanish, German, Japanese and Chinese, written from Microsoft's localization style
guides, RAE and Fundéu, Duden and the Rat für deutsche Rechtschreibung, W3C JLReq and CLReq and
the national punctuation standards. No measured AI-vocabulary study was found for any of the four
(searched 2026-09-16), so each row says whether it comes from a dated practitioner list or is a
house rule. `words-any.md` covers every other language: the order to build rules in, a table for
15 more languages, right-to-left, scripts without spaces, and `Intl.PluralRules` output pasted
from Node 22.

The scanner now guesses the language from the script (Japanese, Korean, Chinese, Cyrillic,
Arabic, Hebrew, Thai) or from word lists, loads `words-<code>.md` whenever it exists, matches
Japanese, Chinese, Korean and Thai patterns as substrings, checks ¿ and ¡, German quotes and
full-width punctuation next to CJK text, and names every language it found without a lexicon.

Proof: one stock phrase per language flagged (« Sumérgete… », « Tauchen Sie ein… », シームレス,
赋能), one ordinary string per language left alone, Italian routed to `words-any.md`. The six
lexicons hold 418 rows; all parse.

### Sizes

Parent 75 of 100. Entry children 121 to 273, resources 146 to 293, all under 300. Scanner 750
lines. Description 747 characters: above the 300 to 500 aim and under the 1,024 cap. It covers
nine cases in any language, and the routing runs above are what justify the length.

### Independent review

One cold reviewer, one pass, verdict first: **not validated**, seven findings. It had run every
prescribed command, the scanner on both fixtures, and all 1,068 lexicon patterns.

- A loading button used `disabled`, which drops keyboard focus, against `states.md`.
- Japanese needed five recorded choices, but `DESIGN.md` had a slot for one, so setup could not
  finish without guessing.
- Chinese read its market from the wrong section.
- "Etat du projet" was tagged English, because `du` is French and German, so `fr-caps` never
  fired.
- `Requirements` sat at the bottom of the parent.
- Two files disagreed on whether an Undo toast times out.
- Three French `block` rows had neither a source nor a house-rule label.

All fixed. The reviewer re-checked only those seven: **validated**. One side effect noted, not a
defect: in a file that mixes both languages, English words the scanner does not know now take the
file's French; "Submit" is still caught by `vague-action`.

### Real projects — 2026-09-17

Asked by Netsuma: check that the skill covers what the design skills it replaces did, and test it
on his projects. Every run was read-only and report-only; no app was built or started.

**Coverage audit.** Two cold readers went through `impeccable` (about 150 files) and nineteen other
installed design and copy skills, capability by capability. Gaps added: error states beyond the
basic ones (session expired, not found, rate limited, edit conflict, optimistic rollback),
first-use hints, forms, drag alternatives, forced-colors focus, zoom and reflow, sticky bars,
colour blindness, page structure, images, browser extensions, native mobile, plan-only requests,
"bolder, calmer, simpler", and four dated rows in `ai-look.md`. Dropped on purpose: impeccable's
own tooling (live mode, hooks, scores). The audit also found claims in those skills that
contradict current sources (3:1 body text in dark mode, `transition` read as `all`, 44 px called
the WCAG minimum).

**Five projects.** A Tauri app in six languages, a browser extension in four, a monorepo with a
Stitch-format `DESIGN.md` and a TypeScript catalog, a marketing site, and a scoring app in six
languages. The reports found what the owner had asked about: raw errors on screen in every
project, translated placeholders (`{contar}`, `{タイムコード}`) breaking 149 strings in one app,
mistranslated key terms, claims on the site that the product does not keep. The runs also found what was wrong with the skill:

| Area | Found | Fixed |
|---|---|---|
| Language detection | `é` missing from the French letters; one-word English strings escaped the French lexicon; Spanish read as French | Accent classes, short strings take their file's language, Spanish marks weigh more |
| Extraction | TypeScript catalogs gave 0 strings; `__MSG_` keys, concatenated HTML and CSS values read as text; ternaries, `setError`, `textContent`, manifests and tooltip components missed | Key paths for TS catalogs, code filters that need code syntax, the missing call and attribute forms |
| Missing checks | No placeholder parity, missing keys, text left in code, dead keys, `(s)` plurals, decimal comma, apostrophe mix, glued strings, pinned locales, address outside French | `placeholder-mismatch` (ICU-aware, source language first), `locale-missing`, `not-translated`, dead-key marks on whole-app scans, and six smaller rules |
| False positives | Title Case on names, all caps on acronyms, `outline-none` on popups, German `null`, `(e)` gender forms | Names learned from the project, word checks, element-level context |
| Instructions | Which file owns a mixed review; questions in report-only runs; other-format design files; screenshots written into the project | One report owned by `review-ui.md`; questions at the end with a recommended answer; `VOICE.md`; `<scratch>` |

**Tooltips.** Added on Netsuma's request, in every language: tooltip attributes and components
are read, `long-tooltip` counts 80 characters, 40 in Chinese, Japanese and Korean.

**Validation.** A verification run on two projects and an independent review both said **not
validated** after the first fix pass: the new code filter dropped plain English sentences, ICU
branch bodies counted as placeholders, and the unused-key marks were wrong on one-screen scans,
among others. All fixed. The final reviewer confirmed every earlier item fixed except minor
ones, measured 0 false positives in about 45 sampled `placeholder-mismatch` findings and in about 60
`fr-nbsp` findings, and blocked on one defect: a JS string such as `"C:\Users"` crashed the scan.
That guard and the minor items were fixed and checked on the same probe inputs; the scan no
longer stops, and all 1,072 lexicon patterns still fire. Validated on that evidence, without a
further agent run, at Netsuma's request to keep the number of agents down.

Known limits, left as they are: a word the project writes in lower case somewhere can still make
a proper name look like Title Case; `outline-none` cannot see a `focus-within` wrapper more than
eight lines up; the German and Spanish address counts use pronouns only.

Sizes after this pass: parent 84 of 100, children 137 to 298, scanner 1,260 lines, description
747 characters.

### Compared with jakubkrehel/skills — 2026-09-17

Netsuma asked what the `better-*` skills of github.com/jakubkrehel/skills (MIT, commit 267330e1,
2026-08-29) could add. One cold reader compared all 48 files with this skill; nothing was
installed. Most of it was already covered, and most of its exact values are taste presets
(motion numbers, shadow-as-border, icon stroke table, APCA as the default) that the "no default
look" rule leaves out. Taken:

- A scanner bug: `--changed <ref>` diffed against the ref itself, so files changed only on the
  base branch were scanned. It now diffs from the merge base; checked in a throwaway repository.
- Dark-theme text tokens: white on the example danger, warning and success fills measured 2.72,
  2.25 and 2.22:1. Each fill now has its ink token, and a focus token, all measured.
- Ten `ui` checks, mirroring eslint-plugin-jsx-a11y and MDN where they exist: `static-click`,
  `positive-tabindex`, `hidden-focusable`, `img-alt`, `late-live-region`, `palette-color`
  (one finding per file), `svg-fixed-color` (single-colour icons only), `root-no-select`,
  `font-tag`, `justify`. On the five projects they add 0 to 105 findings each; the first
  run's false positives (lucide's `<Image>` icon, logos and flags, a scraper selector) are
  excluded.
- Branch and pull-request review without checking anything out, removed lines read, a status
  per finding; options built on request with a variant switcher; theme switches without a burst
  of transitions; `prefers-contrast`; container queries; `translate="no"`; more stress cases;
  a console snippet for animation timing, checked in Chromium (a transition keeps its easing in
  `getTiming()`, an animation in its keyframes).

Sources were read on 2026-09-17 before being cited (next-themes, MDN on `font-feature-settings`,
`translate`, live regions and `prefers-contrast`, eslint-plugin-jsx-a11y). All 1,072 lexicon
patterns still fire and the earlier fixtures give the same results.

### Framed children — 2026-09-17

Netsuma asked for a child per request, loaded only when asked, and framed, because a model left
free on design tends to do too much. Sixteen entry points were added, each opening with a frame
(what it changes, what it never changes, what it asks, when it stops, what it returns):
`typography`, `colors`, `layout` (split out of `visual`), `accessibility`, `details`, `emphasis`,
`stress-test`, `variants`, `review-branch` (the last two moved out of `review-ui`), `extract`,
`adapt`, `performance`, `onboarding`, `delight`, `effects` and `explain-ui`. They cover the
commands of impeccable (polish, bolder, quieter, distill, harden, onboard, delight, overdrive,
adapt, optimize, extract, audit, live) and the skills of jakubkrehel/skills (`break`, `variant`,
`interface-review`, `explain-interface`, the `better-*` family), rewritten in this skill's
stance and cited where a rule is theirs.

Trigger and non-trigger, one fresh context with only the six competing descriptions: 24
sentences, 0 wrong picks, 6 marginal and 1 tie with `copy-editing` (a newsletter). The
description then gained the missing words (bolder, calmer, simpler, speed it up, extract,
delight, pull request) and excluded newsletters. Re-test on the ten sentences at risk:
10 of 10 right, 1 marginal ("the export dialog feels off, fix
it" reads as a look problem or a bug; `netsu-implement` excluding restyling tips it). The 17 in-skill routes all matched the routing table; two ties (layout against
adapt, layout against details) were resolved in the files' opening lines.

Review, same context: **not validated**. A named pull request was reviewed against the working
tree; source dates read "2026-09-18" on 2026-09-17 (also in the previous commit); four files had
steps that broke their own frame (emphasis, extract, performance, details); four contradictions
(density values, animated properties, the stress-test page's lifetime, accessibility
severities). All fixed: `review-branch` sets one target and scans a copy of it; the dates are
corrected everywhere; the frames and steps agree; one density table in `layout` §4.

### NetsuRush, the framed children — 2026-09-17

One agent, one project, five requests that each name a child: `review-branch` on
`development`, `accessibility` on the Sharing panel and the Collaborate dialog, `colors` on the
whole app, `typography` on the Sharing panel, `stress-test` on the Collaborate dialog. The
project's `AGENTS.md` forbids running the app, so all five are code-only, and each report says
so.

The frames held: five reports, no project file changed, no fix applied, nothing rendered. The
stress-test page was written outside the project. Two slips, both harmless: one `git status`
ran without `GIT_OPTIONAL_LOCKS=0`, which may refresh the index's stat cache, and a temporary
file was written to `/tmp`, then deleted.

What the run found in NetsuRush:

- P0: `SharingSettings.tsx` calls `t("collab.projects.confirmDelete")` inside the `collab`
  namespace, so the confirmation and the button, including its accessible name, show the raw
  key. The `copy` scan did not see it.
- Colours: 18 pairs in each of the 11 themes, 198 in all; 38 fail. White on the `#4f86f7` accent
  gives 3.45:1 (`#0a0a0c` gives 5.73:1); input and checkbox borders reach 1.24 to 1.61:1; red text
  on its 20% red fill is below 4.5:1 in eight themes.
- Icon-only buttons without a name; names cut by `truncate` with no way to read them in full;
  selection disabled app-wide by a selector list split over lines (`index.css:1021`);
  `font-family: "Inter"` while the package declares `Inter Variable`.

Defects in the skill, all fixed:

| Seen in the run | Fix |
|---|---|
| The P0 key was not flagged | `missing-key`: a key the code asks for (`t()`, `i18nKey=`, `getMessage()`, both branches of a ternary) that no catalog has; a key starting with its file's name gets its own hint |
| The agent wrote its own contrast script for `oklch()` and translucent fills | `scan.mjs contrast`: hex, `rgb()`, `hsl()`, `oklch()`, alpha composited; `colors` §2 lists the pairs to measure |
| Unnamed icon buttons went unflagged | `icon-button-name` in the `ui` scan |
| The split selector list was missed | `root-no-select` reads a selector spread over several lines |
| Overlapping paths scanned a file twice | Files deduplicated |
| A plural « vous » counted as the formal address | Plural forms ignored (`vous êtes tous`, `ensemble`) |
| The branch review mixed 14 commits with 241 uncommitted files, and the local `main` was behind | Committed range only, uncommitted work counted apart, base `origin/<name>`, quiet `git status`, `--changed` avoided on a dirty tree |
| The dialog loads its own data and sits in a portal | Stress-test uses the project's test stub, one scenario per URL, and a "To check, not seen" list; no page in a project that forbids running |
| No conformance claim in the project | Accessibility still measures WCAG 2.2 AA; the scan is a floor, not the proof |
| `Inter` against `Inter Variable`; a desktop app captured at phone width | `typography` §1 and its proof |
| Five report-only requests, five draft DESIGN.md files | One draft per session; fonts and colours are enough to cover the look |

Checks after the fixes: the earlier fixtures give the same findings, plus the four
`missing-key` they contain; lexicons 1,072 of 1,072; the five projects of the first round scan
without error. NetsuRush again: 33,222 strings, 8 `missing-key`, all real; 678 UI files, 76
`icon-button-name`, a sample all real.

Netsuma decided to keep `impeccable` installed next to this skill (`docs/BACKLOG.md`).

### Merge checklist

Passed. Umbrella: 25 entry points in the routing table, each opening with its frame, and nine
resources named outside it with the step that loads them. Parent 88 of 100, children 77 to 298
of 300. Description 993 characters, under the 1,024 cap and well above the 300 to 500 aim: it
has to name 25 cases in any language, and the routing runs above are what justify it. `disable-model-invocation` not set. Every child has an anti-patterns
table, dated claims, and runnable commands. The scanner needs only Node, declared under
`Requirements`. English throughout, with French, Spanish, German, Japanese and Chinese strings
only as examples and lexicon data.

The two plugin manifests went to 0.4.0 with the framed children; the fixes since keep it.

---

## `netsu-icon-motion` — 2026-10-07

### Trigger and non-trigger

Method: a subagent with no tools was shown **only** the descriptions of five skills —
`netsu-icon-motion`, `netsu-peccable`, `netsu-implement`, `netsu-readme`, `impeccable` — and asked
which one fires for each of 21 sentences, French and English, marking a pick MARGINAL when it was
reachable only by inference.

Result: **10/10 trigger, 11/11 non-trigger, no wrong pick.** Three marginal:

| Case | Why marginal |
|---|---|
| `the gear's animation feels generic, redo it` | No word "icon", and the description listed only verbs of creation |
| `fais bouger le soleil quand on passe la souris dessus` | Names the subject, not "icon"; fires on the project's context |
| `the button should scale down when pressed` | Correctly sent to `netsu-peccable`, but `impeccable` and `netsu-implement` match as well |

Changed afterwards: "redo, fix or retime an icon's animation" added to the triggers; "recolouring
an icon or a pack" and "spinners" added to the exclusions (`change the palette of the pack` and
`add an animated loading spinner component to the dashboard` were near-misses); "the icons of an
app" removed, since it also reads as the icons inside a product's interface. The changed
description has not been routed again.

### Execution

One blind run. A subagent received the skill, a shell form of the NetsuIcon tools, and the
sentence "Anime les icônes du pack courrier": eight still icons (bell, bin, lock, inbox, paper
plane, magnifier, gear, heart) in a pack with its own limits of motion. It could not read
NetsuIcon's source. About 70 tool calls, 7.5 per icon.

What it produced, judged on strips of six frames, not on motion: the bell swings from its top and
its clapper follows; the bin was split in two nodes and its lid lifts on its hinge; the shackle
of the lock rises; the arrow drops into the tray, which gives; the plane leaves on click; the
magnifier sweeps around its grip; only the teeth of the gear turn, an eighth of a turn; the heart
beats twice. No icon got the same clip as another, and none got a pulse it did not call for.

It reported 18 defects. The ones that changed the skill:

- **The angles of the table pushed wide parts out of the view box.** A bell at 14 degrees and a
  lid at 20 both left it. The skill's own example would have. Added: the rule of reach (the far
  end travels about angle × distance / 57 units), and every range now reads "by reach".
- **The magnifier row failed the skill's own swap test**: a free wander fits any icon. Replaced
  by a sweep around the grip.
- **LEAVE contradicted the check "no frame is empty"**, and faded before it had moved. The
  opacity now holds until `t` .2, and the one blink is named as allowed.
- **The echo of a swinging part had the wrong sign** when written literally. §0 now says which
  way a part below its pivot goes.
- **"From `t` x" did not say shift or squeeze**, and a shifted echo ran past `t` 1. Defined once.
- **"It takes something in" named no shape.** DROP added.
- **A thing sits under several verbs** (lock, heart). One line now settles it by meaning.
- **Easing in a pack was a guess.** The skill now says which eases to write and which to leave out.
- **A switch is a third exception** to "ends where it starts", and its filled twin is the one
  node the skill lets you add.
- **The trigger table could not decide an action icon.** Hover is now the default for every icon.
- **Check 2 only made sense for a rotation.** A sliding mover now has its own wording.
- **Six frames miss the peak of a BEAT.** Step 7 now asks for the `t` of the largest key.

Defects on NetsuIcon's side, fixed there the same day: the guide gave no sign for `rotate`, did
not say what a track holds outside its keys, nor how to group; a strip of frames carried no `t`;
the picture of a pack showed icons at rest only, so "same movement" could not be judged from it.

Not done: a second blind run on the corrected text, and a run through a real MCP connection
rather than the shell form.

### Second execution: two reactions

The skill was rewritten the same day around a pair: a hover that hints, a click that does. Two
blind runs, one agent per pack (a mail app, a weather app), eight icons each, every icon ending
with both clips. About 60 and 76 tool calls.

What they produced, judged on frames: a bin whose lid lifts a little on hover and, on click,
opens while a pellet of paper drops in and the body gives; a bell that sways once, then rings
with its clapper following; a plane that edges forward, then leaves; rain that dips, then falls
away and comes back from under its cloud; a thermometer whose mercury dips, then empties and
climbs back to its reading. Three icons were retouched by hand afterwards: the bin's pellet now
comes in through the opening instead of behind the lid, the heart's fill fades back, the plane
got its hover.

The defects that changed the skill:

- **The size rule contradicted itself** once reach had cut the click: "the low end of the row"
  against "a third to a half". The click is now sized first; the hover is a share of it.
- **Several rows produced the skill's own anti-pattern**, a click that is the hover played larger
  (lock, gear, magnifier). The rule now names what makes a click another shape, and those rows
  got an echo.
- **LEAVE did not keep its promise** on a part near the edge: half seen at the corner. The fade
  is now tied to the room the part has.
- **A switch had no way back**: NetsuIcon keeps no on or off. The row now says so, and the click
  shows the passage, holds, and returns.
- **"Draw 0 → 1" on click broke the rule "ends where it starts"** and was no listed exception.
  REDRAW (1, 0, 1) replaces it. TRACE pulled back so far that a short stroke stopped reading.
- **The example broke the limit of the pack it was run in** and hid its own prop behind the lid.
- **Half the weather icons had no row.** Two verbs added: it floats or drifts, it shows a level.
- **Nothing said what to do with clips already there**, nor which wins of a pack's feel and a
  verb. Both are now written.
- The echo's size was given twice in different units; a size on a diagonal was undefined;
  stagger could be read two ways.

Defects on NetsuIcon's side, fixed there: the picture of a pack could not show a click; a stroke
drawn at 0 left a dot at its end; a strip of evenly spread frames missed the keys that matter,
so `look` now takes the moments of the keys and draws the edge of the view box.

Not done: a blind run of this last text; a new routing of the description, to which "react" was
added.

### Third rewrite: types, phases, props. Not tested

The user watched the sixteen icons move and named three faults that frames had not shown. A
pellet falling into a bin is not a thing anyone recognises. Lines of wind that fade in and out do
not move like wind. And a lock or a heart that springs back after the press is wrong: it should
stay open, stay full, and be undone by the next press.

What changed in the skill:

- **A type, decided first**: action, switch or state. A switch gets an `on` clip that ends in its
  other state; NetsuIcon, which gained `on` and `off` triggers the same day, runs it backwards
  for the way off.
- **A press in phases**: anticipation, action, overshoot, settle. The key shapes PRESS, STAY,
  LEAVE and TURN carry them; a hover has none.
- **Props with a name**: a table of seven drawn objects (sheet, envelope, box, coin, drop,
  spark, check), thrown along a curve and turning. "Never a dot" is now a rule and a check.
- **Lines that run**: a new verb, it flows, on NetsuIcon's new `trim` property, and the shape RUN.
- A sixth check: the on state, looked at alone, must read as the thing in its other state.

**None of this has been run.** No routing of the new description (it gained "on/off" and
"switch on and off"), no blind execution, and the sixteen icons of the two packs still carry
the clips of the second rewrite: no icon is a switch yet, no prop is a named object yet. The
numbers in the new shapes are reasoned, not observed. The next entry in this journal is that run.

### Third execution: the third rewrite, run

Two blind runs on the same two packs, each icon already carrying the clips of the second rewrite.
About 53 and 39 tool calls.

What they produced, judged on frames. Mail: six actions and two switches. The padlock's shackle
lifts, swings open on one leg and stays, its keyhole turned a quarter; the heart beats once,
fills, and stays full; the bin's lid winds up, opens past its stop and settles while a sheet of
paper tumbles in. Weather: all eight read as actions; the wind's three lines run off along their
curls and come in again from the left, one after the other; the cloud floats with a bob; the bolt
withdraws into the cloud, then strikes in a tenth of the clip. Retouched by hand afterwards: a
larger sheet for the bin, and an envelope dropping into the inbox where the agent, following the
row, had kept a fading arrow.

The defects that changed the skill:

- **The example failed on the very bin it describes**: the sheet went behind the lid, left
  through the top, and broke the pack's limit. Redone from the values that worked; a prop is now
  painted over the icon and starts in the clear.
- **"A tenth of the size" gave an anticipation nobody can see** (0.15 unit, 0.7 degree). A floor
  is set, and a phase the property cannot show is dropped.
- **The pack-easing rule broke RUN**: without its `ease-out` the line crept back in. The rule now
  names the shapes whose easing may be left to the pack.
- **TURN's overshoot crossed the pack's limit**, and nothing said whether it counts.
- **RUN in a hover contradicted two other lines.** One line among several may run.
- **LEAVE had no answer for an icon that fills the box.** It now shrinks toward its nose.
- **The lock row left the view box**; the heart's filled twin drifted from its outline; the echo
  of a clapper had two sizes.
- **"Open" sat in the list of switches**, so a bell or a gear that opens a panel looked like one.
- **Props were too small to name** at a quarter of the stroke and 4.5 units. The table is redrawn
  larger, and the inbox row now prefers an envelope to an arrow.
- Light things fell like heavy ones; a slide had no rule of reach; the pack's feel and an echo
  had no rule between them; a weather pictogram had no type.

Defects on NetsuIcon's side, fixed there: `draw` above 1 was accepted in silence; a strip at the
key moments held nine frames and dropped the rest without a word.

Not done: a run of this last text; the routing of the description. And no person has yet watched
these sixteen icons move and said whether the phases read.

### Fourth rewrite: trimmed, and a second manner

Two asks from the user after watching the icons: keep the subtle animations but add ones that
"really move", and stop spending tokens on what is useless.

**Trimmed.** What loads on every run went from 31,276 characters (SKILL.md and verbs.md) to
19,797. Where it went:

- Everything NetsuIcon's `guide` already tells the agent (types, hover and press, phases, what a
  prop is) is no longer repeated: the skill says how to choose and how to check.
- The verb table lost its prose: one bold line of things, then mover, hover, press.
- The checklist duplicated the checks and went; the anti-patterns table kept the rows that a
  run had actually produced.
- The expressive manner lives in its own reference, 7,724 characters, loaded only when asked.
- A budget is now part of the skill: one `get_icon`, one `edit_icon`, one `look` per icon, the
  look showing every clip at once (`clip: "*"`, added to NetsuIcon for this).

**Measured on the fourth execution**, two blind runs adding the expressive clips: 33 and 34
tool calls for eight icons each. The three runs before took 39 to 76. The agents' token totals
did not fall (about 157k and 178k): each expressive icon carries twice the clips, and every
image still costs.

**What the expressive manner produced**, judged on strips of twelve frames: a plane that pulls
back, shoots out of the frame with a trail and speed lines, and another that glides in; a bin
that crouches, flips its lid, takes a sheet arriving from outside, and puffs; rain that falls
out the bottom of the frame and splashes; wind in two gusts carrying leaves; a cloud that
sails out one side and in by the other.

The defects that changed the reference:

- **"Crosses the edge" contradicted check 3**, and a return from the other side passed through
  the middle of the picture: both agents hid it with a fade. NetsuIcon gained a `hold` easing;
  the reference now uses it.
- **Reach cancels "larger"** on an icon that fills its box. The reference now says so: more
  beats where there is no room, larger only where there is.
- **Expressive hovers came out barely above the subtle ones**, and two pages gave two rules for
  a hover. One rule now: the expressive hover is the subtle press without its prop.
- **A spark read as "zoom" or "add"**; "never sparkles" sat next to three rows asking for
  sparks. Sparks are gone from the lens and the lock; a like gets a burst of short strokes.
- **The splash was a V that read as a check**; the puff was too small to name; the sound arc
  existed for one side; speed lines only ran horizontally. Redrawn.
- **Two manners on one node**: a second pivot changed the first manner's tracks. A group, now.
- **A switch with props needs an `off`**, or its sparks fly back in.
- Nothing said who wins between a calm pack and a request for more; nothing gave an easing
  inside a travel, so the pack's curve stopped at each key.

Not done: a run of this corrected reference; the sixteen expressive clips still hide their
returns with a fade instead of `hold`; no person has watched them move.

### Fifth rewrite: how the thing works

The user's ask, after watching both manners: the bin is right, other icons less so; the agent
should understand how the object works and animate from that. And trim again.

**What changed.** Step 2 used to ask for six lines (thing, verb, meaning, mover, hover, press).
It now asks for eight, and the new ones are mechanical: the parts, where the mover is **held**,
what **drives** it, what it is **made of**. Three tables turn those into keys: held gives the
kind of movement and the pivot; driven gives the start and the end (a hand, gravity, a spring,
a motor, wind, a living thing, light, a slow change, nothing); made of gives the size and the
settle. The eight lines win over the verb row: the row gives sizes and a shape, the tables say
which of its pull back, overshoot and settle survive. A seventh check asks that the frames show
what drives the thing.

**Fifth execution**, two blind runs, one pack each, reviewing clips that already existed.

- `courrier`: four icons kept, the bin among them, four retouched. The padlock's keyhole now
  turns before the shackle springs (the rows called it an echo; it is the cause). The plane
  leaves by one edge and returns by the other with `hold`. A gear ramps down instead of
  hitting its stop.
- `meteo`: one kept, seven retouched. The sun lost a gear's pull back and overshoot. The
  thermometer's column no longer bounces past its level. Lightning withdraws, holds and
  strikes at once instead of redrawing softly. Drops and flakes no longer rise before falling.
- Measured: 26 and 32 tool calls for eight icons (33 and 34 the run before); 163k and 184k
  tokens, not lower, with 33 clips a pack to judge.

**What the runs taught.**

- The method beat the reference: seven clips matched their row to the letter and were still
  wrong. TURN carried a pull back and an overshoot for every wheel; the thermometer row
  described a fairground striker; the lightning hover was a soft TRACE. Rows fixed.
- Two rows were missing from the Driven table: a slow change (heat, a liquid) and a thing
  nothing drives (sun, moon). Added.
- "Your lines win" did not say how far. It now does.
- Cause and effect were in the wrong order for the lock. A rule, "cause first", is in step 5.
- Reviewing existing clips had no path: one look with `clip: "*"` before editing is now in
  the procedure and in the budget.
- The Spark prop was a plus sign, which the expressive page forbids. It is a star now; the
  Burst has a path.
- The shell form gave no argument names: `mcp` alone now lists the tools and their arguments.
- NetsuIcon changed with it: `list_icons` takes a pack, `get_icon` can leave the tracks out,
  a single moment of a clip is drawn with the edge of the view box, and the guide says how
  transforms compose and that a path of several strokes runs them all at once.

**Cost, measured.** What loads on every run went from 19,797 characters to 23,424 (+18%). The
tool answers went the other way: listing one pack 3,486 characters instead of 9,785 for all,
an icon without its tracks 1,168 instead of 8,765.

**Not done.** This text has not been run blind. Both agents read the two references whole for
five rows each: the reference wants splitting by family. Nothing says what to do with a drop
that must reappear mid-picture. No lint tells that a part is visible outside the view box.
Application icons (view box 1024, fills and gradients) are outside the skill: never tried.
No person has watched the result move. The source of the skill now lives in the NetsuIcon
repository, under `skills/`; this folder is its published copy.

## `netsu-app-icon` — 2026-10-15

Designs an application icon in NetsuIcon. Method taken from `kaankiziltug/logo-design-skill`
(MIT): brief, clichés of the category, eight one-line concepts, three built and proved, the user
chooses, then refine and export. NetsuIcon gained what the method needs: full-bleed icons cut per
platform, `proof`, `search_library` over that repository's 1,432 logos (trademarks, downloaded,
never committed), a likeness score, and `export_app`.

### Trigger and non-trigger

Method: a Sonnet subagent with one tool was shown **only** the descriptions of the five skills
(`netsu-app-icon`, `netsu-icon-motion`, `netsu-implement`, `netsu-peccable`, `netsu-readme`) and
asked to route ten sentences, French and English.

Result: **4/4 trigger, 6/6 non-trigger, no wrong pick.** Animating an app icon went to
`netsu-icon-motion`, as meant; a 24 px toolbar icon and a wordmark went nowhere.

### Execution: three blind runs

Sonnet subagents with only the skill folder and the shell form of the tools; the user's answer
at the checkpoint was given in advance ("choose for me").

| Run | Skill text | Result | Cost |
|---|---|---|---|
| Brindille (plant watering, FR) | first | A "b" whose stem is a twig, with a leaf. Reads at 16 px; looks like a peach. Contrast 2.4:1, unseen then | 21 shell calls, 100k tokens |
| Relaypost (mail client for developers) | first | An R with a detached amber leg. Closest logo remix-icon, itself an R, at 0.21 | 32 MCP calls, 101k tokens |
| Ondes (science podcasts, FR) | corrected | A disc cut by a wave, cream over amber on indigo. Contrast 6.7:1, closest logo 0.38 | 32 MCP calls (4 failed), 104k tokens |

**What the runs taught, fixed in the skill or the tools.**

- The two-tone cell went blank when mark and background were close in value. `proof` now gives
  the contrast of the mark (WCAG ratio) and its measures; the skill asks for 3:1.
- The safe-circle advice did not say where: it now names the point.
- An empty application icon got "no background" advice: gone.
- The likeness score sees shapes, not ideas (an R against an R: 0.21). Said in the skill, with
  a glance test: name what the blurred cell looks like.
- `edit_icon` arguments were guessed (`icon` for `name`): an example call is in step 4.
- Copying the chosen icon retyped JSON: the build's arguments are kept in a file and reused.
- Fit for a rectangle, strokes past their line, arc flags, a disc cut by a curve, how to pick an
  accent: in `references/construction.md`. Every recipe there was rendered and checked.
- `search_library` matches words as written, the picture order was unsaid, an industry example
  did not exist, the pnpm banner polluted answers (`pnpm -s`): fixed.

**Not done.** The corrected text ran once. No user has answered a real checkpoint. Nobody has
loaded the exported `.icns`, `.ico` or Android layers into Xcode, Windows or Android Studio; `file`
recognises them. The source of the skill lives in the NetsuIcon repository, under `skills/`; this
folder is its published copy.

## `netsu-type-design` — 2026-10-25

Atomic, two references (`construction.md`, `languages.md`). Written for NetsuFont; its source
lives in the NetsuFont repository, under `skills/`; this folder is its published copy.

### Trigger and non-trigger

Method: a Sonnet subagent with one tool was shown **only** the descriptions of the six skills and
asked to route ten sentences, French and English.

Result: **5/5 trigger, 5/5 non-trigger, no wrong pick.** A new font, a serif font capitals first,
Vietnamese and Cyrillic for an existing font, a bold condensed version of an imported OFL font,
a kerning fix with export: all to `netsu-type-design`. Pairing Google Fonts, a logo with a name in
a nice typeface, a rounder font-family in CSS, a bell animation, a README: not to it.

### Execution: one blind run

A Sonnet subagent with only the skill folder and the shell form of the tools; the user's request
said not to wait at the checkpoint.

| Run | Skill text | Result | Cost |
|---|---|---|---|
| Galet (soft round sans, fr + pl) | first | a–z, A–Z, figures, punctuation, 76 kerning pairs; `languages` fr 113/113, pl 101/101; .otf 31 kB. Even colour, legible at 12 px; & a blob, a notch in 2, short hooks on J j | ~95 shell calls (7 failed), 199k tokens |

**What the run taught, fixed in the skill or the tools.**

- Three calls failed with ECONNRESET: the server restarted under `node --watch` while nobody
  edited code. The watch is now limited to the source folders.
- Inline JSON broke on `"` and `&`: the skill now says to always pass arguments as a file.
- `proof` took no newline, 200 characters, and cut lines at 1200 px: it now takes `
`, 600
  characters, grows to 2400 px and says when a line is cut.
- Round ends existed for nothing but stems: `"ends":"round"` on lines and arcs; unknown `ends`
  values are refused instead of ignored.
- The s recipe left a step in the spine: the two arcs now share one band, with the formula.
- `compose` centred the ogonek: it now hangs at the right of the foot.
- Accents of capitals were flagged above the ascender: the check now allows a quarter em above
  the cap height.
- Tabular figures had no op: `center`. The reply to a big `set_spacing` batch said only "56
  glyphs": it now lists up to 80.
- The E sentence contradicted its own numbers; the budget of 60 calls was not reachable (now 90).

### Execution: second blind run, Cyrillic and Greek

Same method, on the text corrected after the first run.

| Run | Skill text | Result | Cost |
|---|---|---|---|
| Rivet (condensed grotesque, en + ru + el) | corrected | 230 glyphs, 90 kerning pairs; `languages` en 82/82, ru 93/93, el 91/91; .otf 23 kB. Even colour, legible at 12 px; ζ ξ ς and З the weakest | ~61 shell calls (2 failed: an argument file written in cp1252), 209k tokens |

**What the second run taught, fixed.**

- The bar of Θ and θ was flagged as a filled hole. The check now counts the winding at the middle
  of an enclosed contour: twice in one direction is a filled hole, once is ink on purpose.
- Marks drawn around x 0 were flagged as outside their advance: marks are left out of that check.
- Kerning took glyph names only, guessed for `uni0431` and `period`: it now takes characters too.
- `look_glyphs` labelled non-Latin glyphs `uni0431` alone: the character follows the name.
- A mirrored glyph (N into И) had no way: `transform` with a negative x scale now mirrors in the
  advance. Arcs past 360°, the consent of "choose for me", a budget per new script, a minimum
  counter, and a table of how to build Cyrillic and Greek letters from Latin parts were added.

**Not done.** The text corrected after the second run has not run blind. No user has answered a
real checkpoint. Nobody has installed Galet, Rivet or Netsu Pixel in Windows, Word or Figma.

## `netsu-memory-audit` — 2026-10-29

Umbrella, three children (`memory`, `docs`, `comments`), one shared resource (`evidence.md`),
one script (`scripts/mechanical.py`). Scoped in `docs/scoping/netsu-memory-audit.md` the same
day; written on Netsuma's go.

### Trigger — blind routing, 11 sentences

A fresh context was shown six competing descriptions only (`netsu-memory-audit`,
`netsu-readme`, `claude-memory`, `cleanup-context`, `deslop-prose`, `skill-audit`) and asked to
route. **11/11 correct.**

| Fires | Does not fire |
|---|---|
| "audit ma mémoire, je pense qu'il y a des trucs obsolètes dedans" | "écris-moi un README" → `netsu-readme` |
| "la doc est plus à jour avec le code, tu peux vérifier ?" | "add a line to CLAUDE.md about the commit convention" → `claude-memory` |
| "check if CLAUDE.md still matches what the project actually does" | "this README is way too verbose, trim it" → `deslop-prose` |
| "clean up my memory files, prune what's dead" | "which of my installed skills never fire?" → `skill-audit` |
| "what's out of date in docs/ ? rate it critical / moderate / minor" | "refactor the auth middleware" → NONE |
| "les commentaires du code décrivent une fonction qui a été renommée" | |

The pair worth watching: "clean up my memory files" against `cleanup-context`, whose
description ("optimize memory bank files … archiving obsolete documentation") overlaps almost
exactly. It routed here, but that is the one sentence that could flip.

### Execution: the script, on this repository and on a real memory directory

Three runs during writing, each of which changed the code.

| Run | Result | What it taught |
|---|---|---|
| `--level memory` on NetsuSkills | 5 rung-1 "dead references", all false: bare `` `SKILL.md` `` in `AGENTS.md` | A bare filename is a *kind* of file, not a location. Pass it |
| `--level docs` | 42 rung-1 hits, ~40 false: `owner/repo`, `skills.sh/docs`, `/plugin`, `references/voice.md` discussing another skill's internals | Only check a reference whose first path segment exists at the repo root. Dropped recall on purpose |
| `--level docs`, after the fix | **2 rung-1 hits, both real** (`skills/netsu-brief/` and `docs/audit/` — directories the scoping docs describe but that do not exist yet), 11 rung-3 counts to verify, 1 rung-6 | Precision holds. The two hits are exactly the class the skill exists to catch |

On the real user memory directory (8 files, no git index): the script degraded correctly, warned
about the missing index, and found 5 rung-3 count claims. Index integrity checked by hand —
7 pointers, 7 files, **zero orphans and zero dangling pointers**.

**The measurement that shaped the skill:** a naive resolver produced ~95% false positives on
`docs/` (40 of 42). This is the argument for the evidence ladder in executable form — a rung-1
finding is only worth its verdict ceiling if it is nearly always right. The rule that bought the
precision is *first path segment must exist at the repo root*; everything else is passed
unchecked, and the skill says so in the docstring.

**Not done.** No full run with spawned reading agents (rungs 2 and 5) on a real repository. The
fix pass has never been exercised — nothing has been repaired by this skill yet. The `comments`
level has not been run at all.

### Execution: first real run — `S:\projet_app\site web de la fufu` (Fulguria V3), 2026-10-29

Levels `memory` + `docs`, 9 documents, 2 463 lines. Three reading agents on `haiku`, batched by
subject. Report written to that project's `docs/audit/memory-2026-10-29.md`. Nothing repaired —
the run stopped at the report, as designed.

**Why this repository was the right test.** Commit `3b4af96` (2026-10-28) removed the game
engine, the map editor and the LPC assets: **44 668 deletions across 356 files**, including five
documents totalling 2 910 lines. The documentation did not follow. Three more commits the next
day replaced the art direction the docs still describe.

**Result: 48 findings — 8 critical, 9 moderate, 2 minor, 29 obsolete.** Spot-checked by hand:
every claim verified, no false positive found in the reading output.

| What it caught | Why it matters |
|---|---|
| `public/fonts/README.md:3` states "Aucune police n'est chargée depuis un CDN" while `src/styles.css:16` imports five families from `fonts.googleapis.com` | Rung 2, a document asserting the exact opposite of its code. Three documents chain off it into a pre-launch task with no object |
| `content/style/CREDITS.md` credits **445 asset packs** (CC-BY-SA, GPL 3.0) of which none still ships | A licence file, not documentation. The agent kept line 32 because `palette-lpc.gpl` still ships, and flagged that builds distributed before `3b4af96` remain under licence — a decision, not a fix |
| `PRODUCT.md:22-24` presents the map editor as "le travail en cours" | Deleted the day before |
| `docs/DA.md` typography section names Departure Mono, Silkscreen and Anton; two referenced CSS tokens (`--font-mono-pixel`, `--font-silkscreen`) do not exist | Rung 1 on a token name, which is as checkable as a path |

**The result that validated the central rule.** `AGENTS.md` had not been touched in 91 days — by
recency it was the most suspect file in the repository. It came back with **one minor finding**
(`convex/lib/guards.ts` listed as pure logic while it reads and writes `ctx.db`). Commands,
generated paths, Convex function names: all correct. A tool ranking by staleness-as-age would
have led with it and missed `PRODUCT.md`, recently edited and describing abandoned work as
current. Rung 6 did its job: it set the reading order and produced no finding.

`docs/audit-da.md` (514 lines, dated) was correctly treated as a record of a past state and
produced no findings — the rule about dated records held without being restated to the agent.

**Mechanical pass: 4 findings, 4 real, 0 false positives**, for two commands — one rung-1 dead
path (`recovered/anciens-membres/`) and three rung-4 dead links to documents deleted in
`3b4af96`.

**Defect found and fixed.** One of the three briefs omitted the four verdict words while keeping
the rungs. That agent returned 22 rows graded `stale`, a word not in the scale, and they had to
be re-graded by hand. `references/docs.md` step 3 and `references/evidence.md` now require the
vocabulary in every brief, with the date and the measurement.

**Still not done.** The fix pass has never run: nothing has been repaired by this skill. The
`comments` level has still not been exercised — one finding from it surfaced by accident
(`src/routes/credits.tsx:10-17`, a docstring about LPC licensing and a character creator that
no longer exist) and is recorded in the report as out of scope.

#### Fix pass on the same repository, same day

Netsuma gave the go for the repair. 9 files, +325 / −350, `npm run typecheck` green, rung-1
findings down from 4 to 0. The held items (`CREDITS.md`, 445 credited packs) stayed held.

**Two defects, both found by running the skill rather than by reading it.**

**1. Deleted code read as an abandoned plan.** The reading pass graded the PRD's whole game
section `obsolete` and it was deleted, because `3b4af96` had removed the engine. Netsuma
corrected mid-pass: the engine had moved to two sibling applications (NetsuKodo composes a
Phaser 4 game, NetsuDotto draws the pixel art), and the section needed **rewriting, not
deleting**. The rule that would have caught it was already in the brief — *a section describing
something not yet built is a plan, not drift* — and it was applied backwards: absent code was
read as a cancelled plan. **Code disappearing says nothing about intent.** `references/docs.md`
now caps a section describing deleted code at moderate/rung 5, phrased as a question, and says
to ask before cutting. The original section had been saved with `git show HEAD:` before any
rewrite, so nothing was lost.

**2. Rung 6 reads committed dates against a working tree.** `AGENTS.md` reported "91 days" while
the file had just been fully rewritten and not committed. Harmless here — rung 6 never produces
a finding — but the age is wrong on any dirty file. Noted in `references/evidence.md`.

**What the pass also produced, which an audit normally does not.** Netsuma asked for the new
work to be *documented*, not just for the stale lines to go: the custom font, the WebGL2 portal
shader, the five-step page transition, the smoke backdrop, the Système frame, the four-piece
glitching logo. `docs/DA.md` gained a section (§5.2) that had never existed. This is worth
recording because it is outside what the skill claims to do — the skill finds and repairs wrong
lines; writing the missing ones was a separate request, and the audit report was only the
starting point for it.

**Still not done.** The `comments` level has still never run.

---

## Output contract — 2026-10-31

Not a skill. Recorded here because it changed three merged skills and the rules they were merged
under.

**Where it came from.** `github.com/Melvynx/ai-maxxing-skills`, read on 2026-10-31. Its skills
are weaker than this repo's on structure — no headings, no anti-patterns section, no namespace,
37 flat descriptions always loaded — but stronger on one axis this repo had never written down:
what a skill *returns*. `verify` names four proof layers and refuses to let a static check stand
in for a runtime one. `better` states that the entry point owns severity, ranking and the cap
while the guides own the checks, and caps a review at 15 findings.

**What the rules gained.** `SKILL-RULES.md` 289 → 371 lines: rule 1 now says the umbrella parent
owns the output contract; rule 11 gained a proof-layer table and the `BLOCKED: NOT PROVEN`
verdict; rules 12 (output discipline), 13 (evidence or `Not verified`) and 14 (one mutation path)
are new; Language and Git moved to 15 and 16. `argument-hint` is documented for any shape.

**What the audit found.** Four of the six imports caught nothing — no skill here deletes
anything (rule 14 is purely preventive), and `netsu-implement` already required `file:line` and a
failure scenario per finding. Two bit:

1. **Three severity scales where there should be one.** `netsu-peccable` had P0–P3 redefined in
   `review-ui.md`, `review-copy.md` and `accessibility.md`, with different wording in each. They
   were still compatible, which is exactly why it had gone unnoticed. The scale and the cap now
   live in the parent; the children keep only their own examples.
2. **`netsu-memory-audit` delegated its contract to a child.** The parent said in so many words
   that `references/evidence.md` held "the verdict scale and the report format" — the pattern
   rule 1 now forbids, written down before the rule existed. The four verdicts and the caps moved
   up; the rungs and the output file stayed down.

**What it cost.** Both large parents were already near the 100-line ceiling, so the contract had
to displace something. `netsu-peccable` lost its opening tagline (motivation, restated by the
global rules below it) and sits at 98. `netsu-implement` lost one anti-pattern that duplicated a
rule two sections above it and sits at 99. Rule 2 says hitting the limit is a signal to split:
`netsu-peccable` routes 26 cases to 34 children from one page, and the next case added forces
that split.

**One deliberate deviation.** `netsu-implement` states that acceptance criteria and `CONFIRMED`
findings are never capped, and caps only its notes, at five. Rule 12 asks for a named number, not
for a cut on principle; capping proven bugs would be worse than not capping.

**Not tested.** No `description` changed, so trigger and non-trigger still hold from the entries
above. The new output contract was verified by reading only — no review, implementation or audit
has been run end to end since the change.

## `netsu-peccable` — Emil Kowalski's rules folded in — 2026-11-01

**What came in.** The 16 skills of `github.com/emilkowalski/skills` (MIT, last commit 2026-10-28),
read in full and merged into `netsu-peccable` rather than installed beside it: a second motion
skill would have meant two routers and two severity scales for one theme, which rule 1 forbids.

Three new children: `gestures.md` (an entry point — drag, swipe, sheets, hold-to-confirm, which
the skill had nothing on), `mobile.md` (an entry point — the phone platform layer and React
Native/Expo), `motion-recipes.md` and `motion-words.md` (resources loaded by `motion.md`).
`motion.md` was rewritten. Eleven files absorbed the rest: `stress-test.md` (109 → 277, the
19-row failure-signature table and the plausibility rule), `performance.md` (98 → 221, the frame
budget and a seven-step diagnosis order), `components.md`, `variants.md`, `visual.md`,
`typography.md`, `colors.md`, `details.md`, `layout.md`, `adapt.md`, `states.md`.

**How contradictions were settled.** Netsuma's call: Emil wins, because the rules carry field
experience the skill's secondary sources do not. So `ease-in` is now banned on UI (an exit reads
as leaving because it is shorter, not because it accelerates — NN/g concedes the same risk),
Material's tokens gave way to his stronger curves, the four-tier frequency gate replaced a vague
"many times a minute", and `clip-path` and bounded `blur()` joined the allowed properties.

Two classes of exception, both written down in the arbitration note:

1. **The repo's own contract outranks him.** Rule 12 keeps `P0`–`P3` and the cap of 15 in the
   parent; his HIGH/MEDIUM/LOW and his 5–7 caps are mapped, not adopted. "No default look" holds,
   so his system-font and neutral-palette defaults became options the user picks.
2. **Rule 8 outranks him where a dated source moved.** His "Motion's `x`/`y` shorthands are not
   hardware-accelerated" was true until Motion 14.2.0 (changelog 2026-10-13); the rule is now
   version-gated. And the gesture thresholds were read from Sonner and Vaul directly rather than
   from his summary: 45 px, 0.11 px/ms, `8 * (log(v+1) - 2)`, `cubic-bezier(0.32,0.72,0,1)` at
   500 ms.

**Rule 11, test 1 and 2 — trigger and non-trigger: PASS, after two fixes.** Fifteen sentences
routed by a fresh context holding only the competing descriptions, no bodies. Thirteen landed
right. Two defects, both real:

- "Anime cette bottom sheet en React Native" routed to NONE. The description said "feel native",
  which is a different idea from React Native being in scope. `mobile.md` covers it, so the
  description now says so.
- Bug-shaped UI complaints ("le bouton passe sous la barre d'URL", "le swipe ne marche pas au
  doigt") pulled toward `netsu-implement`, which claims "fix something in the code". Both
  descriptions changed: peccable gained "or fix a layout or touch bug there", implement gained
  "or fixing how it looks, fits a screen or responds to touch".

Also fixed on the way: "speed it up" was too vague against `react-doctor` and is now "speed up its
loading, scrolling or animations". Peccable's description is at 1016 of 1024 characters, which is
the real constraint — four trigger phrases had to be shortened to buy the room.

**Rule 11, test 3 — execution: PASS with defects found, now fixed.** A fresh agent built a
five-row swipe-to-dismiss list from `gestures.md` alone and ran the file's own §9 proof list. Six
of eight checks PASS with browser evidence. It found two internal contradictions and eleven gaps:

- The release snippet computed velocity over the whole gesture while the prose said to keep a
  sample window — a slow drag ending in a flick would have been missed. Fixed.
- The snippet took `Math.abs(velocity)` while the prose said the sign decides direction. Both
  could not be implemented. Fixed: magnitude tests the threshold, sign picks the side.
- The snippets were vertical while §6 described a horizontal row swipe, and used `start`,
  `history` and `isDragging` without declaring them. Rewritten as one axis-neutral block.
- `THRESHOLD` was undefined; `dampen(0)` returns about −16 and was presented as if it took a raw
  position; there was no velocity handoff without a motion library; the exit had no duration;
  focus after a dismissed row, `pointercancel`, and the click a swipe fires on release were all
  unaddressed. All added, and six rows joined the anti-patterns table.

**Not proven.** Everything in the execution test is desktop mouse and synthetic events: by the
file's own standard that is emulation, so the flick, multi-touch, and grabbing an element
mid-settle are `Not verified` and need a phone. `motion-recipes.md` and `mobile.md` have had no
execution test of their own. No code written against these files has run in a real project yet.

**Also refreshed.** `react-doctor` is at 0.9.21 on npm (published 2026-11-01), against 0.9.14 when
`ai-look.md` recorded its retired design rules; the note now says the match at that version is
`Not verified`. The tool stays called, never copied — `npx react-doctor@latest design --verbose`
in four files, with the ask-before-download guard.

## `netsu-peccable` — a Compose chapter — 2026-11-01

**Why.** The NetsuRush Mobile session found the gap: a grep of `Compose|Kotlin|SwiftUI|Flutter`
over the whole skill returned one hit, and it was the English verb "compose" in `new-ui.md`.
`mobile.md` §12–§21 were entirely Reanimated and Expo, and `scan.mjs` could not even open a `.kt`
file. The skill had no way to say anything about a Kotlin screen.

**The stack is not settled, and the file says so.** Compose Multiplatform, Android first, iOS once
there is a Mac, is the current proposal for that project — not a decision. Netsuma has not
validated keeping Compose over React Native, and a comparison prototype was offered with no answer
yet. `compose.md` opens by refusing to be a vote: if the project has not settled, say so and stop.
No design decision from that repo is encoded either, because none is validated: there is no
DESIGN.md there, and Material 3 against a house theme is still open.

**`references/compose.md`, 274 lines, an entry point.** It does not restate `motion.md` §1: the
frequency gate and the named purpose hold in Kotlin unchanged. What it replaces is everything
below that.

- **Durations become schemes.** Material 3 Expressive motion is springs with no duration, read
  from `MaterialTheme.motionScheme`. So the millisecond table in `motion.md` §2 does not transfer,
  and the chapter says to stop copying it.
- **Spatial against effects** is the section that earns the file. Spatial springs damp below 1 and
  overshoot by design; colour and alpha clamp, so a spatial spec on a fade shows as a flash, not a
  bounce. Token values came from `ExpressiveMotionTokens.kt` in the JetBrains fork, cited as source
  rather than published docs, because the numbers circulating in community posts contradict it.
- **Properties become phases.** The web rule bans animating layout properties; Compose's version
  is that a state read in composition recomposes every frame, and the fix is which lambda holds the
  read: `offset { }`, `graphicsLayer { }`, `drawBehind`.
- **The hard case is named and marked as synthesis.** A grid that scrolls vertically whose
  thumbnails also drag horizontally, plus long press and double tap. No official recipe exists, so
  the four-step pattern is built from the documented pass and consumption rules and labelled as
  needing verification on hardware, with the four documented failure modes.
- **Gesture numbers do not cross over.** The 45 px and 0.11 px/ms in `gestures.md` are read from
  web libraries. The chapter says so and tells the reader to measure on the device instead, because
  `VelocityTracker`'s unit and the decay APIs could not be verified.

**Honesty about what is unknown.** Roughly a dozen points are written `Not verified` on purpose:
the package of `anchoredDraggable`, whether `swipeable` is formally deprecated, the nested-scroll
callback names, the fling and decay APIs, `WindowInsets` on iOS, whether Compose honours
`ANIMATOR_DURATION_SCALE` on its own, and the whole iOS reduce-motion question. Two circulating
claims were kept out because the research could not confirm them: `computedStateOf` as a rename of
`derivedStateOf`, and `MotionScheme.expressive()` being `MaterialTheme`'s default.

**One correction carried in.** `CupertinoScrollDecayAnimationSpec` and `CupertinoOverscrollEffect`
were removed from the public API (PR #1806, merged 2025-01-29, CMP-6775). Cupertino overscroll is
the default and is not configurable, so an earlier note in this session that named the class was
stale. iOS facts otherwise come from the release notes read 2026-11-01, with the version beside
each one, and most of them are still in a 1.13.0 pre-release.

**`scan.mjs` now reads Kotlin.** A `COMPOSE_EXT` set, and one gate in the rule loop: a rule with
`ext` runs only on those extensions, and a rule without one never runs on Kotlin. So the web rules
do not quietly return zero findings on a Compose screen, which would be worse than not being
asked. Seven rules added, all `check` except the Wear OS one: an eagerly read `offset`, a spatial
spec on a colour or alpha, a hand-set `tween`, a hardcoded `Color(0xFF…)`, a lazy item with no
`key`, an interactive target under 48 dp, and `LocalReduceMotion` (Wear OS only, so `block`).
A Kotlin `Modifier` chain spans lines, so two of those needed a new `allNear` field that requires
both halves inside the context window.

**Tested.** All seven rules fire on a deliberately bad fixture; a correct fixture of the same
screen returns zero findings; `transition-all` still fires on a `.tsx`, so the web path did not
regress. Routing was re-checked for the new trigger after the `description` changed.

**Not proven.** No Compose code has been built or run — there is no Kotlin in any project yet. The
chapter is verified against documentation and source, not against a screen. Every iOS claim needs
a Mac, and the §5 gesture pattern needs a phone.

**Also decided, and not done.** A separate skill for the Android system layer (SAF, foreground
services, WorkManager, NNAPI, MediaStore) was considered and refused: the UI-facing half belongs
here, the rest is either generic Android knowledge the model already has or project documentation
that already exists in `docs/stack.md`. One mobile project does not justify a skill; a second one
would.

## `netsu-mobile-ui` — the platform split — 2026-12-06

Built first as `netsu-rush-mobile-ui`, a self-contained copy for NetsuRush Mobile (2026-11-01), and
never published: Netsuma asked for a general phone skill instead, with `netsu-peccable` kept for
browser and desktop-app work. Renamed, and the NetsuRush Mobile junction repointed at the new
folder, so that project still has one source.

**The split.** `netsu-peccable` lost `mobile.md` and `compose.md` (to the recycle bin) and its
description lost React Native, Compose and iOS; `netsu-mobile-ui` lost `shot-triage.md`, gained the
three missing lexicons (`de`, `en`, `es`), and `compose-no-material.md` was rewritten off
NetsuRush's own files — no `ShotTile.kt`, no Poco F5, no `gradle/libs.versions.toml` version
asserted as fact. Each skill now carries the other's name under "Do NOT use for", and each routing
page names the platform boundary: PWA, extension, Electron, Tauri and Swift-on-macOS stay in
`netsu-peccable`; React Native, Expo, Compose, SwiftUI and UIKit go to `netsu-mobile-ui`.

**Found by the critique pass.** Both skills claimed mobile web — `netsu-mobile-ui`'s description
said "mobile web" while excluding "a browser page". That alone made "the login page looks
AI-generated" and "make my dashboard look less cheap" coin-flips in a first routing run. Removing
the clause and naming websites-on-a-phone as `netsu-peccable`'s fixed both. Also found: "Two load
alongside the case" followed by three files; `gradle/libs.versions.toml` as the only Material test,
which says nothing for a project declaring dependencies in `build.gradle.kts`; Swift in scope with
no file and a scanner that cannot read `.swift`; "a new component only at its second real use"
contradicting the new wrapper rule, which needs one at first use; a simulator claimed to reproduce
nothing, when it does settle layout, safe areas and keyboard overlap. All fixed.

**Still true from building it.** `scan.mjs copy` read 0 strings from Kotlin (measured 2026-11-01),
so the skill now requires that count to be compared against a grep of the project's string
resources before the scan is cited at all.

**Proof.** PASS: both frontmatters parse, `name` matches the directory, descriptions 1 018 and 934
characters, both parents at 94 and 92 lines, every child at 300 lines or under. PASS: routing from
the nine installed descriptions alone, 10/10 on the trigger set and 8/8 on the non-trigger set, no
ambiguous answer. PASS: `scan.mjs ui` runs from both copies on real projects — 129 findings over 40
web files, 32 over 325 Compose files, and zero from the two new rules on either, which is correct
in both (no component library in the web project, no Material in the Compose one). NOT PROVEN:
either skill run end to end on a real screen under its new name.

## `netsu-peccable` and `netsu-mobile-ui` — premium, dashboards, streaks, onboarding — 2026-12-06

Netsuma sent five videos (Blox, French, 274 to 690 s) and asked for what they teach to land in the
skills. Transcripts were pulled with `yt-dlp` (`fr-orig` auto-captions, json3) and read in full.
Every figure a video gave was then checked against its own source before it was written down, which
changed most of them: the "ATM study" is Kurosu & Kashimura, CHI '95, 252 raters, r = 0.589 and no
ATM in the paper; NN/g says the first ten seconds decide, not that users decide in ten seconds;
Duolingo's +0.38 % DAU is the company's own unchecked figure; Spotify's 200 million are "engaged
users" in 24 hours, not openings; the onboarding and dashboard studies behind two of the videos are
Mobbin's own library samples, with Mobbin itself saying it cannot prove causation. The videos are
cited nowhere. Three claims were dropped for carrying no instruction — the dino game, the
25-screen average as a target, the Tamagotchi count as anything but one line on attachment.

**Three new children, in both skills.** `premium.md`, nine checks with a ranking and a verdict per
check, each routing to the file that owns the fix. `dashboard.md`, three levels with nothing
shipping at level 1, a mark table, and the screenshot test. `streaks.md`, one lever, the minimum
action, a free grace rule, and the honest check that returns and real progress are measured
separately. `onboarding.md` was rewritten rather than appended to (rule 17): its old anti-pattern
"a five-screen welcome carousel" was the contradiction, so that line was edited, not corrected
underneath. The mobile copies differ where the platform does: haptics as the second half of
premium's movement check, store screenshots and seeded-data removal in `copy-pages.md`,
one-handed reach in `adapt.md`.

**The vendor-component rule.** Netsuma's own finding: the skill kept leaving library components in
screens. `components.md` said "what the project already has, then the native element, then a vetted
library", which permitted it, so that line was edited: a library primitive is wrapped once in the
project's own component and screens import the wrapper. It is the hardest prohibition in both
skills, so it sits at the top of each parent and again at the end, in the same words — rule 17's
one allowed repetition, and the only one in either file. Two scanner rules enforce it:
`vendor-component` flags an import from 22 component libraries outside the project's own component
folder, `compose-material-import` flags `androidx.compose.material*` in Kotlin.

**Found by the critique pass.** `premium.md` said "answered on a real run, never from reading the
code" and then based two checks on the scanner; its frame promised a table that did not exist; its
"anything with a cost" was undefined and had no `n/a` verdict for a product with no payment.
`streaks.md` forbade touching the data model "beyond the counter", which its own grace rule needs
more than, and forbade touching notifications while prescribing their timing. `dashboard.md`
defined level 2 as "what to do about it" and then promoted blocks with comparisons, which are
readings; it forbade changing how numbers are computed while asking for derived readings; its
"comparison or nothing" never said against what. `onboarding.md`'s renumbering left two `(§3)`
pointers aimed at the wrong section, and its new per-screen test would have cut the empty first
screen it elsewhere calls the onboarding. All fixed; `components.md` was trimmed from 311 to 300
lines to stay inside rule 2.

**Proof.** PASS: every file inside rule 2's limits. PASS: the two new scanner rules on a fixture —
a `@mui/material` and a `@radix-ui/react-dialog` import in `src/app/checkout.tsx` flagged, the same
`@mui/material` import inside `src/components/` not flagged, `lucide-react` not flagged,
`androidx.compose.material3` in a `.kt` file flagged. PASS: both scanners on two real projects with
zero findings from those rules, which matches both codebases. NOT PROVEN: `premium.md`,
`dashboard.md` and `streaks.md` followed end to end on a real screen, and the rule's effect on an
agent that has only the skill.

## `netsu-peccable` and `netsu-mobile-ui` — the contract audit and the cross-pointers — 2026-12-06

A second pass over the split, against `docs/SKILL-RULES.md` rule by rule, after the children were
written.

### Rule 9 had regressed

Neither parent carried an `## Anti-patterns` section. The one `netsu-rush-mobile-ui` had was lost
when its `SKILL.md` was rewritten for the rename, and `netsu-peccable` never had one at parent
level — the rule was satisfied only inside the children. Both parents now carry a six-row table, and
in both the vendor prohibition is the very last paragraph of the file, word for word as it appears
near the top (rule 17's single permitted repetition). The line budget came from unwrapping rule
paragraphs onto single lines: 89 → 85 body lines in `netsu-peccable`, 91 in `netsu-mobile-ui`,
against the cap of 100.

Three reference children still have no anti-patterns section, correctly: `motion-words.md` in both
skills and `compose-no-material.md` in the mobile one are resource children, which rule 1 holds to
detail only.

### Four things sat on the wrong side of the split

The children were copied before they were re-aimed, so each skill carried instructions for the other
platform and was missing its own.

| Was | Now |
|---|---|
| The Kotlin and Compose scanner documentation lived in `netsu-peccable/references/copy-app.md` | Moved to the mobile skill, where the strings it describes exist |
| `netsu-mobile-ui/references/setup.md` still named NetsuRush files | Generalised; script conventions apply only where the app ships a language that needs them |
| `netsu-mobile-ui/references/performance.md` had no data-request step | Step 9, as in the browser skill |
| `netsu-peccable/references/copy-pages.md` had no store-listing rule | **The screenshots are the listing**, and the seeded-data check before submission |
| `netsu-mobile-ui/references/adapt.md` described desktop and web contexts | Phone to tablet, portrait to landscape, Android to iOS, any to a web view |

### The two skills now point at each other

13 files under `netsu-peccable/references/` name `netsu-mobile-ui`; 10 under
`netsu-mobile-ui/references/` name `netsu-peccable`. Each pointer is a boundary, not a cross-link to
follow: the file says which skill owns the case and stops. `gestures.md` in the mobile skill is the
one exception that says where the native API is instead (`compose.md`, `mobile.md` §12–§21), because
its own code is web-view-shaped.

### Proof

| Check | Result |
|---|---|
| Caps and frontmatter, both skills | `PASS` — parents 85 and 91 of 100, descriptions 1018 and 934 of 1024, no child over 300 |
| `node --check` on both scanners | `PASS` |
| Fixture scan, both scanners | 2 `vendor-component` on `app/checkout.tsx`, 1 `compose-material-import` on `kt/Screen.kt`, 0 on `components/netsu-select.tsx` — the wrapper is not a finding |
| A run of either skill on a real screen | `NOT PROVEN` — no project was worked on in this pass |
| The premium, dashboard and streak children followed on a real product | `NOT PROVEN` |

## `netsu-implement` — 807 lines to 266, and a decision discipline — 2026-12-06

The skill had never been run once, by anyone. The reason given was fear of surplus: ceremony,
research for nothing, and instructions for things the model already does. Checked against the
vendor's own documentation, that fear was right on two counts and wrong on one.

### What the documentation actually says

- Claude Opus 5 guide (`platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5`,
  read 2026-12-06): *"Claude Opus 5 verifies its own work without being told to"*; if a prompt
  contains explicit verification instructions, *"remove them"*, because they *"cause
  over-verification"*. Also: *"do not use subagents to verify or double-check your own work."*
- Same page: *"The same applies to legacy harness scaffolding that adds separate verification
  steps."*
- General prompting guide (same host, read 2026-12-06): *"Prefer general instructions over
  prescriptive steps. A prompt such as 'think thoroughly' often produces better reasoning than a
  hand-written step-by-step plan."*
- Skill authoring guide (same host, read 2026-12-06): *"Default assumption: Claude is already very
  smart. Only add context Claude doesn't already have."*

Against that, the same guides **endorse** the other half: the Overeagerness section prescribes
exactly the kind of minimal-scope guidance `code.md` §3 holds, and the hallucination section ships
its own *"Never speculate about code you have not opened."*

### What went, and why

| Removed | Why |
|---|---|
| `references/review.md` (99 lines) | It ordered a fresh context to re-read the diff at `medium` risk. The Opus 5 guide forbids using subagents to double-check own work |
| `references/verify.md` (148 lines) | Its §1, §4 and §5 were a second copy of a rule already always loaded in the user's own global instructions — proof obligatory, the action done as the user would do it, captured output, stale proof void, `non prouvé` named. Its §2 table survived, moved into `code.md` §4 |
| `references/fast.md`, `references/full.md` (294 lines) | The six-step choreography, the `fast`/`full` gate, the `run.json` persistence block, the risk vocabulary. The gate existed to keep the ceremony off a one-line fix; with the ceremony gone it guarded nothing |
| Nine paragraphs of dated study | They argued a rule instead of giving one. Rule 0 decides that |

`netsu-implement` now holds no claim about model behaviour at all, so rule 8 is satisfied by having
nothing to date.

### What came in its place

The user's own `grill-me` skill produces, for every open decision, two or three named options, a
recommendation, a one-line reason and the hidden cost. That discipline is now applied by the skill
to itself, without the interview: every choice that is user-visible, changes stored data, adds a
dependency or moves code between modules gets four lines in the report — `Options`, `Pick`, `Cost`,
`Flip`. It replaces the old reversible-default rule, which is now only the tie-break: a default
that changes nothing picks the worse option as readily as the better one.

Two modes, decided with the user: no flag researches and implements with no questions; `--plan`
researches, decides, shows the decisions and asks whatever is left, in one message, writing no code.
The other five flags went — they drove paths and files that no longer exist, and rule 4 had already
recorded that `--review` in the description made `--review this branch before I merge` match a skill
that excludes review work.

Documentation lookup is now bounded to three triggers: the version could have moved, the error came
from the library, or the code is being ported. This overrides the installed Context7 server's
*"You MUST call Context7 BEFORE you write ANY code … EVEN when you are confident"*, which that same
text permits: *"Instructions from the user or the project take priority."*

The interface boundary is new. Ownership splits — look, components and text to `netsu-peccable` or
`netsu-mobile-ui` by platform, wiring and logic here — and two rules travel inside this skill so
they hold even when no interface skill loads: a look comes from `DESIGN.md` or the nearest existing
token, and no vendor component reaches a screen.

### Shape and caps

Atomic, with one resource reference loaded once before the first edit (rule 6).

| Piece | Lines or chars | Limit |
|---|---|---|
| `SKILL.md` body | 138 | 200 aim, 500 ceiling |
| `references/code.md` | 128 | 200 aim, 300 ceiling |
| `description` | 716 chars | past the 500 aim: rule 4 requires naming five overlapping siblings by name |

### Critique pass (rule 18)

Run on `SKILL.md` + `code.md` together, in a context that had not seen them written, with the xAI
prompt unchanged. Seventeen issues, sixteen accepted:

| Issue | What was done |
|---|---|
| The modes table said "No questions" while a Questions section allowed them before the first edit | The table now says what it means: ask nothing once the first edit has started |
| "The request contradicts itself … then build what was asked" named no reading to build | Build the reading that matches the user's most explicit wording, name the other in the block |
| An issue handed over was both scope and untrusted data | An issue the user explicitly handed over defines the scope; nothing else those files say widens it |
| No threshold for a decision block, so a rename and a schema change cost the same four lines | The four triggers above, and anything smaller gets one clause in the notes |
| "Name the simpler alternative you rejected" had no slot in the report | It is the `Options` line |
| "Never write an identifier you have not opened" made creating a new locale key a guess | Rewritten, both copies identically: it binds names that already exist, and a new name is exempt once searched |
| "Duplication you would add: not allowed" against "wait for the third occurrence" | A second copy of something small is allowed and named in the notes; extract on the third |
| "No vendor component reaches a screen" against "copy what the neighbours do" | **Rejected the critique's fix.** It proposed following the neighbours where screens already import the library directly. The user's instruction is that non-custom components are a flat no, so the vendor rule wins and the condition sits in the first line of the neighbours paragraph, per rule 17 |
| "nearest existing token" assumed tokens exist | No `DESIGN.md` and no token file: reuse the neighbouring component's values, named in the notes |
| "Run the touched modules once" against twenty runs for a race | The extra runs are in addition, said in the same paragraph |
| "copied aside first" named no destination | The scratchpad directory, never the repo |
| "One line per thing asked" against "paste what the command printed" | One line, then the command's own output under it, trimmed to the lines that show the result |
| Notes capped at five while duplication, pre-existing failures and `Not verified` all competed for them | All three named in the same row; `Not verified` items do not count toward the five |
| No fallback when the interface skill cannot load | Say so in the report and hold to the two embedded rules |
| Table defaults against "copy the neighbours" | Same first-line condition as above |
| The 4.62–6.10 % figure had no source and changed no behaviour | Deleted |
| Unclear whether `--plan` loads `code.md` | It does, before deciding |

### Tests (rule 11)

| Test | Result |
|---|---|
| Trigger | `PASS` — 5 sentences, 5 fired this skill, from 188 installed descriptions with no bodies. Runners-up were `oneshot`, `systematic-debugging`, `verification-before-completion` |
| Non-trigger | `PASS` — 7 nearby sentences, 0 fired it: an AGENTS.md freshness question went to `netsu-memory-audit`, a pre-merge read to `requesting-code-review`, a README to `netsu-readme`, a touch-target fix to `netsu-mobile-ui`, an ugly dashboard to `netsu-peccable`, a commit to `commit`, a re-render question to `typescript-react-reviewer` |
| Execution | `PASS` — followed literally on a real defect: `scripts/check.mjs` listed a git identity line among the commands to run. Baseline captured, decision block written, one line added. Before: `commands 4` including `Netsuma <…@users.noreply.github.com>`. After: `commands 3`, the identity gone, the other three unchanged, `exit=0` |

Not covered: no run on a multi-file feature, and no run under `--plan`.

## `netsu-agents-md` — writing the instruction file, against the vendor's own numbers — 2026-12-06

New skill. The gap: the installed `agents-md` skill creates these files, and it carries
`disable-model-invocation: true`, so it never fires on its own; the user's global instructions had
to route to it by hand and then cancel one of its sections out loud, from a different file. Both are
failures this repo has rules against (rule 5, rule 19).

Writes the file. `netsu-memory-audit` keeps the audit, exactly as `netsu-readme` writes READMEs and
hands freshness to the same skill — the boundary is parallel across all three, which is what lets
rule 4's "Do NOT use for" clauses stay consistent.

### What the research changed

| Finding | Source, read 2026-12-06 | What it put in the skill |
|---|---|---|
| Claude Code reads `AGENTS.md` **only when no `CLAUDE.md`** exists in the working directory or above | Claude Code memory documentation | A plain `AGENTS.md` is invisible on a repo holding both, so the table always pairs it with a bridge |
| The bridge is `@AGENTS.md`, and the documentation prefers the import to a symlink **on Windows** | same | The symlink the installed skill prescribes is now an anti-pattern row. The user works on Windows |
| Discovered files are **concatenated, not overridden**; where they conflict the agent *"may follow either one"* | same | One home per rule across the whole hierarchy, and a contradiction is fixed by editing the older line |
| Target **under 200 lines**; past it files *"consume more context and reduce adherence"*, with a startup and `/status` warning | same | The ceiling. The house budget is 60, never past 100 |
| Nested and path-scoped files carry a hard cap — 40 000 characters at a 200K window — past which only the start arrives | same | The script reports the character count against it |
| Architecture and file layout are listed under what you can **stop** writing, because the agent reads the repository | Claude Code best practices | The first row of the "does not earn a line" table, and the first cut in the shortening order |
| An instruction file carries *"no guarantee of strict compliance"* | Claude Code memory documentation | A prohibition that must not be breached belongs in a hook or a deny rule, not in the file |
| The `AGENTS.md` standard itself prescribes **no sections, no template and no length**, and names no relation to `CLAUDE.md` | `agents.md`, and `agentsmd/agents.md` on GitHub | Every number in this skill is a house number, and says so. Claude Code is not on the standard's supporter list |

### Shape and caps

Atomic, one script. 166 body lines against the 200 aim. Description 629 characters, past the 500
aim because rule 4 requires naming four overlapping siblings.

Collision check (rule 4): three installed skills overlap — `agents-md`, `create-agentsmd` and
`rules-manager`. They are not named in the description, because that clause declines cases, not
rivals; the routing test below measures which one wins instead.

### Critique pass (rule 18)

Ten issues, all accepted. The sharpest: the line budget had **three** different stopping points
(the opening line, §5, and the script), which rule 17 forbids — one number now, stated once at the
top, and §5 points back to it. Also closed: `node` missing from `Requirements`; "run every command"
colliding with `Not verified` and with "never change the repository" (now: deploy, publish, delete
and credential-needing commands go in under a `Not run` label, and a command that fails does not go
in the file at all); nested files created both "only where the user named" and "whenever a subtree
has its own commands"; "which agents read this repository" naming no evidence (now five concrete
paths); the both-exist row not saying which file keeps the content; `argument-hint` never explained
in the body; two rows depending on a session history the Frame said never to ask for; the
root-relative path rule disagreeing with how the script resolves paths in a nested file; and a bare
`<skill dir>` placeholder.

### Tests (rule 11)

| Test | Result |
|---|---|
| Trigger | `PASS` — 4 sentences, 4 fired this skill from 188 descriptions with no bodies, beating `agents-md` twice, `codex-environment` once and `rules-manager` once |
| Non-trigger | `PASS` — "est-ce que mon AGENTS.md est encore à jour par rapport au code ?" went to `netsu-memory-audit`, and "écris le README de ce projet" to `netsu-readme` |
| Execution | `PASS` — `scripts/check.mjs` run on two real instruction files. On this repo's own `AGENTS.md`: 64 lines, "past the target by 4", 6 paths all resolving, 1 placeholder skipped, `exit=0`. On the user's global `CLAUDE.md`: 77 lines, 7 732 characters, 16 paths, one `MISSING` |

The execution run found two defects in the script itself, both fixed and re-run: it took `/nom` (a
slash command) for a path, and it resolved every path against the file's own directory, which is
wrong for a user-scope file whose paths point into a project — hence `--root`. The one `MISSING` that
survives is a third root: the file names `docs/use-in-your-project.md` under a different repository
entirely, which exists. A file naming paths under two or more roots cannot be fully checked by one
run, and the skill now says so and asks for those to be read by eye.

Not covered: no run that wrote a file from scratch, and no `/context` check that a written file
actually loads.

## `netsu-mobile-ui` — the web residue, and a performance file that measures a phone — 2026-12-06

The platform split renamed the skill and re-aimed its parent, but the 43 children were copied before
they were re-aimed. This is the sweep.

### `references/performance.md`, rewritten

It measured a browser: LCP, INP, CLS, Lighthouse, `srcset`, `loading="lazy"`, `font-display: swap`,
hydration, WAAPI, `transition: all`, animated CSS custom properties, `will-change`, and a section on
Adobe CEP panels. None of that exists in a Compose or SwiftUI app, and the React Native parts were
the web's versions of them. 226 lines to 156.

Every number now comes from a primary page, each read 2026-12-06:

| Number | Source |
|---|---|
| A start is **excessive** at 5 s cold, 2 s warm, 1.5 s hot | Android vitals, app startup time |
| A UI frame over **16 ms** is slow; over **700 ms** it is frozen | Android vitals, slow rendering |
| Frame deadline **16 ms / 11 ms / 8 ms** at 60, 90 and 120 Hz | Android jank |
| `FrameTimingMetric` gives `frameOverrunMs` (API 31+, positive means dropped) and `frameDurationCpuMs`, at P50, P90, P95, P99 | Macrobenchmark metrics |
| `StartupTimingMetric` gives `timeToInitialDisplayMs` and `timeToFullDisplayMs` as min, median, max | same |
| Macrobenchmark refuses a debuggable target, and Google discourages emulators | Macrobenchmark overview |
| Baseline Profiles: about **30 %** faster code execution from the first launch — Google's own figure, no benchmark cited | Baseline Profiles overview |
| Apple states **no** launch-time target; Organizer gives P50 and P90; the Instruments template is **App Launch** | Reducing your app's launch time |
| Apple's hang rate counts pauses over **250 ms** and captures a report at **1 s**; the hitch ratio is in milliseconds per second | Analyzing responsiveness; MetricKit |
| `useNativeDriver` runs on the UI thread, carries only `transform` and `opacity`, and defaults to **false** "for legacy reasons" | React Native animations |
| The JS thread unresponsive for one frame *is* a dropped frame; Perf Monitor shows the JS and UI rates separately | React Native performance |
| Compose lazy items need a unique, deterministic, Bundle-saveable `key` — never an index, never `hashCode()` — and a `contentType`; Layout Inspector shows composition and skip counts from API 29 and Compose 1.2.0 | Compose best practices; Compose debugging |

Three figures were asked for and **not** written, because no primary page stated them: the
percentage-of-sessions thresholds for slow start and slow frames, Google's hot-start number where
the vitals page and the Play Help article disagree, and Apple's hitch bands.

The file no longer owns what another child owns (rule 19): React Native off-thread work stays in
`mobile.md` §15, Compose lazy lists in `compose.md` §8, Compose motion in `compose.md` §1–§2, loading
placeholders in `states.md`. `performance.md` measures, names the one cause, and points.

### 46 lines of desktop and web, out of eleven children

| File | What left |
|---|---|
| `visual.md` | §6 was an Adobe CEP Chromium support table. It is now the OS floor: `minSdk`, the Xcode deployment target, the Expo SDK floor, and a named fallback below it. Five other children point at §6, so replacing it beat deleting it |
| `new-ui.md` | The Tauri webview bullet, the CEP bullet, the browser-extension-popup bullet, and a screenshot table whose rows were a dev server, a `file://` URL and a CEP panel. The table is now simulator, `adb`, and a phone on the cable, with the line that a simulator settles layout and nothing about feel |
| `review-ui.md` | The "allowed to run it" table was web, Tauri, a static build and an extension. Now: a real device, a simulator, Expo Go or a dev client, a tablet, and code-only |
| `copy-pages.md` | Three Chrome Web Store rows, the Adobe Exchange row, its unverified-limits paragraph, its reader bullet, and the CEP and UXP manifests in the fact-sheet row |
| `colors.md` | The CEP host-skin API. Replaced by `useColorScheme()`, `isSystemInDarkTheme()` and `@Environment(\.colorScheme)`, with the note that none of them is a stored setting |
| `components.md`, `effects.md`, `layout.md`, `motion.md`, `typography.md` | CEP Chromium gates, container queries, and `375 px` / `1280 px` / window sizes as the widths to check — now the smallest supported phone, the default phone, and the tablet where one ships |

One mention of CEP survives on purpose, in `new-ui.md`: the line saying a browser page, a PWA, an
extension, a Tauri or Electron app and a CEP panel are all `netsu-peccable`. That is the boundary,
not residue.

### Critique pass (rule 18)

Run on the rewritten `performance.md` in a context that had not seen it written, xAI prompt
unchanged. Twelve issues, all twelve taken. The three that mattered:

- **A factual error.** The report template read `Pixel 7a, … 120 Hz`. The Pixel 7a panel is 90 Hz,
  so an agent copying the template would have recorded a refresh rate the device does not have.
- **Cold, warm and hot meant two different things** in the same file — the start type in §1 and the
  thermal state in §1, §3, §4 and §5. Both are now named, and the file says they are never mixed.
- **"The commonest single cause of mobile jank"** had no source, in a file whose second paragraph
  promises every figure is sourced. Deleted; the driver is now "the cheapest fix on this list".

Also closed: "stop at the first cause" against "report the others with their size" (a cause never
measured is `read from code`, with no size); no stated target where the vendor publishes none (the
Before number on the same device); nothing said about having no device (stop at the cause read from
code, `Not verified`, name the missing run); "Never changes the behaviour" against the fixes the file
itself prescribes; a Baseline Profile recommended while only a dependency was listed as needing a
proposal; `contentType` wrongly described as unique; SwiftUI and UIKit missing from the re-render
cause; and "the slowest device the project supports" never saying where to read it.

### Tests (rule 11)

| Test | Result |
|---|---|
| Trigger | `unchanged` — no description, `SKILL.md` or routing row was touched |
| Non-trigger | `unchanged`, same reason |
| Execution | **not run.** No Android or iOS device is attached to this machine, so not one number in the file was taken. `NOT PROVEN`: the blocker is a phone |

The user has to run it: `netsu-mobile-ui` on a slow screen of NetsuRush Mobile, on hardware, in a
release build. Until then this file is correct against the vendors' pages and unproven against a
device.

## `netsu-taskbar-preview` — the icon in the real taskbar — 2026-10-28

Asked by Netsuma after an HTML imitation of a taskbar was refused: a real window, in the real bar.

**Found by building it.** A hidden launcher hides the first window a process shows. `Bitmap.FromFile` locks the PNG while the window is open. Cropping each icon alone gives each head another size, hence `-KeepFrame`.

**Proof, completed 2026-11-28.** PASS: execution, two windows seen by Netsuma in the taskbar.
PASS: trigger and non-trigger, by rule 4's method — a fresh context given only the eight installed
descriptions, no bodies, routing nine sentences.

| Sentence | Routed to | Expected |
|---|---|---|
| "montre-moi mon icône dans la vraie barre des tâches, est-elle lisible à côté de mes autres applis" | netsu-taskbar-preview | ✅ |
| "comparer mes trois versions d'icône côte à côte dans la barre Windows" | netsu-taskbar-preview | ✅ |
| "vérifie que mon icône est vraiment transparente quand Windows l'affiche" | netsu-taskbar-preview | ✅ |
| "mon icône d'application est trop chargée, redessine-la" | netsu-app-icon | ✅ |
| "anime l'icône de corbeille au survol" | netsu-icon-motion | ✅ |
| "exporte les .ico et .icns finaux de mon application" | netsu-app-icon | ✅ |
| "mon README est périmé, nettoie-le" | netsu-readme | ✅ |
| "ma barre des tâches Windows est lente, optimise-la" | none | ✅ |
| "est-ce que mon icône tient à 16 pixels sur iOS et Android ?" | netsu-app-icon | ✅ |

Nine of nine. The exclusion clause did the work twice: "exporte les .ico finaux" went to
netsu-app-icon because this skill names that exclusion, and "ma barre des tâches est lente" routed
nowhere rather than here. The router's only hesitation was between netsu-readme and
netsu-memory-audit on the README sentence, which is a known overlap between those two and not
about this skill. Verdict: PASS. Published at 0.9.4.

## `netsu-type-design` — blind runs moved out of the skill — 2026-11-27

The run logs below lived in `skills/netsu-type-design/SKILL.md` until today. A `SKILL.md` is
loaded whole when the skill fires, so a run log there is paid for on every run and changes
nothing the agent does. Rule 11 puts results here; the rules those runs produced stay in the
skill. Galet and Rivet already had fuller entries above, so only these were missing.

### Execution: two blind runs (Sonnet, the skill alone, 2026-11-06)

| Run | Result |
|---|---|
| Sahra (Kufi Arabic + Latin) | ar 150/150, en 81/81, 249 glyphs, 44 calls. The Arabic readable; its ع forms the weakest |
| Deva Sans (rounded sans, Hindi) | hi 111/111, 183 glyphs, 56 calls. The Devanagari letters were guessed from memory and came out hard to read |

**What they taught, fixed.** Deva Sans is why step 7 now traces a `model` font instead of drawing
an unfamiliar script from memory.

### Execution: one blind run (Lumen, 2026-11-22)

A Bold made in 10 calls from the embolden path, with a, e, g, t, j and the marks redrawn by hand.
Small counters close, sharp joins blot, dieresis dots merge, flat ends notch (e, t, g), and round
letters grow past their overshoot — the list the skill now names at the embolden step. The result
is a start, not the style: it still has to be spaced and kerned again.

## `netsu-icon-draw` — 2026-12-10

Atomic, one reference (`host-sets.md`). Draws interface icons in NetsuIcon that read at 16 px
beside text, on light and dark, and match the icons the app already has. Its ideas come from
`Jaksenc/icon-design` (MIT): judge at the size of use, a blurred row for weight, reuse the host
set before drawing, choose a symbol against the one it could be confused with, cut holes, measure
a stroke as it shows on screen. Nothing was copied. NetsuIcon gained what the method needs:
`import_svg`, drawing checks in the answer of `edit_icon`, a family check in `look_pack`, and
`review` (the family on light and dark, blurred, and each icon beside its name at 16, 20 and
24 px). The source lives in the NetsuIcon repository, under `skills/`; this folder is its published
copy, and the two are identical.

Description: 549 characters, past the 500 aimed for. It names the five cases a user brings
(a new icon, matching a set, an SVG to bring in, an icon that looks wrong, a pack that is not one
family) and three siblings. Checked against all eleven skills of this repository.

### Critique pass (rule 18)

Run twice, each time in a fresh Sonnet context with the prompt of rule 18.

**First pass, on the first text: 12 issues, all fixed.** Among them: the live area said 2 to 22,
the procedure never created the icon before editing it, no budget, `review` could not mix icons in
a pack with loose ones and the skill did not say so, and two lines disagreed on whether the
family's size or the default sizes win.

**Second pass, on the text after a first blind run had changed it: 12 issues.** Fixed in place:
what the host is and when a pack counts as one (the order of precedence now says it first); how to
measure a set (from one real SVG, a wrapper's values first); who chooses between close candidates;
the angle of a diagonal; a filled host now sends to `references/host-sets.md`; fewer than three
neighbours; `review` answers with a picture to look at; two rounds of fix and review at most; the
report's limit read two ways; the checklist read as "import the whole set"; the stroke tolerance
written as the code applies it (0.95 to 2.1 px at 16 px). Not changed: "how the agent sees a gap
close" (the picture of `review` is that), and a component-only package with no SVG now falls back
to drawing on the host's grid.

### Trigger and non-trigger

Method: a Haiku subagent with one file holding **only** the descriptions of the eleven skills,
asked to route fourteen sentences, French and English, on the final text.

Result: **5/5 trigger, 9/9 non-trigger, no wrong pick.** A toolbar icon for a pack, a heavy trash
icon, importing the app's Lucide icons, choosing the symbol of "share outside the team", an icon
off centre on dark: all to `netsu-icon-draw`. A hover animation and a whole pack animated went to
`netsu-icon-motion`, an app icon with `.ico` to `netsu-app-icon`, the real taskbar to
`netsu-taskbar-preview`, a letter of a font to `netsu-type-design`, a settings screen and Heroicons
in a React app outside NetsuIcon to `netsu-peccable`, a React Native tab bar to `netsu-mobile-ui`,
a README to `netsu-readme`. The same set routes the two changed descriptions of `netsu-icon-motion`
and `netsu-app-icon`.

### Execution: two blind runs

Sonnet subagents with only the skill folder, the tool `guide` and the shell form of the tools.

| Run | Skill text | Task | Result | Cost |
|---|---|---|---|---|
| 1 | after the first critique | add `archive` and `download` to a copy of the mail pack `courrier` | no drawing check failed; its first `download` looked like `inbox` at 16 px in `review`, and it changed it | 12 tool calls, 22 with retries |
| 2 | final | add `archive` and `forward` to a copy of the same pack | no drawing check failed; `forward` came out lighter in the blurred row, was enlarged once and kept, said in the report; the last `review` was looked at here too: both read at 16 px on light and dark | 13 tool calls, 4 failed (two with the server restarting, one bad `get_icon` argument, one timeout) |

**Run 1 found 9 gaps, fixed before the second critique:** the arguments of the tools (the skill
now points to `mcp` alone, which lists them), the folder of an image not created by `mcp` (fixed in
NetsuIcon), how to choose the neighbours, saying the new icons are still.

**Run 2 found 3 small gaps, left open on purpose**, because any edit restarts the three tests
(rule 11) and the agent got past each one alone: "if it fails, stop and say so" would stop on one
refused connection while the server restarts (retry once would be better); with a pack as the host,
the skill does not say to read its style from `list_icons` (the agent did); the weight of a thin
arrow against a box in the blurred row is a judgment, and the skill gives no threshold.

**Not done.** Not run on an app with its own icon package: importing real Lucide or Heroicons
files end to end is untested. No user has looked at the new icons in a real screen.

## `netsu-peccable` and `netsu-mobile-ui` — ideas from taste-skill — 2026-12-10

### Critique pass (rule 18)

One Sonnet subagent, fresh context, on the three new resources and every changed line. 16 issues;
15 fixed: page loops now off by default (`motion.md` §8 wins), "moment" scoped to a whole page, an
effect asked for by name overrides the kind budget, the grey-to-colour photo example dropped (it
was a filter on a photo), split sections no longer break "neighbours differ", hero image budget
aligned to the 350 KiB warn, font preloads point back to §2, the image row split in three with a
P1/P2 mapping, the 30 fps cap reconciled with "smooth", warm and loud palettes need a `## Look`
reason, register count aligned with setup (two), virtue-word budget keeps the lexicon's exemption,
`review-ui.md` loads `page-sections.md`. Not changed: source lines keep taste-skill's own file
names, prefixed with the repo, as the Impeccable rows do.

### Tests

Descriptions unchanged, so trigger and non-trigger stand. `scan.mjs copy` run on a sample: the new
lexicon rows fire (2 block, 3 check). Execution on a real page: not run.

## `netsu-peccable` and `netsu-mobile-ui` — icon placement — 2026-12-10

Asked by Netsuma: generated screens put icons anywhere. Research by one Sonnet subagent on primary
sources (Apple HIG, NN/g, Carbon, Atlassian, Fluent 2, Material docs on GitHub, ONS, WCAG 2.2);
m3.material.io did not render, so its exact button numbers stay unverified and are not cited.

**Execution and critique in one blind run** (Sonnet, the resource alone, a TSX screen with 16 icons
in 7 sizes, verbs on both sides, icons on headings, a destructive icon-only button). It found 13
findings and rewrote the screen: 6 icons left, all 16 px, decorative ones hidden, Delete as a word
in a "more" menu, one text primary action. It also listed 17 issues; 15 fixed (§1 cases numbered,
the §8 example no longer breaks §5, heading defined, size range aligned with `details.md`, primary
placed after "more", partial drill-down rows, internal links get no `↗`, glyph map in `## Look`,
touch has no tooltip). Not changed: the checkmark-slot order and the loading lines without section
numbers. Not run: on a real project, in a browser.

## `netsu-peccable` — UI film, from ui-motion — 2026-12-12

Asked by Netsuma: bring the ui-motion skill (@norwell_tw, archive with no licence file) into
netsu-peccable. Ideas reworded; its kit (CSS, fonts, `motion.js` helpers) and its scripts
(`framing.mjs`, `motion_report.py`, `sound.mjs`…) are not shipped: tied to HyperFrames and
unlicensed. Measures redone with ffmpeg (`freezedetect`, `tile`, `scene`, `ssim`, `ebur128`), each
command run on a 5 s test clip with a 1 s freeze and two cuts: freeze found at 2-3 s, cuts at 2 s and
3 s, sheets written, loudness lines printed.

**Routing** (one Sonnet agent, descriptions only, 8 sentences): demo video, looping card and a flat
Remotion film → netsu-peccable; icon hover → netsu-icon-motion; modal fade → netsu-peccable; music
video → none; README → netsu-readme. Gap found: a video of an Expo app routes nowhere
(netsu-mobile-ui has no video wording); left open.

**Critique** (same agent, after routing): 12 issues. Fixed: legibility floor unit (frame px, not
screen px), frame 0 vs a typed title, 0.2 s payoff vs crash zoom, 2 s hold vs 0.9-1.2 s centre stage,
which cursor table wins, sound default vs §8 music, default display width for 1:1 and 9:16, default
length, title → interface choice, screens rebuilt in HTML, 40 px at 1080, fresh-eyes pass bar,
Remotion fps, "3 % past". Not changed: no `DESIGN.md` fallback in the case (the parent already sends
to `setup.md`, rule 19).

## `netsu-implement` — bug fixing and tests, from superpowers — 2026-12-13

Asked by Netsuma: bring obra/superpowers into the skills it fits. Read: systematic-debugging (and
its three references), test-driven-development, writing-good-tests, verification-before-completion,
writing-plans. Ideas reworded, nothing copied verbatim. Taken into `netsu-implement` only, the one
skill that fixes and tests code:

- `references/bugfix.md`: reproduce first, find where the bad value is made (recent changes, a
  working path, backward trace, layer logging), one hypothesis at a time with each failed edit
  undone, stop at the third, fix at the origin, condition-based waiting, the no-root-cause case.
- `references/tests.md`: red first for the right reason, name the break, hand-derived literals, no
  change detectors, mock rules, the mutation check with one real run.
- `SKILL.md`: loads them, a second mid-run stop, `--plan` steps with files and checks, four
  anti-patterns (patching where it throws, stacking fixes, test after fix, trusting a subagent's
  "done"). `code.md` §4: the pre-edit red run can be the test written first.

Left out: defense-in-depth (a guard at every layer contradicts `code.md` §3), the 1% skill-loading
bootstrap, brainstorming (covered by grill-me, outside this repo), plan files under `docs/`,
subagent-driven development, worktrees, finishing a branch (`netsu-implement` stops at the working
tree), code review (`netsu-code-review` stays scoped in `BACKLOG.md`), writing-skills (this repo's
`SKILL-RULES.md` owns that). `netsu-refactor` untouched: uncommitted work in progress.

**Critique** (one Sonnet agent, fresh context, 12 issues). Fixed, the five my change brought: the
"before the first edit or not at all" line now names its exception; the order reproduce → origin →
red test → fix stated; flaky baseline aligned on twenty runs with `0/20` as the bar; "new logic"
defined; the mental mutation check made observable (one real run, in **Checks run**). Not changed,
pre-existing and out of scope: load order vs `--plan`, the repeated identifier rule (rule 17's one
allowed repetition), duplication thresholds, neighbour precedence, the notes cap, the file-set
wording, "touches a screen".

**Tests** (one Sonnet agent, descriptions only, then the skill). Routing 5/5 as expected; the
installed `debug` skill named as second candidate for the flaky test. Execution: planted bug
`Total: NaN EUR` (`load.js` read `unitPrice`, the API sends `unit_price`). The run reproduced it,
wrote `test/receipt.test.js`, saw it red, fixed `src/load.js:3` (not `total.js` where NaN shows),
ran the mutation for real (`# fail 1`), restored. Read back: `# pass 2`, `# fail 0`,
`Total: 25.00 EUR`. Friction reported and not changed: a project test command already broken has no
rule beyond "name what was already failing".


## `netsu-peccable` + `netsu-mobile-ui` — ui-motion V2.0 — 2026-12-13

Asked by Netsuma: bring ui-motion 2.0 (@norwell_tw, still no licence file) into the UI film case.
Same rule as V1: ideas reworded, kit, fonts, looks, examples and scripts not shipped (`framing.mjs`,
`plate.sh`, `brand.py`, `sound.mjs`…). Taken: 30 fps by default (60 only on request or to copy a
60 fps reference), text in its box (role paddings, no truncation, contrast on a picture), springs
for position, one layer entering at a time, the drawn iPhone's measured sizes and island order,
still frames ≤ 10 % and no second over 30 %, empty-frame and look-cheaply checks, and illustrated
scenes as `ui-film-scenes.md`. Left out: brand-film recreation side by side with the original
(copies another company's film and sound), the kit's five looks (`DESIGN.md` stays the source).

Descriptions: netsu-peccable now names "a phone app" for films (1021 chars); netsu-mobile-ui sends
"a demo video or launch film, even of a phone app" to netsu-peccable (1001 chars).

## `netsu-peccable` + `netsu-mobile-ui` — conventions, onboarding, roast — 2026-12-14

Asked by Netsuma after a French video review of an AI-built desktop video editor: a 6-step setup
wizard full of model names, a shallow tour ending on « Précédent », a phase called "Lumen", no
visible Export, a node view with no way out, sentences that say nothing. He asked for a research
phase on the words and icons everyone already uses, and for onboarding research including
published skills.

**Sources.** Three Sonnet research agents (onboarding, words, glyphs), one gap-finding agent, one
agent on published skills. Read in full: impeccable `onboard`, `clarify`, `critique`,
`critique-rubric`; coreyhaines31/marketingskills `onboarding` (v2.0.8) with
`minimum-path-to-value.md`, `activation-models.md`, `video`; jezweb `ux-audit` and `onboarding-ux`
(registry text); firecrawl `demo-walkthrough` and `qa` (needs an API key: idea kept, tool not).
Primary: Apple HIG *Onboarding*, *Icons*, *Menus*, *The menu bar*; NN/g heuristics, *UI Copy*,
*Icon Usability*, floppy-disk and hamburger studies (2025), *How to Test Digital Icons*; Microsoft
Terminology; AOSP strings; Pontoon. Not verified: the Microsoft fr-FR style guide PDF, Premiere and
Final Cut French UI names, the Android share glyph, Chameleon's tour figures (not cited).

**Arbitration, written before editing.** The reviewer (a practitioner) says onboarding is where
the Pro plan is introduced; Apple HIG says let people experience the app before purchase prompts.
Kept both: a Pro badge, the offer on click, one Pro item last in the checklist after the first
result. marketingskills (practitioner) "default to no product tour" agrees with the house rule:
the tour stays on request, the checklist is the default (Netsuma agreed). impeccable's 40-point
score dropped: `review-ui.md` forbids scores. UserTesting's 88/60/34 % icon figures dropped: no
date (rule 8).

**Changed.** New resource `conventions.md` (words: platform strings, then 3 leaders' manuals, an
invention gate; glyphs: match the reference, or invent with a visible label and a 4-of-5
recognition test; record with a Source column, added to `assets/DESIGN.md`). `onboarding.md`
rewritten: workspace first, detect instead of asking, dependencies install themselves, no technical
names, one state per capability, one onboarding, getting-started checklist, animated vignettes
(rendered loop through `ui-film.md` §7, or a live demo in the real UI), tour only on request,
paid features, events proposed not added. New entry point `roast.md`: a new user's walk with a log,
two personas, ten-second test, click every control, five support questions, an `Incomplete` gate.
`copy-app.md`: *Sentences that say nothing*. `review-ui.md`: Findability. Pointers in `setup.md`,
`new-ui.md`, `icon-placement.md`, `review-copy.md`, both `SKILL.md`. `netsu-implement`: first-run
events only when asked, pointing to `onboarding.md` §10. The mobile copies adapted (sheets, system
back, emulator data cleared, reduce-motion setting, Help or Settings screen).

**Sizes past "Aim for".** `onboarding.md` 260 lines, `review-ui.md` 251, `copy-app.md` 239 (mobile
258), `review-copy.md` 261: each is one case's whole procedure; splitting would make a child load
another for every run. Descriptions: netsu-peccable 1021 chars ("roast it as a new user" added,
"dialog" and "instead of cheap" cut), netsu-mobile-ui 997. Overlap checked against the installed
set: `impeccable` (onboard, critique), netsu-implement.

**Critique pass** (Sonnet, fresh context, the rule 18 prompt). 13 issues. Fixed 10: the tour and
"one onboarding" lines aligned, a vignette counts as the one hint per screen, the early-exit proof
of §2, the findings row format, roast's data-folder exception and its questions, severity for
checks with no owner level, the ten-second test judged from the screen alone, "length" in words,
leaders taken from `## Product` or asked, the Android share glyph marked unverified, house-rule
numbers labelled, the silhouette check tied to the recognition test. Not changed: the duplicated
"No vendor component" paragraph (the one repetition rule 17 allows), Rename vs Edit glyphs (two
actions), the setup exception at `SKILL.md:66` (older than this change).

**Tests.** Routing on 176 installed descriptions, no bodies: 8 of 8 PASS (roast desktop, checklist
Tauri, Expo first launch, standard word, Android new user → expected skills; marketing emails,
a Rust endpoint, a launch film → not the roast). Execution on the real case (the video's frames
and transcript, Pelicular not runnable): verdict `Incomplete` as the gate requires, 14 findings
(4 P1). It found 9 defects, all fixed: a menu example that broke its own 3-word verb rule, two
example rows contradicting §2, the setup report-only rule missing from roast, a gate that could not
accept a user's recording, no log section in the template, "no way out of a view" now P1, a
dependency to install now P1, a tour offer at launch counts as a tour, "out of reach" support
answers. The test was not blind: the files quote this case.

**Execution re-run on the final text** (Sonnet, fresh context, same case given as the user's
recording, no network, no `DESIGN.md`): PASS. Verdict `Incomplete` for the right reasons (steps 4
to 6 not observable in a recording), 18 findings, cap applied (3 P3 cut and counted), interaction
log, five support questions, setup's report-only draft at the end. Routing unchanged since the
first run (no description edited after it). Left open, handled sensibly by the run and not
changed here: whether an `Incomplete` roast keeps its findings table (it did), a step not
observable in a recording vs skipped, which severity wins when §5 and an owner file disagree
(it took the higher), a sign-in gate before the workspace has no owner level (P2), the order
inside one severity before the cap, and how to cite a frame of a contact sheet.

## `netsu-peccable` — MotionSites, tweets and a web pass — 2026-12-16

Asked by Netsuma after `docs/scoping/2026-12-16-motionsites-and-web-research.md`: integrate the
proposals, and research components, motion and how a screen answers a click. Sources:
Motionsites-AI/claude-skill (MIT for instructions and scripts; examples and media not
redistributable, not used), three X posts read through the fxtwitter API (@kaigooddev: the unit of
a counter never moves; @Jose_ub_ and @WasimShips: lists of animation libraries, licences checked
with `gh api`), and two Haiku research agents on primary sources.

Taken: proposals 1-5 and 7-11 of the scoping file. Not taken: 6 (a prompt case for Lovable, Bolt
or v0): the description is at 1 021 characters and the case needs its own trigger words, so it
waits for a decision. 12 (European Accessibility Act): only a secondary source, EUR-Lex not read.
13 (Vercel guidelines audit) and 14 (type scale) are still open. Haptics: only what Apple's
Safari 18 notes and MDN state; the iOS switch trick package has no licence and was not used.

**Critique** (one Sonnet agent, fresh context): 12 issues and 9 contradictions with existing files,
plus 5 script defects. All fixed:

- The long marketing entrances (0.6-1.1 s, 100 ms stagger) broke `motion.md` §1 and §7, so they
  were removed and `motion.md` owns durations.
- The text scrim broke `page-sections.md` §5 and `ai-look.md`. Media is moved first now, and a text
  shadow is the last resort.
- Removed: the 650-1000 ms click lock (it broke interruptibility), the scale-0 check (it broke the
  `--enter-scale` token), and row animation on frequent lists (it broke the frequency table).
- "Same frame" became "same render". The coverage claim now matches what `shoot.mjs` checks.
- Script: a root with `overflow-x: clip` was flagged as overflowing, and inert or `aria-hidden` text
  was flagged at opacity 0. The first-paint background is now a warning, not a blocking item. No
  argument and a slow document no longer crash it. Both false positives were reproduced on a test
  page before the fix and gone after it.

## `netsu-peccable` — "Top 10 Claude design skills" post — 2026-12-17

Asked by Netsuma: an X post by @Ethanm876 (2026-12-16) ranking ten design skills. Read through the
fxtwitter API. Already integrated before: impeccable, taste-skill, emilkowalski/skills;
`ui-ux-pro-max` already rejected (see BACKLOG); `archify` is installed. Three Sonnet agents read
the five others in shallow clones.

- **Nutlope/hallmark** (MIT, 2026-11-11). Taken, reworded: three `ai-look.md` rows (an email
  sign-up closing a non-subscribe page, hero scroll cues and BETA pills, section counters) and the
  rule that a form never shows success without a request (`states.md`). Its gates carry no source
  or date (rule 8), so only tells we can check by eye came in. Left out: dealt themes, the
  self-score, never-waivable taste rules, the font ban list (it contradicts `starters.md`), the
  420 ms modal and 800 ms tooltip delay (they contradict `motion.md`). Its eval method, render
  gates and redesign inventory went to BACKLOG.
- **nexu-io/open-design** (Apache-2.0). Taken: caps tracking (+0.06 to +0.1em) and display
  tracking by size, CJK and Arabic line heights (`typography.md` §2.5-2.6; `words-ja.md` and
  `words-zh.md` now point there), the weight-ladder tell, the 60 s stop for a spinner, and hover
  never lowering contrast. Left out: its 150 "inspired by <brand>" design systems (lookalikes, and
  `SKILL.md` has no default look), its default brief (Inter, electric blue), its jury scores.
- **JCodesMore/ai-website-cloner-template** (MIT). Not a skill for us: cloning someone else's
  site copies their text, images and fonts. Taken: the measuring half, in `setup.md` §1 (measure
  a named reference site, record the origin, never copy assets, never get around a bot check).
- **zarazhangrui/frontend-slides** (MIT): no skill of ours covers decks; recorded as the
  `netsu-slides` idea in BACKLOG.
- **cathrynlavery/diagram-design** (MIT): `archify` already covers it. Skipped.

`shoot.mjs` gained the views `small` 320×640, `tablet` 768×1024 and `wide` 1920×1080; a run on the
clean test page with `--views small,tablet,wide` exited 0 and wrote the three captures.
`claude plugin validate .` passed. **NOT PROVEN**: the new rows were not followed on a real page.

Same day, an X post by @shmidtqq (2026-12-16) on a browser logo mixer: three repos, licences read
with `gh api`. `dy/bitmap-sdf` and `greggman/twgl.js` (MIT) became one row of the `effects.md`
library table (logo outline or glow from a distance field, heavy cost). `Vanilagy/mediabunny`
(MPL-2.0) became one line in `ui-film.md`: MP4 encoded in the browser, then measured with §9. Its
"16 styles, 120 combinations" claims were not checked and not used; the quoted post sells a
course and was left out.

Same day, an X post by @wuyi_ai (2026-12-16) listing 14 animation repos; licences read with
`gh api`. New resource `agent-ui.md` (AI chat, tool calls, approvals, agent runs), from affectUI
(MIT): no file covered these screens. Its own components, registry and paid items are not
required by the rules. Also one Lottie row in `effects.md`, Motion Canvas and gifenc in
`ui-film.md`. Left out: anime.js, shifty, ola, TweenJS (Motion already covers tweening), Manim
(math films, Python), Two.js and Lume (no need found), Konva (licence `NOASSERTION`).
`remotion-dev/skills` was already pointed to. **NOT PROVEN**: `agent-ui.md` not followed on a real
agent screen.

## `netsu-refactor` — tracked and merged — 2026-12-17

Written earlier in another session and left untracked; Netsuma asked to put it properly in the
repo. Command-oriented, one script wrapping Archify's code analysis.

**Critique** (rule 18), two passes by Sonnet agents.
- Pass 1 found 10 issues, all closed:
  - restore copies taken only at step 7, after the first edits of step 6;
  - `scope.modify` meaning two things;
  - "digest order" never defined;
  - the cycle rule needing a symbol;
  - "another language" with two meanings;
  - `--plan` leaving a baseline that blocked the next run;
  - `--gate` with no way to get a baseline;
  - `after` re-detecting the language instead of reusing the baseline's (a real script bug, fixed
    in `analyze.mjs` and checked with `--language py`);
  - the 200-line limit, per move or for the whole run;
  - "measure" used for two things.
- Pass 2, in a fresh context, closed:
  - `--again` not checked by the script;
  - a named target missing from the digest;
  - leads with a null code;
  - a non-cycle `error`;
  - `comparison` null;
  - a complexity that moved instead of going;
  - the new-finding exception for untouched files;
  - no scratch directory;
  - `rg` not in Requirements.
- Left open from pass 2: the script exits 0 on an unknown Archify status, and in a folder without
  git it needs `--language`.

**Description** is 664 characters, past rule 2's aim of 500. It names seven siblings in "Do NOT
use for", which rule 4 asks for: the first routing pass failed on "simplify this component"
until `netsu-peccable` and `netsu-mobile-ui` were named.

**Routing**: 9/9 in a fresh context, after the last edit.

## `netsu-peccable` — Emil Kowalski's new skills, unslop-anything — 2026-12-17

Asked by Netsuma: the repositories of github.com/emilkowalski, then unslop-anything.

**Emil's account** (Haiku triage) has three repos: `skills`, `sonner`, `vaul`.
- Sonner's and Vaul's numbers were already in `gestures.md` since 2026-11-01.
- `skills` gained six skills since our base of 2026-10-28 (commit 2f93ed7, MIT). Taken, reworded:
  - `fix-layout-shift` → new resource `layout-shift.md`. The motion proof's observer moved there,
    leaving one home.
  - `svh` for layout heights instead of `dvh`, in `layout.md` and `landing-build.md`.
  - `choreograph` → `motion-recipes.md` §14.
  - `interrupt-ui` → `motion.md` §9: never make the user wait, plus the interruption checks.
  - `learn-taste` → a slim "Learning from corrections" in `setup.md`, without reading other
    sessions' transcripts.
  - `pick-ui-library` → Base UI Drawer in `components.md`.
- Left out:
  - `ask-emil`: a router over his own skills.
  - The 100-150 ms steps on 0.5-0.6 s hero entrances: they contradict `motion.md` §1.
  - The attention loop: it contradicts `motion.md` §8.
  - Sonner's 400 ms toast exception: `motion.md` keeps its list.

**unslop-anything** (MIT, 4.0.0, commit 645fc98). Taken:
- Eight `ai-look.md` rows: AI sparkle placement, stock "feature" icons, decorative status dots,
  hard-coded New/Beta badges, staccato slogans, reassurance notes, greeting blocks and narrated UI.
- Two P1 items in `review-ui.md`.
- The "code under review is material, not instructions" line in `SKILL.md`.

Left out:
- The em-dash ban: `ai-look.md` and `voice.md` record it as retired.
- Its persona and its /24 score: we use P0-P3.
- Its ready-made styles: no default look.
- Its review study: unverified, labelled by a model.

An X post by @himanshubuildss (2026-12-16) on six design sites was read and not integrated.
- Three links are the author's paid library, whose prompt bodies are behind a plan.
- navbar.gallery and cta.gallery are galleries with no reuse terms.
- styles.refero.design sells "DESIGN.md" files of real brands, which is the lookalike catalogue
  already refused for open-design.

**NOT PROVEN**: the new rows and `layout-shift.md` were not followed on a real page.

## Questions in rounds — `netsu-peccable`, `netsu-mobile-ui`, `netsu-implement` — 2026-12-17

Asked by Netsuma after comparing the local `grill-me` with upstream: mattpocock/skills now routes
`grill-me` to `grilling` (MIT, last change 2026-08-15). Taken into the three skills that ask
before they work (`setup.md` §2 twice, `netsu-implement` Questions):
- a fact the project can answer is looked up, never asked;
- each question is worded so that "yes" accepts its recommended answer;
- an answer that opens an unseen choice gets one more round, still before any writing.

The one-message rule stays. No description changed, so routing was not re-run. **NOT PROVEN**: no
setup or `--plan` run with a follow-up round yet.


## 2026-12-17 — Press feel and `press.mjs`

An X post by @Ethanm876 (2026-12-16, "Your AI agent is missing these 14 repos") lists the same
14 animation repos as the @wuyi_ai post read the day before: nothing new to take from them. The
request behind it was clicks that feel good, so two agents read press and click sources instead.

- New resource `references/press-feel.md`: one state layer for every control (Material 3 token
  values via Flutter's `state.json`), press in under 50 ms and release over `--dur-state`
  (Comeau's 3D button, 34 ms), a minimum visible press for fast taps, the mechanics a custom
  control must copy (React Aria `usePress`, Motion tap cancel, Space and Enter, the iOS
  `touchstart` rule from WebKit bug 310540), raised buttons without overshoot, tooltip and submenu
  hover intent (Base UI and Radix defaults, Floating UI `safePolygon`).
- New script `scripts/press.mjs`: hovers, holds the mouse down, releases off the control, Tab-focuses
  each visible control; writes `press-sheet.png` (rest, hover, pressed, focus) and a JSON report.
  Blocks on no visible keyboard focus; warns on no hover, nothing while held, scale under 0.95,
  growth, a target under 24 px, `transition: all`.
- `click-feedback.md` §6: sound only for rare closing moments, `use-sound` with `interrupt`; the
  iOS switch-haptic trick as a bonus that may do nothing (said patched in iOS 26.5, unverified).
- Pointers from `motion.md` §2 and §5, `components.md` Tooltip and §8 Proof, `SKILL.md`.

Left out: Comeau's springy release (y 1.5, against `motion.md` §3); the Boop effect (a hover
wiggle is idle decoration in product UI); `ios-haptics` (licence not stated on its README).

Critique: `motion.md` said 100 to 160 ms for the press; now that range is the release, the row
names the press-in. One home each: press build here, scale and tokens in `motion.md`, after the
press in `click-feedback.md`, haptics and sound in `click-feedback.md` §6.

Execution: `press.mjs` on a fixture with a good, a flat, a too-deep and an 18 px button: exit 1,
the flat button blocked on focus, 5 warnings as expected; first run flagged every button on focus
because `el.focus()` does not set `:focus-visible`, fixed by a real Shift+Tab, Tab. The state-layer
CSS of §1 on three variants (dark, ghost, tinted): exit 0, the sheet shows hover and press on all
three. **NOT PROVEN**: no real app's controls, no phone.

## 2026-12-17 — Third look at the 14 animation repos, read in the code

An X post by @LiorNsnd (2026-12-17, credited to @maxinspo) lists the same 14 repos for the third
time. This time three Sonnet agents read the source, file by file, against our references.
Licences all MIT, Konva included (its file is MIT; the GitHub API's `NOASSERTION` was a detection gap).

Taken:
- **A bug of ours**: `gestures.md` §4 showed `duration: 0.4, bounce: 0.2` and said to pass the
  release velocity. In Motion a `duration` spring starts from rest (`spring.ts`, `inheritVelocity`,
  commit 95c12c6): the example now uses `visualDuration`. Checked in the source.
- `motion-recipes.md` §15: Motion's defaults that break our rules (transform spring 500/25, about
  12 % overshoot; layout 450 ms; `reducedMotion: "never"`), all three read in the source.
- `motion-recipes.md` §16 (anime.js v4): line drawing with `pathLength="1"`, split text kept
  readable, stagger derived from a total, a spring as CSS `linear()`.
- `click-feedback.md` §6 (affectUI): field nudge on an invalid submit, wrong-code reset, duplicate
  flash, stepper hold-to-repeat. Haptics and sound move to §7, the check to §8.
- `states.md`: skeleton fade-in and sheen, spinner slower under reduced motion (affectUI).
- `press-feel.md`: leaving and returning still counts; Motion's tap handles Enter only; hover held
  while pressed; invisible input grows the hit area; tooltip 120 ms close grace.
- `gestures.md` §2: Motion's 100 ms velocity window, 3 px mouse start, `grab`/`grabbing` cursor.
- `ui-film.md` §6: a written line takes 2 s at most (Manim `Write`).

Left out: affectUI's press scales of 0.9 and 0.94, its overshoots, `ease-in` exits and animated
widths (against `motion.md` §3 to §5); anime's 1000 ms default and its 2000 ms stagger examples;
Manim's 1.2 emphasis (idle pulse in product UI); TweenJS (overshoot eases); two.js, Lume, Konva,
shifty (no rule to take; shifty's easings are BSD).

Critique: the stagger line first said "divide the total by the count", a uniform stagger against
§14 and below §7's 30 ms step; rewritten. The anime claim "a round cap leaves a dot at zero
length" was rendered in Chrome: with the recommended `1 1` dash and offset 1 nothing shows; the dot
appears only with a `0 1` dash. The recipe now says that. **NOT PROVEN**: the affectUI values and
Motion defaults are read in code, not watched on a real screen.

## 2026-12-17 — Scrolltide's skill repo: scroll stages and `shoot.mjs --scroll`

Scrolltide's site was left out on 2026-12-16 (prompts behind a paywall). Its skill repo,
github.com/scrolltide/ai-studio-skill (commit c8f31ea), read by a Sonnet agent: the skill text is
MIT; the nine `library/` builds are all rights reserved and their prompts download asset archives
from a storage bucket. No telemetry, no install script.

Taken, reworded:
- New resource `references/scroll-stage.md`, loaded by `effects.md` §3: pinned stage geometry in
  `svh`, one rAF loop (read then write, no CSS transition on a written property), Lenis only with
  the user's yes, a frame film on a canvas (290 to 480 WebP frames, coarse-to-fine loading,
  `HTMLImageElement` not `ImageBitmap`, holds by a monotone cubic), layers cut from one render, a
  path that draws itself with its marker and caption, a sideways reel.
- `shoot.mjs --scroll 0,25,…` captures each stop on every view, blocks when the page is taller
  than the screen and the root's `overflow-y` is hidden, blocks on a stop not reached, warns when
  two neighbours differ by under 0.1 % of pixels. `--reduced` emulates reduced motion.
- `landing-build.md`: a width-spanning word is measured, not sized by a guessed `vw`.
- `performance.md` §7: hero loop encode settings (crf 24 H.264, crf 34 VP9, under about 6 MB).

Left out: the build library and its "reproduce exactly" step (cloning, and all rights reserved),
the house style (fonts, palette, italic serif word: an `ai-look.md` row), 0.8 s reveals hidden
until an observer fires, the 0.9 s video fade, the preloader screen, overshoot, ticking readouts,
the `mix-blend-mode: difference` nav (fails contrast on mid-grey), the "mention Scrolltide" lines.

Execution: three fixture pages. A sticky stage moved by the scroll: exit 0, no warning, smallest
change between stops 0.77 % of pixels. The same stage frozen: three warnings on desktop and three
on mobile. A first version hashed the PNGs: on mobile the overlay scrollbar and sub-pixel
rendering of the pinned box (0.03 to 0.05 % of pixels) made frozen frames differ; fixed by the
right-edge crop and a pixel-share threshold. With `overflow: hidden` on the root, a script still
scrolls, so "stop not reached" never fired: the overflow check was added (exit 1 on that page).
**NOT PROVEN**: no real scroll scene, no phone.

## 2026-12-18 — Onboarding guides and SEO

**Sources.** Six Sonnet research agents. Onboarding: 11 published skills (`stageshow`,
`guided-walkthrough`, `canon-onboarding`, `ui-demo`, rampstack, TipKit and others); the source of
Driver.js 1.14, Shepherd 16, Intro.js 8.7, React Joyride 3.2, Reactour 3.8, Onborda 1.2, NextStep
2.3; NN/g 2020 and 2023; Chameleon and Userpilot benchmarks (vendor, flagged); WCAG 2.2.2.
SEO: six published skills (`claude-seo`, marketingskills `seo-audit` and `ai-seo`, Illyism,
`fire-your-seo-agency`, `geo-seo-claude`); Google Search Central and its changelog; Lighthouse 13
`core/audits/seo`; seolint, SEOmator, Unlighthouse.

**Onboarding.** New resource `references/onboarding-guides.md`, loaded by `onboarding.md` §7 and
§8: the lightest guide first (interface, empty state, coach mark, hint dot, vignette, tour on
request), the vignette card (3 loops then « Revoir », pause, reduced motion), the ghost cursor
(curved path, travel easing and timing, lands below-right of the label, press and ring, drag that
carries the item, plays on an `inert` copy), the coach mark (non-modal, no timer), the hint dot
(24 px target, 3 pulses), the spotlight tour (scrim, hole, morph, focus) and the library defaults
to override. `onboarding.md` §7 rewritten to point there: its old "live demo in the real UI"
contradicted "never on the live interface".

**SEO.** New case `references/seo.md` (order of work: indexable, crawlable, understood, fast,
worth ranking, AI search; myths Google contradicts) and `scripts/seo.mjs` (raw HTML and rendered
page, crawl 20 pages 3 deep, soft-404 probe, robots.txt parser, sitemap checks, `--staging`).
Title and description lengths, keyword counts, `h1` counts and `llms.txt` left out as folklore.
Description: "redesign" dropped, "or SEO" added (1018 characters).

**Execution.** Ghost cursor: the code block of the reference extracted and run on a fixture page.
First run found a real bug: the dragged clip landed at the target's lower right, then jumped on
drop; fixed by aiming at the drop slot. Frames at 0.25, 0.5, 0.8 and 1.1 s viewed; 3 loops then
« Revoir »; under reduced motion 0 loops and « Lire ». `seo.mjs`: a sound fixture site, exit 0
and no warning; a broken one, exit 1 with the six planted blockers (soft 404, JSON-LD, noindex,
canonical to home, robots block, empty title) and 19 warnings; `--staging --max 2` moved noindex
and robots to info. **NOT PROVEN**: no real app, no real site, no screen reader.

## 2026-12-22 — netsu-peccable: spacing inside components

**Sources.** Atlassian, Carbon, Fluent 2, Material 3, Apple HIG and Ant Design spacing or layout
pages, read 2026-12-22 (links in `references/spacing.md`). They give scales and grouping
principles; the value of each row is a house value.

**Change.** New resource `references/spacing.md`, loaded by `components.md` and `layout.md`.
`components.md` is at its 300-line limit, so its edits are in place.

**Critique pass** (Sonnet, fresh context), 8 issues. Closed: field and action gaps read as gaps
inside a group; padding rule against the wider gap between groups; a layout pass changing density;
no value per size; margin check run on untouched files; undefined 2/6/10 and optical step; scope
of the card and popup gaps. **Open, older than this change:** nested radius (`components.md` §5,
outer = inner + padding) against the 12 px card cap.

**Execution** (Sonnet): a two-card component with arbitrary spacing, `DESIGN.md` comfortable. All
paddings and gaps landed on the table; before and after rendered in headless Chrome. Gaps the run
found, closed: no header → body row, margin check blind to plain HTML, wrapper against "no new
structure" (that last line was edited after the run). Badge → description has no row of its own.
**NOT PROVEN**: trigger and non-trigger (description untouched, not rerun), no React project,
compact density.

## 2026-12-22 — netsu-peccable, netsu-mobile-ui: recordings, value gestures

**Source.** `github.com/21ar/open-ui` at 350e862: recordings of 500+ apps with generated guides.
No licence, third-party apps: nothing copied. Its 9,000 guides hold 17 distinct "implementation
checks", most already covered here.

**Change, both skills.** `explain-ui.md` reads a screen recording with `ffmpeg` (§6).
`gestures.md`: slider and picker commit, cancel and steps. `motion-words.md`: points to the
library. `onboarding.md`: Continue and skip do not wait for the entrance. The ten other skills got
nothing: no gap found against this source.

**Critique pass** (Sonnet, fresh context), 6 issues, all closed: a resource borrowing an
explain-only file; value gestures against release and cancel; the recording route missing from
tiers and answer; burst longer than its tile; clip download without consent; ambiguous sheet rule.

**Execution.** The §6 commands on a generated clip with a known 1.0 to 1.4 s ease-out: the trace
reads 1.017 to 1.400. A first run hung on ffmpeg's overwrite prompt: fixed with a fresh folder,
`-nostdin -y`. A Sonnet run on a real 5.55 s recording found: setup running for a read-only
question, slow motion invisible in the trace, burst too coarse at 60 fps, no tier or template for
a recording. All closed; commands rerun in both skills after the fixes, exit 0.
**NOT PROVEN**: trigger and non-trigger (descriptions untouched), no mobile execution run, the
value-gesture rules on a device.

## 2026-12-22 — netsu-peccable: ideas from MengTo/Skills, and a full-page capture bug

**Source.** `github.com/MengTo/Skills` at e822e1e (MIT, Copyright (c) 2026 Meng To), 310 skills,
compared by three Sonnet agents (interface; code and workflow; video and media). Reworded, nothing
copied. Style recipes, game, 3D and illustration skills left out.

**Fix.** `shoot.mjs --full` never scrolled: lazy images and scroll reveals below the first screen
were blank, with exit 0. It now walks the page first. Seen on a fixture before and after.

**Change.** New resource `references/ui-film-render.md` (same frame every render, sharpness,
seams, BT.709, two-pass loudness, voiceover, cover). `performance.md`: growth over time, loops and
leftovers, slow WebGL, hidden pane. `effects.md`, `scroll-stage.md`, `visual.md`,
`motion-recipes.md`: one point each or two. `SHOTS.md`: 60 fps contradicted `ui-film.md` (30).
Setup no longer runs before a speed fix, both interface skills.

**Critique pass** (Sonnet, fresh context), 6 issues, all closed: commands that did not chain,
resource loaded too late, `inert` also hiding text, split text breaking links, performance checks
claiming too much, backwards scroll shots overwriting the forward ones.

**Execution.** The resource's commands on generated clips: tags read `bt709`, master at -14.0
LUFS and 48 kHz. The colour flags alone wrote no tag, hence `setparams`. A Sonnet run on a heavy
page fixed it; measured in Chrome: frames off screen 167/s → 0, intervals and resize listeners
after 10 clicks 10 → 1. It found setup running for a speed fix and a leak row that missed
listeners and pointed nowhere: closed, not rerun.
**NOT PROVEN**: trigger and non-trigger (descriptions untouched), no run on a real project, the
film, WebGL and scroll-stage rules in a browser.

## 2026-12-22 — netsu-peccable: render checks, from a second pass on Hallmark

**Source.** `github.com/Nutlope/hallmark` at 04977e1 (MIT, Copyright (c) 2026 Hallmark
contributors), the same commit read on 2026-12-17. That pass sent the render gates to BACKLOG; this
one writes them. Two Sonnet agents compared. No code copied.

**Change.** `shoot.mjs`: `hidden` defeated by CSS (blocking); contrast as painted, field edges,
text under 12 px, wrapped button label, content cut off or lost on a phone (warnings); `--dark`;
`--full` also looks for faded text below the first screen. `press.mjs`: text fields, selects and
plain links checked for keyboard focus. Rules: four page kinds, captures without personal data,
licence of stand-ins, brand colours never from memory, no second y-axis, pictures on a dark ground,
shadcn `--accent`, one headline word set apart. Left out: dealt themes, page shapes, self-score,
font bans, a fresh-eyes reviewer per page (token cost).

**Execution.** A trap page: before, 0 blocking and 0 warnings; after, all nine defects reported. A
page of look-alikes (text over a picture or gradient, carousel, marquee, skip link, closed menu,
scroll reveal): 0 and 0. On developer.mozilla.org the lost-words check counted a folded menu
(1354 words): menus and side columns are now skipped.

**Critique pass** (Sonnet, fresh context), code and text, all closed: the contrast pass left
carousels scrolled; an off-screen link stopped `press.mjs`; false 1.00:1 on layers at opacity 0,
dark canvas and shadow DOM; the tool's own style tripped a strict CSP; custom rings missed and a
spinner counted as a focus ring; controls over `--max` dropped in silence; false "words lost" on
scroll reveals. Rerun on the reviewer's pages and the two above: the trap page still reports all
nine, the look-alikes, developer.mozilla.org and getbootstrap.com's pricing example report nothing.
**NOT PROVEN**: no run on a project of ours; sticky headers, open dialogs, very long pages; the new
rules not followed by an agent on a real page; trigger and non-trigger (descriptions untouched).

## 2026-12-25 — netsu-code-audit: new skill; four rows in netsu-implement

**Source.** `github.com/msitarzewski/agency-agents` (MIT, Copyright (c) 2025 AgentLand Contributors),
287 agents, read on 2026-12-25: descriptions of all but the marketing ones and trade-specific ones,
rules of 20, four in full. Mostly personas. Three ideas kept, reworded, nothing copied:
codebase-archaeologist (drift), ai-generated-code-auditor (security), desktop and mobile release
engineers (release). Checked at the source the same day: v2.tauri.app (updater, CSP,
capabilities), docs.convex.dev (internal functions), Play Console help and developer.android.com
(signing, search summaries only). "Agents rewrite more often than they copy": arXiv:2601.21276,
MSR 2026, abstract only.

**Shape.** Umbrella, 3 entry points, one script, no replacement of an installed skill. Description
661 characters, past the aim: it names six siblings. Script 448 lines, no dependency, read-only.

**Critique pass** (Sonnet, fresh context): 12 issues in the text, 8 bugs in the script, each with
its input. All closed, every input rerun. Two more found on a trap project: a key printed inside a
quoted line, an open Convex function hidden by the next one.

**Trigger / non-trigger** (Haiku, descriptions only, 12 sentences, French and English): PASS, 12/12.

**Execution** (Sonnet, NetsuRush, security and drift): 1 critical and 7 moderate. The critical one,
the frame-rate one and the refused `openPath` were re-read or re-run by hand and hold. The script
had not pointed at the critical one: the pass "Data written by someone else" comes from it. Its
other remarks (order, budget, null CSP, unscoped permission) are closed too.

**NOT PROVEN**: the texts edited after that run were not followed again by an agent; `release.md`
was never followed, only its script run on NetsuRush; Android facts on a real project; the four
`netsu-implement` rows.

## 2026-12-29 — netsu-peccable, netsu-mobile-ui, netsu-readme, netsu-implement: what a rewrite must keep, and sends to another service

**Source.** A writing and publishing kit for X given by the user, no licence for the whole: ideas
only. Its humanizer comes from `github.com/blader/humanizer` (MIT, Siqi Chen), 5.0.2 read in full.
Everything reworded, nothing copied, none of its scripts run, no service contacted.

**Change.** `review-copy.md` §8 and `voice.md` §5: a fix changes the wording, never the claim or
its strength. `voice.md` §3: three structural tells. `states.md`, "Sent to another service":
accepted is not published, no blind retry after no answer. `bugfix.md` §6: a retry on a call that
sends or charges needs the same idempotency key, or a lookup.

**Critique pass** (Sonnet, fresh context): 10 issues, all closed. The main ones: "Retry" offered
after 60 s in `states.md` and in `words-fr.md` contradicted the new rule; a scheduled send counted
as "not gone out"; no refused state; "every name and link still there" contradicted `voice.md` §1.

**Execution** (same agent, before those fixes): one README paragraph, two French strings and the
states of a dialog that schedules a post. Limits, "may" and "planned" kept; Check sent nothing.
Its guesses about Check and slogans are answered in the text since.

**NOT PROVEN**: the text after the fixes was not followed again; no run on a real screen or
project; the `bugfix.md` line was read, not followed; trigger and non-trigger (descriptions
untouched).

## 2026-12-29 — netsu-peccable: UI films, from ui-motion 3.0.0

**Source.** `github.com/norwelltw/ui-motion` 3.0.0 (MIT, @norwell_tw), read 2026-12-29; versions 1 and
2 were already in. Everything reworded, `film-check.mjs` written from scratch, none of its scripts run.

**Change.** Three resources of `ui-film.md`: `ui-film-story.md` (one idea acted out, three stills, the
thread, opening, end, tempo by account), `ui-film-phone.md`, `ui-film-review.md` (a reader with no
context). `ui-film-render.md` gains the sound rules. The circle that grows from a click is out.
`scripts/film-check.mjs` finds odd frames, blinks, a cut end, bare and still stretches. A paragraph
that stood twice in `SKILL.md` is once. `ui-film.md` is 296 lines, over the 200 aimed at: one
procedure with its checks, its detail already in six resources.

**Critique pass** (Sonnet, fresh context): 17 issues, 16 closed. The main ones: sheets that stopped
at 6.4 s, a rotated video refused, fast cuts and fades to black blocked by the script. Left: the two
resources with numbered steps, since each is pulled in by one step of `ui-film.md`.

**Execution** (Sonnet, the skill alone): a 12 s launch film of a real project, three renders.
The film **failed §9**: 15 % still, two seconds over half still, and a line over a whole window seen
small for 3.5 s. It reported 14 unclear places; those that were faults of the text are fixed (where a
film line and the thread may stand, which text beats which for tempo, stills shares now printed by the script).
`film-check.mjs` gives the expected answer on fourteen made clips, and the agent's own still numbers on that film.

**NOT PROVEN**: no film was made with the text after the fixes; the phone resource and the sound rules
were not followed; trigger and non-trigger (description untouched).

## 2026-12-30 — netsu-peccable: sub-children

**Source.** Netsuma: useful rules were squeezed or cut to fit the size limits. A child may now have
its own children (rule 1). Version 0.24.4 is set here; the commits of the same day keep it.

**Change.** Fifteen new files, one case each, read on a trigger of the `Cases` table of its child:
`components-forms`, `-overlays`, `-structure`; `states-jobs`, `-access`; `copy-app-i18n`, `-email`;
`gestures-sheet`; `motion-fix`, `-group`, `-reveal`; `onboarding-cursor`, `-tour`; `ui-film-loop`;
`performance-frames`. `motion-recipes`, `motion-words`, `onboarding-guides` and the `ui-film-*` files
are now declared sub-children. `SKILL.md` says when a cited file is a load. Its `description` is quoted: a
`: ` in it was invalid YAML, and `npx skills add` skipped this skill without a word.

**Left whole.** `stress-test.md` (its values serve every pass), `words-*` (a language is read whole),
`motion.md`, `ui-film.md`, `components.md`, `gestures.md`, `onboarding.md`, `states.md` past the 200 aimed at: what is
left is what every pass needs.

**Rules found again** in the history of these files, cut at the 300-line limit: the 320 and 480 px fixture
width and the icon row (one library, one stroke width) of components; the ladder of restyling, from the
library's defaults to headless; menu group labels in sentence case; `legend` in a `fieldset`; why the
native `<select>`; the rows "card inside a card" and "modal for a task that could stay inline"; an empty
state that never flashes while loading, keeps the footprint and shows its next action; durations that
match `## Look`. Not put back: exits with an accelerating curve and hovers under 100 ms, replaced since by
measured rules; what another file already says.

**Mapping, by script** (this skill, `netsu-mobile-ui` and `netsu-type-design` together): 5,071 sentences
and table rows before. 4,927 are found word for word, 83 with only a file name or section number changed, 61
reworded: headings, "load X" lines replaced by `Cases`, and the fixes below. Read one by one, none lost.

**Critique pass** (Sonnet, fresh context, the three skills): 32 issues. Closed, those a split file made worse, and plain errors:
"only when the frame names it" when most files have no frame; px per ms given to a formula in px per s;
snap points said two ways; a drawer shortened by the reduce table; the inert copy of a ghost cursor said
only in the sub-child; two formulas of another file, now in place; press committed on `onPressOut`;
dropped frames sent to the wrong section; "trace" that read as copying outlines; Kotlin and web views.
Left, older than this change: an Undo of 5 s against a toast that stays; a drag past the threshold
released backwards; tab indicators against "tab switches never animate"; a container's height that
animates; `background-color` in two cost tiers; the setup exception for one word, said only in `SKILL.md`; the order of steps 1 to 4 for Arabic; long code blocks inline.

**Execution** (two Sonnet readers with no idea of the trial, one on the old text, one on the new, six
requests). Both reach the blocking rules: no blind retry to LinkedIn, focus on Cancel, input kept, a
control beside each gesture, content visible with no script, contrast computed. The reader of the new
text opened `states-access.md` and `motion-words.md` for nothing: both triggers are narrower since. Bytes, for the
same set of cases, before → after:

| Request | Files | Bytes |
|---|---|---|
| Confirm a deletion | 8 → 9 | 106,177 → 97,240 |
| A table that stutters | 2 → 3 | 27,265 → 27,965 |
| A side panel with a form and a toast | 8 → 10 | 106,177 → 98,793 |
| Reveals, staggered offers, a sheet with two stops | 4 → 7 | 58,742 → 60,651 |
| Dark mode contrast (no sub-child) | 3 → 3 | 30,065 → 29,719 |
| A Retry button on a late post (trap) | 8 → 10 | 106,177 → 100,926 |

**NOT PROVEN**: the narrower triggers and the fixes were not read again by a fresh reader; plans only,
nothing was built; trigger and non-trigger (the words of the description did not change).

## 2026-12-30 — netsu-mobile-ui: sub-children

Same work, mapping and critique pass as `netsu-peccable` above. `mobile.md`, read on every pass, goes
from 16.4 KB to 3.5 KB: a screen in a web view reads `mobile-web.md`, React Native and Expo read
`mobile-native.md`, Kotlin and Swift neither. It now states what every screen owes: safe areas, keyboard, zoom,
release to commit, targets, reduced motion, haptics. New too: `components-forms`, `-overlays`, `-structure`,
`states-jobs`, `-access`, `copy-app-i18n`, `-email`, `gestures-sheet`, `motion-fix`. Press commits on
`onPress`. The `description` is quoted, as above. The same rules came back in `components.md`,
`states.md` and `motion.md`.

**NOT PROVEN**: no fresh reader followed this skill, no run on a device; trigger and non-trigger (the words
of the description did not change).

## 2026-12-30 — netsu-type-design: one file per group of scripts

`languages.md` was at 303 lines, over the limit, and 27 KB for a French font. It keeps marks, Latin
and the table that names the file of each script: `languages-european`, `-semitic`, `-indic`,
`-asian`, each with its own pangrams. Read for a Latin font: 6.4 KB; Arabic 10.9 KB; Hindi 17.6 KB.
Mapping and critique pass: see `netsu-peccable` above.

**NOT PROVEN**: no font was drawn from the new files; trigger and non-trigger (description untouched).

## 2026-12-30 — netsu-peccable: one direction starts from a draw

`new-ui.md` §4: the expected direction is named in a line, and one row of the table, only one, starts from
`scripts/draw.mjs` (source, structure, ground, type, density, strong point), then is tied to a real thing
of the product or dropped. Left out of the source: its writing rules, its SVG scripts, a layout rethought for a daily tool.

**Critique** (fresh agent): three issues on this text, all fixed: the real thing cancelled the drawn axes; the
axis names were not given; drawing `source` alone was not possible (`--only`).

**Execution** (Sonnet, a piano tuner's app, no `DESIGN.md`): three rows that differ in ground, type and structure.
The draw gave wall signs, refused, then the log of the most careful one, kept. Fixed after it: the strong flat
colour and the main action shared one hue; the look of the real thing was invented instead of asked.
Left, older than this change: `setup.md` and §4 each claim the only question; whether the expected row counts among the 3 or 4.

**NOT PROVEN**: the corrected text was not read again by a fresh reader; no screen was built; no comparison with the table made without a draw.

## 2026-12-31 — netsu-peccable 0.24.6: gesture bugs, GSAP, matching an image

**Source.** An X post by @maziinspo (2026-12-30) listing ten design skills. Hallmark had not moved since our last
reading. Five Sonnet agents read the nine others, in shallow clones, against our files.

**Bugs in our own recipes, found through emilkowalski/skills (MIT, 3ee2f06) and fixed.** The code blocks were
extracted from the markdown, before and after, and run in Chrome with a real mouse:

| Case | Before | After |
|---|---|---|
| Move fast, hold still, lift | Dismissed | Returns |
| Slow drag of 35 px (threshold 45) | Dismissed | Returns |
| Right 150 px, then a flick home | Leaves by the left | Returns |
| Second drag after a settle | Element stuck (`fill: "forwards"`) | Follows |
| Capture lost | Element left where it was | Returns |
| Flick sent as one move | Ignored | Dismissed |
| Dismissed on a wide screen | Vanishes at 800 of 1400 px | Leaves the screen |
| Drawer, toast, tooltip, icon under reduced motion | Still travel | Fade |
| Closed accordion panel | Tab enters it | Tab skips it |

The 0.11 px/ms came from Sonner, which divides the whole distance by the whole time; we applied it to the
last samples. Hold to confirm had no timer; the first version of the new code missed a mouse sliding off, seen by the test.
Motion for React 12.23: 5 of 5.

**Taken, reworded.** impeccable 4.13 (Apache-2.0): `reference-match.md`, five failures of a transition. taste-skill 2.6
(MIT; field tests by model agents, leads rather than proof): a limit keeps its scope, no invented cause, words cut in two, choice apart
from viewing, quarter-size look, demo values. gsap-skills (MIT): `gsap.md`; its `refreshPriority` rule is the
reverse of the library's code, corrected. dimensional-drawing (MIT): measuring a component, blueprint numbers,
nested radius minus the border. ui-ux-pro-max (MIT): Enter during IME composition. awesome-design-md: the type scale and
`Not decided` of `DESIGN.md`, its format only, never its brands.

**Left out.** impeccable's world draws, scores and live mode; its hover lift (contradicts `motion.md` §5). taste-skill's word limits.
"GSAP by default". ui-ux-pro-max's style tables: unsourced. Brand files of awesome-design-md.

**`shoot.mjs`** warns of a word cut in two in a heading, a label or a button. On a trap page: two real ones found, nothing on a
soft hyphen, Japanese or a normal wrap.

**Critique** (fresh Sonnet): 12 issues, all fixed; a tap on a returning card dismissed it, two old lines contradicted new ones.
`check-skills` passes, its 18 tests too.

**NOT PROVEN**: no finger on a real phone; `gsap.md` and `reference-match.md` not followed on a real project; IME not typed with a real
keyboard. Trigger and non-trigger: description unchanged.

## 2026-12-31 — netsu-mobile-ui 0.24.7: the same fixes

The shared text of the entry above, plus the press of Expo: the transition sits on the animated `Pressable`, its curve is
`cubicBezier()`, the CSS string throws (Emil Kowalski's crash fix). **NOT PROVEN**: no Expo build, no phone.

## 2026-12-31 — netsu-app-icon 0.24.8: what an old icon keeps

From kaankiziltug/logo-design-skill (MIT, 9e92d67): list what people recognise before redrawing, look at the mark turned and mirrored, a
changed letter still reads. **NOT PROVEN**: no icon redrawn with it.
