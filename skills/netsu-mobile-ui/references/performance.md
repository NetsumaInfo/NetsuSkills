# Performance: how fast the interface feels

Find what makes a screen slow to appear or slow to respond, fix that, and measure again. Load this
only when the user says a screen is slow, janky, laggy or heavy, or asks for a performance check of
the interface. Server and database speed belong to the project's backend work. A browser page, a
PWA or a desktop app — even one seen on a phone — is `netsu-peccable`, which has its own copy of
this file.

Every figure below was read on 2026-12-06 from the page named next to it.

## 0. Frame

| | |
|---|---|
| Changes | The one bottleneck §2 found, in the named screen: startup work, images, list rendering, recomposition, the animation driver, work on the wrong thread, how the screen requests its data |
| Measured on | **A real device, in a release build.** Not a simulator, not a debug build |
| Never changes | The look, the content, the behaviour, except the stutter or delay being fixed. No rewrite, no new architecture, no caching layer or shared data store unasked |
| Asks first | Which screen, if the user named none. Nothing else. A new dependency, a build change — a Baseline Profile included — or a data change is proposed in the report, never applied |
| Stops when | The measured number has met its target (§1), or the cause is reported with its size. No device run possible: stop at the cause read from code, mark it `Not verified`, and name the device run that is missing |
| Returns | The before and after numbers of §4, and what changed |

Measure first. A fix without a number before and after is a guess.

## 1. Measure, on a device, in a release build

This is a gate, not advice. A debug build has ART optimisations off and the Metro dev bundle in
place, Macrobenchmark **refuses** a debuggable or non-profileable target, and Google discourages
emulators for these numbers (Macrobenchmark overview; Compose performance). A number from a debug
build or a simulator is not a number: write `Not verified` instead.

| What is slow | Measure with | The number that counts |
|---|---|---|
| The app takes long to appear | `adb shell am start -S -W <pkg>/<activity>`, or the logcat line `ActivityManager: Displayed … +3s534ms` | Android vitals calls a start **excessive** at 5 s cold, 2 s warm, 1.5 s hot (Play vitals, launch time). The docs do not say which of `ThisTime`, `TotalTime` and `WaitTime` to read, so quote the `Displayed` line, which is time to initial display |
| The app takes long to appear, iOS | Instruments, **App Launch** template; Xcode Organizer's Launch Time pane | Apple states **no** target. Organizer gives the 50th and 90th percentile — compare releases, not an absolute (Reducing your app's launch time) |
| Scrolling or an animation stutters | Jetpack Macrobenchmark `FrameTimingMetric` | `frameOverrunMs` (API 31+): **positive means a dropped frame**, negative means how much faster the frame finished than its deadline. Emitted at P50, P90, P95, P99, with `frameDurationCpuMs` alongside |
| Scrolling or an animation stutters, iOS | Xcode Organizer's Hitches pane; MetricKit `HitchTimeMetric` | The hitch ratio is in **milliseconds per second** of animation. Apple publishes no good/bad band (Analyzing responsiveness; MetricKit) |
| The interface locks up | Xcode Organizer's hang rate; Android vitals ANR | Apple counts pauses over **250 ms**, and captures a hang report at **1 s or longer**. Android calls a frame over **700 ms** *frozen*, and a user-perceived ANR rate reaches the bad-behaviour threshold at **0.47 %** of daily active users, or **8 %** on one device model (Play vitals) |
| A screen re-renders too much, Compose | Layout Inspector's composition and skip counts (API 29+, Compose 1.2.0+) | A count that climbs while nothing on screen changed (Compose debugging) |
| A screen re-renders too much, React Native | Dev Menu → **Show Perf Monitor** | The **JS** and **UI** frame rates, read separately. The JS thread unresponsive for one frame *is* a dropped frame (React Native performance) |
| Startup is heavy, Android | Macrobenchmark `StartupTimingMetric` | `timeToInitialDisplayMs` and `timeToFullDisplayMs`, reported as min, median and max — not percentiles |

The frame deadline is **16 ms at 60 Hz, 11 ms at 90 Hz, 8 ms at 120 Hz** (Android jank). Design
against the smallest one the device offers, not the one it idles at. Android vitals calls a UI frame
over 16 ms *slow* (Play vitals, slow rendering).

Where a row gives no threshold, the target is the Before number improved on the same device under
the same conditions. Write that in the Target column rather than inventing a bar.

Record the conditions with every number: device model, OS version, build type, the device's
**thermal state** (cool or hot) and, for a launch, the **start type** (cold, warm or hot). Those two
words mean different things in this file and are never mixed: a thermally throttled phone returns
different numbers ten minutes later.

## 2. Find the cause, in this order

Work down the list; the order is cheapest check first, not likeliest cause. Stop at the first cause
whose fix moves the number. A cause you saw in the code but never measured is reported as
`read from code`, with no size attached to it.

1. **Startup work.** Anything on the path to the first frame that does not have to be there:
   work in `Application.onCreate` or the app delegate, a synchronous disk or network read, a
   dependency graph built eagerly. On Android, check whether the project ships a **Baseline
   Profile**: Google states they improve code execution speed by about **30 %** from the first
   launch (Baseline Profiles overview — Google's own figure, no benchmark cited).
2. **Images.** The decoded size matched to the display size, not the source file's: a 4000 px
   photo decoded for a 120 dp thumbnail costs memory and a stutter on every bind. Decoding off the
   main thread, a thumbnail where a thumbnail is shown, and a placeholder that reserves the final
   size so nothing jumps (`references/states.md`, Loading).
3. **Lists.** Items keyed, and the key stable: Compose wants a `key` and a `contentType` that are
   a unique, deterministic, Bundle-saveable `key` — `Int`, `Long` or `String`, never a list index
   and never `hashCode()` — and a `contentType` shared by items of the same kind, so slots can be
   reused; without the key Compose recomposes every item after a move (Compose best practices). `compose.md` §8 owns lazy lists and grids. In React Native, a slow `FlatList` gets
   `getItemLayout`; the docs name FlashList and Legend List as third-party options and recommend
   no list component of their own (React Native performance).
4. **Recomposition and re-render.** Compose: state read higher than it is used, an unstable
   parameter, a lambda allocated on every pass. React Native: a context write that re-renders a
   whole screen on each keystroke. SwiftUI: state read higher than it is used, a body that re-runs
   while its inputs did not change. UIKit: causes 1, 2 and 6 instead.
5. **The animation driver.** React Native's `useNativeDriver` moves the animation to the UI
   thread, so it is "not interrupted by frame drops on the JavaScript thread" — and it defaults to
   **`false`** "for legacy reasons", carrying only non-layout properties, `transform` and `opacity`
   (React Native animations). It is the cheapest fix on this list.
   `mobile-native.md` §15 owns off-the-JS-thread work; `compose.md` §1–§2 owns Compose motion.
6. **Work on the wrong thread.** JSON parsing, a database read, image decoding or a crypto call on
   the main thread (Android, iOS) or the JS thread (React Native). A press answers first, then
   works.
7. **Data requests.** Requests that wait on each other without needing to — fire the independent
   ones together — the same data fetched twice by two screens, a screen that renders empty and
   fills in later. A slow endpoint itself is a finding for the backend.

## 3. Fix

- One cause at a time, then measure again on the same device, at the same thermal state and, for a
  launch, the same start type.
- No change to what the user sees, except the removed stutters and delays.
- A fix that needs a dependency, a build change or a data change is a proposal in the report.

## 4. Report and proof

```markdown
## Performance: <screen>

Conditions: Pixel 7a, Android 15, release build, device cool, 90 Hz

| Measure | Before | After | Target |
|---|---|---|---|
| frameOverrunMs P95, scrolling the list | +14.2 ms | -3.1 ms | negative at P95 |
| Cold start, `Displayed` | 2.8 s | 1.4 s | under the 5 s excessive line |

Cause: every row decoded the full-size photo on the binding thread.
Other causes found, not fixed: <list with sizes>
```

One capture or one pasted measurement per row, taken after the last edit. A number taken before a
later change is stale: take it again. Say which rows came from a device and which from a simulator
or a code read — the latter are `Not verified`, naming the device run that is missing.

## 5. Symptom to fix

| Symptom | Fix |
|---|---|
| Animation stutters in React Native | `useNativeDriver: true`, or a Reanimated worklet (`mobile-native.md` §15) |
| An animation on width, height or position cannot use the native driver | Animate `transform` and `opacity` instead, or move it to the native side |
| Scrolling a list stutters as it grows | Stable keys and `contentType` (`compose.md` §8); `getItemLayout` in React Native |
| The list stutters only on the first pass over new rows | The image decode, not the list: thumbnail size and off-thread decoding |
| The first launch is slow and later ones are not | A Baseline Profile, and work moved off the path to the first frame |
| Every launch is slow | Eager work in `Application.onCreate` or the app delegate |
| A press answers late | The handler does work before it feeds back; answer first, work after |
| The screen jumps while loading | A placeholder at the final size (`references/states.md`) |
| JS frame rate low, UI frame rate fine | The JS thread: parsing, re-renders, a non-native animation |
| UI frame rate low, JS frame rate fine | The native side: overdraw, image decode, blur, a heavy layout pass |
| It is smooth for a minute, then not | Thermal throttling. Re-measure after a cool-down and say so |

## 6. Evidence

- Every fix names the cause from §2 that it addresses, by number. "Refactored the list, feels
  smoother" is not a diagnosis.
- Never conclude "it is fine" from the newest phone in the drawer. The bar is the slowest device
  the project supports, read from its minimum OS version or its stated device list. Nothing stated:
  say so, measure on the slowest device you have, and mark the result as that device's.
- Say which findings were read from code and which were measured. A frame recording or a start
  measurement, not feel, confirms the fix.

## Anti-patterns

❌ Numbers from a debug build or a simulator → ✅ Release build, real device, or `Not verified`.
❌ `useNativeDriver` set blindly → ✅ When §2 points at the driver: set it, or say why you cannot.
❌ A list index as the lazy-item key → ✅ Unique, deterministic, Bundle-saveable. Never the index.
❌ The full-size photo decoded for a 120 dp thumbnail → ✅ Decode at the size shown, off the main thread.
❌ `remember` sprinkled around "for performance" → ✅ The measured cause, fixed.
❌ A rewrite to another architecture → ✅ One cause, one fix, measured.
❌ "It feels faster now" → ✅ Before and after, with the device and the build named.
❌ A Baseline Profile added because it is 30 % → ✅ Only when startup is the measured cause.
❌ One smooth scroll called proof → ✅ `frameOverrunMs` at P95, or the hitch ratio.
❌ A number taken before the last three edits → ✅ Stale evidence is not evidence.
❌ Measuring a hot device and calling it the floor → ✅ Note the thermal state, or cool it down first.
