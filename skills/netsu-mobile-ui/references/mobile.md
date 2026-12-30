# Mobile: the phone platform layer

What every phone screen owes its platform. `references/adapt.md` owns the layout and responsive
decisions; this file owns the platform layer under them: touch, scroll, safe areas, the keyboard,
haptics. Motion rules stay in `references/motion.md`, pointer rules in `references/gestures.md`; both
are cited, not restated. A Kotlin interface adds `references/compose.md`, and a row of Cases only for a `WebView` inside it.

## Cases

Check each row against the request and the screen. A row that applies: read its file now, before writing or judging.

| If… | Read |
|---|---|
| The screen is drawn in a web view: a web app on a phone, Capacitor, a PWA shell, a `WebView` inside the app | `references/mobile-web.md` |
| The app is React Native or Expo | `references/mobile-native.md` |

## Requirements

- **A real phone** for anything about feel: tap delay, sticky hover, rubber-banding, safe areas,
  the keyboard, haptics, frame rate. Emulation and the simulator reproduce none of them. Web: serve
  on `0.0.0.0`, open the LAN IP, inspect through Safari (Develop, the device) or `chrome://inspect`.
- **Expo Go and the simulator are not performance environments.** A dev build's JS thread is slow
  enough to hide the problems being checked. Judge feel in a release build on the slowest device
  supported.
- **Packages through `npx expo install <package>`**, never `npm install`: it resolves the version
  matching the SDK. Ask before the first run (rule: any new dependency is asked for first).
- Anything checked without a device is reported `Not verified`, naming the device check.

## 1. Principle

Detect capability, never the device: `(hover)`, `(pointer)`, `env()`, `dvh`. A user-agent or width
test guesses. Touch and mouse are not exclusive (iPad trackpad, touchscreen laptop): write for both.

## 2. What every screen owes

- **Safe areas**: pad what is pinned to an edge (headers, tab bars, toasts, sheets, floating buttons).
- **The keyboard** never covers the field being typed in. Each field asks for the right keyboard.
- **Zoom and text size** are never blocked. A height measured at default type size is wrong at 200 %.
- **Highlight on down, commit on up.** Dragging out of the element and releasing cancels.
- **Targets** 44 pt (iOS), 48 dp (Android); drag handles `references/gestures.md` §8.
- **Reduced motion**, fewer and gentler: keep opacity and colour, drop translation, scale, parallax.
- **Haptics.** Same frame as the visual, at the causal moment (the detent catching), not when the animation ends.
  One per user action: never on scroll, per frame, or on an entrance the user did not cause. Never the
  only feedback: off system-wide for many users, silent on most Android hardware.

## Proof

Frame rate, velocity handoff, haptics, safe areas, the keyboard and tap feel need a real phone:
flick it, interrupt it mid-flight, reverse it, run it on the slowest Android. Code reading proves
declarations only; the rest is `Not verified`, naming the device check.

**Last check.** End the report with `Cases that applied: <rows>; files read: <names>`, or `none`. A row
of Cases that applied with its file unread: read it, check the work against it, then finish.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| Haptic per frame, or as the only cue | One per commit, with a visual |
| "Fine in the simulator" | A release build on a real phone, or `Not verified` |
