# Mobile: React Native and Expo

Sub-child of `references/mobile.md`, read when the app is React Native or Expo.
Detail only: the frame, the rules of every pass, the proof and the report stay in `mobile.md`.
Section numbers start at 12: other files cite them.

Sources: Emil Kowalski's `mobile-native` and `animate-expo`, read 2026-11-01; not re-checked
against the installed SDK, so check the project's versions before reporting a finding.

## 12. React Native: the tool ladder

Cheapest that works, top to bottom. Reanimated, not core `Animated`: core `Animated` cannot be
gesture-driven without crossing the bridge, and its native driver takes only transform and opacity.

| Need | Tool |
|---|---|
| State change, no gesture (press, toggle); loop or on-mount | Reanimated CSS transition (`transitionProperty`) or animation (`animationName`) |
| Mount, unmount, list reflow | Layout animations: `entering`, `exiting`, `itemLayoutAnimation` |
| Anything a finger touches, or scroll-derived | `useSharedValue` + `Gesture` + `useAnimatedStyle` |
| Screen to screen | Native stack options in Expo Router; never rebuilt in JS |
| Sheet that is its own screen; tab bar | `presentation: 'formSheet'`; `NativeTabs` (`expo-router/unstable-native-tabs`) |
| Context menu, large title, pull to refresh | `Link.Menu` / `Link.Preview` (iOS), `headerLargeTitleEnabled` (iOS), `RefreshControl` |
| UI that follows the keyboard | `react-native-keyboard-controller` (`KeyboardProvider` at the root) |

A shared value is for a continuous or interruptible value; a press scale is a CSS transition.
Lottie for illustration only, Skia for a huge scene. Tabs never slide: `animation: 'none'`.

## 13. Properties

- **`transform` and `opacity` are free.** `width`, `height`, `margin`, `padding`, `flex`, `top`,
  `left`, `gap` re-run Yoga every frame for the node and its siblings. Exception: an absolutely
  positioned element with no children (tab pill, progress fill): nothing else re-lays-out, and the
  corner radius survives where `scaleX` smears it.
- **`transform` is an array and order matters.** `[{ translateY }, { scale }]` scales after the
  move; reversed, the translate is scaled too. Translate first.
- Never `scale(0)`: `scale(0.95)` + `opacity: 0`.
- **Android shadow is `elevation`; animating it re-renders the shadow every frame.** Fade the
  opacity of a pre-shadowed layer.
- **Never animate `BlurView` intensity** (Android re-renders the blur per frame). Crossfade a
  static `BlurView`.
- Text scales: a height measured at default type size is wrong at 200%. Use `onLayout`.

## 14. Springs and easing

A finger was involved: a spring, because it carries velocity through an interruption. Otherwise
timing. Use Apple's two designer parameters, not mass/stiffness/damping.

Default settle `{ duration: 400, dampingRatio: 1 }`; snap back after a drag
`{ duration: 400, dampingRatio: 0.8, velocity }`; sheet or drawer
`{ duration: 300, dampingRatio: 0.8, velocity }`; add `overshootClamping: true` where it must not
pass a hard edge.

Bounce only when the gesture carried momentum (`references/gestures.md` §4). Pass the release velocity.

```js
import { Easing } from 'react-native-reanimated';
const EASE_OUT    = Easing.bezier(0.23, 1, 0.32, 1);      // enter, exit, press
const EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1);     // moving across the screen
const EASE_SHEET  = Easing.bezier(0.32, 0.72, 0, 1);      // sheets
```

Built-in easings are as weak as CSS's; never `Easing.in(...)` on UI. Durations are
`references/motion.md` §2; a screen transition keeps the platform default.

Momentum projection, v in px per s, `decelerationRate` 0.998: `(v / 1000) * 0.998 / (1 - 0.998)`.
Rubber-banding, constant 0.55: `(overshoot * dimension * 0.55) / (dimension + 0.55 * Math.abs(overshoot))`,
as in `gestures-sheet.md`. In a worklet context each
gets `'worklet';` as its first line and nothing else changes.

## 15. Off the JS thread

- **Never `setState` from a gesture or scroll handler**: a React render per frame is the largest
  single cause of jank. Shared value into `useAnimatedStyle`.
- **`scheduleOnRN(fn, ...args)`** from `react-native-worklets` replaces the deprecated
  `runOnJS(fn)(...args)`. Never in `onUpdate` or a scroll handler (60 to 120 calls a second): in
  `onEnd`, or in `useAnimatedReaction` when a value crosses a threshold, comparing with the previous
  value so it fires once.
- **`.get()` / `.set()`, not `.value`**: the React Compiler cannot see through `.value`. Never read
  or write a shared value during render; only in worklets, handlers and effects.
- A function called from a worklet starts with `'worklet';`, or it throws on device only.
- **Memoise gestures** (`useMemo`): a rebuilt one can drop a drag in flight. Gesture Handler v3
  hooks manage their own identity.
- A gesture in a scroll view declares its axis (`activeOffsetX`/`Y`, about 10), or it steals the
  scroll. `onStart` captures the live value (`context.set(translateY.get())`), never the target.

## 16. Press

- Feedback on `onPressIn`, commit on `onPress` (`onPressOut` also fires when the press is cancelled).
  `scale: 0.97`, 100 to 160 ms, as a CSS transition (Reanimated 4) on the pressable itself:
  `Animated.createAnimatedComponent(Pressable)`. On an inner view, `flex`, margins and the touch area
  stop matching what is seen. `setState` on press in/out is fine: twice per press.
- The curve is `transitionTimingFunction: cubicBezier(0.23, 1, 0.32, 1)`, imported from
  `react-native-reanimated`. The CSS string `'cubic-bezier(…)'` throws on render; only keywords
  (`'ease-out'`) work as strings (Emil Kowalski, `animate-expo`, read 2026-12-31).
- Reduced motion: `opacity: 0.8` instead of the scale.
- **`hitSlop`** brings a small icon to 44 pt without growing the visual. Under 44 pt only: on a
  full-size button it takes the taps of its neighbours.
- **`pressRetentionOffset`** (about 16) so slight drift does not cancel the press.
- Ripple only in a Material-styled app; a custom design scales on both platforms.

## 17. Haptics

| Moment | Call |
|---|---|
| A value ticks past a step (picker, slider detent, segmented control) | `Haptics.selectionAsync()` |
| Something snaps home, a detent catches, a drag commits | `impactAsync(ImpactFeedbackStyle.Light)` |
| A heavy object lands, a destructive action fires | `impactAsync(ImpactFeedbackStyle.Medium)` |
| Success or failure | `notificationAsync(NotificationFeedbackType.Success / Error)` |

When and how often: `mobile.md` §2. From a worklet:
`scheduleOnRN(Haptics.selectionAsync)`.

## 18. Reduced motion

`useReducedMotion()`, or `reduceMotion: ReduceMotion.System` in each `withSpring`/`withTiming`
config. Fewer and gentler (`references/motion.md` §6): keep opacity and colour, drop translation,
scale, parallax, overshoot. Screen transitions become `animation: 'fade'`.

## 19. Screens and sheets (Expo Router)

Deeper: `animation: 'default'`. Abandonable task: `presentation: 'modal'`. Short interruption
(picker, filter): `formSheet` with detents. Between tabs: `animation: 'none'`.

`animationMatchesGesture: true` whenever a custom `animation` is set, or the iOS back swipe plays a
different transition than the push. `formSheet` differs by platform (Expo modal docs, read
2026-11-01): Android truncates `sheetAllowedDetents` to three; `sheetGrabberVisible` is iOS only,
so the grabber is never the only "this drags" cue; Android form sheets host no native header or
nested stack (use `modal`); `fitToContents` needs explicitly sized content, a `flex: 1` root has no
height to fit. A custom in-screen sheet is built only when it cannot be its own screen:
`references/gestures.md` §3 and §4 for the release rules.

## 20. Lists and keyboard

- Entrance only for a list the user waits on, 30 to 80 ms a step, 300 ms total, builder memoised
  (`useMemo(() => FadeInDown.duration(250).delay(index * 40), [index])`) or at module scope.
- **Never `entering` on a row of a virtualised list** (`FlatList`, `FlashList`): rows recycle and
  the animation re-fires on every scroll-back. Animate the container once, or `itemLayoutAnimation`.
- Collapsing header: translate content in a fixed-height `overflow: 'hidden'` box, never its height;
  `Extrapolation.CLAMP` on every `interpolate`.
- Keyboard-synced UI: `const { height } = useReanimatedKeyboardAnimation()` into a `translateY`.
  Never `Keyboard.addListener` plus a timing animation: the event reaches JS after the keyboard
  moved, so any duration lags or leads it.

## 21. Setup that fails silently

When "the animation does not run":

- Packages through `npx expo install react-native-reanimated react-native-worklets`. Under
  `babel-preset-expo` the worklets plugin is automatic; a bare RN project adds it by hand, last in
  the list. A missing plugin throws `Failed to create a worklet`.
- `GestureHandlerRootView` and `KeyboardProvider` at the root `_layout`, or gestures and keyboard
  hooks do nothing, no error. Reanimated 4 requires the New Architecture.
- ProMotion iPhones cap third-party animation at 60 fps unless
  `ios.infoPlist.CADisableMinimumFrameDurationOnPhone` is `true`; recent Expo SDKs set it, confirm
  it. The frame budget is then 8 ms.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| `setState` per frame | Shared value into `useAnimatedStyle` |
| `runOnJS`, or `scheduleOnRN` in `onUpdate` | `scheduleOnRN` in `onEnd` or a threshold reaction |
| Animated `height`, `margin`, `flex` | `transform` and `opacity` |
