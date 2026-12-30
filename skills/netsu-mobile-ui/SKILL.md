---
name: netsu-mobile-ui
description: "Use when the user wants to design, build, redesign, critique or polish a phone or tablet interface — a screen, component, list, sheet, tab bar, gesture, swipe, haptic, one-handed reach — in React Native, Expo, Compose, Kotlin, Swift: fonts, colours, spacing, dark mode, animation, accessibility, scroll and startup speed, dashboards and stats screens, first-run and onboarding flows, streaks and what brings people back, store screenshots and listings, making it feel premium, not vibe-coded, roasting it as a new user; or write, rewrite, translate or review its text in any language: buttons, labels, errors, empty states, notifications. Sets up DESIGN.md; catches AI-sounding copy and the generic AI look. Do NOT use for a browser page or a desktop app, including a website seen on a phone (netsu-peccable), a README, backend work or logic that changes nothing a user sees, a demo video or launch film, even of a phone app (netsu-peccable), or an icon animation in NetsuIcon (netsu-icon-motion)."
argument-hint: "<screen, component, flow or text to work on>"
---

# NetsuMobileUI

An index for phone and tablet interfaces. Load the one file the request asks for and follow its frame: what it changes, what it never touches, when it stops, what it returns. No file loads unless its case is asked, and another only when the loaded file sends you to it: a row of its `Cases` that applies, or a step that says to load, read or follow it (a file cited as a source or for one value is not a load) — except `references/setup.md`, first whenever no design file exists, though never to explain how something was built or to fix speed.

`references/mobile.md` always loads alongside the case, never instead of it: it is the platform layer under every case (viewport, safe areas, keyboard, tap model, scroll, press, haptics, React Native motion). For Kotlin, `references/compose.md` loads too; add `references/compose-no-material.md` when no `androidx.compose.material*` artifact appears in `gradle/libs.versions.toml` or in any `build.gradle(.kts)`, and where the two differ it wins, over `compose.md` and over every Material mention in this skill, the vendor rule below included. Swift has no platform file: load `mobile.md`, review text by hand, and report `Not verified` for anything only a `.swift` reader could check.

## Pick the case

| The user wants to… | Load |
|---|---|
| Set up or change the project's voice and look (`DESIGN.md`) | `references/setup.md` |
| Build a new screen or app | `references/new-ui.md` |
| Build, fix or restyle a component | `references/components.md` |
| Make it feel premium instead of cheap, template-made or vibe-coded | `references/premium.md` |
| A dashboard, a stats screen, a recap of the user's own figures | `references/dashboard.md` |
| A streak, a daily goal, a badge, a mechanic that brings people back | `references/streaks.md` |
| First launch, onboarding, a getting-started checklist, hints, a tour | `references/onboarding.md` |
| Roast the app, test it as a new user from install to first result | `references/roast.md` |
| Change the look as a whole: tokens, radius, shadows | `references/visual.md` |
| Fonts, text size, wrapping, numbers | `references/typography.md` |
| Colours, contrast, a palette, dark mode | `references/colors.md` |
| Spacing, alignment, grouping, density | `references/layout.md` |
| Animations and micro-interactions | `references/motion.md` |
| Drag, swipe, a sheet that follows the finger, hold to confirm | `references/gestures.md` |
| Write or translate in-app text: buttons, errors, empty states, notifications | `references/copy-app.md` |
| Write a store listing, its screenshots, or release notes | `references/copy-pages.md` |
| Review existing text: "sounds like AI", "too formal", "check the translations" | `references/review-copy.md` |
| Critique a screen: "looks bad", "looks AI-made", "feels off" | `references/review-ui.md` |
| Review a branch or a pull request | `references/review-branch.md` |
| Check or fix accessibility: screen reader, system text size, WCAG, RGAA | `references/accessibility.md` |
| Polish the details of a screen that works | `references/details.md` |
| Make something bolder, calmer or simpler | `references/emphasis.md` |
| Stress-test or harden a component against every state and edge case | `references/stress-test.md` |
| See options or variants to compare | `references/variants.md` |
| Extract shared components or tokens | `references/extract.md` |
| Adapt a screen to another size, to tablet, landscape, or from iOS to Android | `references/adapt.md` |
| Make a slow or janky screen faster | `references/performance.md` |
| A moment of delight | `references/delight.md` |
| An ambitious visual effect | `references/effects.md` |
| Explain how an interface or an effect was built | `references/explain-ui.md` |

A request mixing cases starts with the one that decides the others: a new screen at `new-ui.md`;
text and screens together at `review-ui.md`, which holds the single report. A browser page or a
desktop app is `netsu-peccable`. If no case fits, ask. Resources, loaded by the case files, never
alone: `references/words-<lang>.md` (`fr`, `en`, `es`, `de`, `ja`, `zh`), else `references/words-any.md` — lexicon and typography, one file per language you write; `references/states.md`, what each state shows and says; `references/ai-look.md`, the dated list of generic AI visual choices; `references/voice-registers.md`, voice candidates and device budgets for copy; `references/icon-placement.md`, which elements get an icon, on which side; `references/conventions.md`, the market's word or glyph for a new name. A loaded file may hold a `Cases` table: check each of its rows against the request and the screen, and read the file of every row that applies before writing or judging. Those `references/<file>-<case>.md` files are named there only. `assets/DESIGN.md` is the setup template.

## Requirements

Paths under `scripts/` and `assets/` are relative to this skill's directory; commands are POSIX shell (Git Bash on Windows).

- **A real device, in a release build**, for tap delay, scroll, frame rate, haptics and one-handed
  reach: a simulator and a debug build reproduce none of them. A simulator settles layout, safe
  areas and whether the keyboard covers a field. Capture by screenshot or screen recording and
  attach it; what was not run on a device is `Not verified`, naming the device check.
- `scripts/scan.mjs` needs Node 18 or later. It reads web files and `.kt`/`.kts` for its Compose
  rules; in `copy` mode also Kotlin string classes, `Lang.Fr ->` branches, text given to composables
  and Android `values-xx/strings.xml`. On a Compose project measured 2026-11-01 it extracted 0
  strings: before citing a copy scan, compare its string count with a grep of the project's own
  string resources, and where they differ review by hand and mark the scan `Not verified`.
- `npx expo install`, `npx react-doctor@latest design --verbose` and `./gradlew` download packages:
  ask first. A screen recording is read with `ffmpeg` (`explain-ui.md` §6).

## Rules that hold in every case

**No vendor component reaches a screen.** A library primitive — Material, shadcn, a platform picker — is wrapped once in the project's own component, styled from `DESIGN.md`, and screens import only that wrapper. In a screen this task writes or touches, a direct library import is a `P1` finding; untouched screens are one finding listing the files, never a refactor.

**Read the design file first.** `DESIGN.md`, `VOICE.md` or a style guide the project names; in `PRODUCT.md`, a voice or look decision counts when it states what was chosen and why. No design file: run `references/setup.md` first, when the rule at the top calls for it. Every question, the package downloads of Requirements included, is asked at the start; unanswerable ones go at the end of the report with a recommended answer, and a declined download makes its check `Not verified`.

**Words people say out loud, in every language.** The words of `DESIGN.md` (`### Words we use`), one per concept; any other term for that concept is a finding. **No default look** either: every visual choice comes from `DESIGN.md`, from the project's nearest existing token, or from options the user picked — never chosen silently.

**Never invent, stay in the frame.** No user counts, ratings, testimonials, logos, prices or features the project does not state. Change what the request names, reuse the project's own components and tokens — a wrapper for a library primitive at its first use, any other new shared component at its second — and stop where the loaded file says.

## The report

This page owns the output; the loaded file owns the checks. Same scale, same cap, same table. `P0`
the task cannot be completed, data is lost, or the screen shows raw internals or a false claim ·
`P1` the task is hard or unclear · `P2` annoying, with a workaround · `P3` polish.

**Show it, once.** A capture of the real render on the device, or the scan, before and after; one proof per change. What the skill could not observe is `Not verified`, with what is missing — never inferred from the code and written as seen. The scale and the cap apply to any case that reports findings; a case that builds something returns what it changed and its proof, and uses the scale only for what it could not fix. Findings carry `path/to/file:line`; one root cause is one finding, listing every place it occurs. Sort by severity, cut from the bottom at **15** and say how many were cut. Never padded to reach the cap.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| A Material or library component imported into a screen | Wrapped once in the project's own component |
| A verdict on feel read off the code | `Not verified`, naming the device check |
| A simulator or a debug build called proof | A release build on hardware |
| A browser page or a desktop app worked on here | `netsu-peccable`, said out loud, nothing built |
| A look chosen from nothing: a gradient, glass, Inter | From `DESIGN.md`, or the project's nearest existing token |
| Fifteen findings because the cap is fifteen | As many as are real |

**No vendor component reaches a screen.** A library primitive — Material, shadcn, a platform picker — is wrapped once in the project's own component, styled from `DESIGN.md`, and screens import only that wrapper. In a screen this task writes or touches, a direct library import is a `P1` finding; untouched screens are one finding listing the files, never a refactor.
