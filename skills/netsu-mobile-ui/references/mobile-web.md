# Mobile: a screen drawn in a web view

Sub-child of `references/mobile.md`, read when the screen is drawn in a web view: a web app on a phone, Capacitor, a PWA shell, a `WebView` inside the app.
Detail only: the frame, the rules of every pass, the proof and the report stay in `mobile.md`.
Section numbers start at 2: other files cite them.

Sources: Emil Kowalski's `mobile-native` and `animate-expo`, read 2026-11-01; not re-checked
against the installed SDK, so check the project's versions before reporting a finding.

## 2. Viewport baseline

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content" />
```

- `width=device-width, initial-scale=1`: layout at device width, no double-tap-zoom wait.
- `viewport-fit=cover`: paints under the notch and home bar; without it every
  `env(safe-area-inset-*)` is `0px`.
- `interactive-widget=resizes-content`: the keyboard shrinks the layout viewport on Chromium
  Android, so `dvh` and bottom-pinned inputs react as on iOS.

Never `user-scalable=no` or `maximum-scale=1`: an accessibility failure; fix the input font size
(§5). `interactive-widget` support varies: `Not verified` on iOS Safari until seen on a device.

## 3. Viewport units

`dvh`: the visible height, tracks the URL bar; for the app shell, drawers, bottom-pinned UI.
`svh`: the smallest viewport, never overflows or shifts; for a hero or first screen.
`lvh`/`vh`: the largest viewport; overflows under the URL bar, so almost never.

## 4. Safe areas

```css
.app-header { padding-top: env(safe-area-inset-top, 0px); }
.bottom-bar { padding-bottom: env(safe-area-inset-bottom, 0px); }
.sheet      { padding-bottom: calc(1rem + env(safe-area-inset-bottom, 0px)); }
```

Pad what is pinned to an edge: fixed headers, bottom tab bars, toasts, sheets, floating buttons
(a toast at `bottom: 16px` sits under the home indicator). Landscape adds `inset-left`/`right`.

## 5. Inputs and the keyboard

```css
input, textarea, select { font-size: 16px; }   /* iOS Safari zooms on focus below 16px and does not zoom back */
```

To keep a smaller desktop size, set 16 px under `@media (pointer: coarse)` only.

- Code, PIN: `inputmode="numeric"`, `autocomplete="one-time-code"`. Amount: `inputmode="decimal"`.
- `type="email"`, `type="tel"`; usernames, codes, URLs: `autocapitalize="none"`,
  `autocorrect="off"`, `spellcheck="false"`.
- `enterkeyhint="send"`, `"search"`, `"next"`, `"done"`: the return key says what it does.

## 6. Tap model

- **`-webkit-tap-highlight-color: transparent`** once on `html`. It removes the only feedback the
  browser gave, so every tappable element then needs its own `:active` (`references/motion.md` §5:
  scale 0.97, 100 to 160 ms, `ease-out`).
- **`touch-action: manipulation`** on `button, a, [role="button"]`: it never double-tap-zooms, so
  `click` fires without delay.
- **Highlight on down, commit on up.** Feedback starts at `pointerdown` or `:active`; the action
  runs on release inside the element. Drifting past about 10 px (the gesture threshold of
  `references/gestures.md` §2) is not yet a cancel; dragging out of the element and releasing
  cancels, with the highlight clearing as it leaves.
- Targets 44 pt (iOS), 48 dp (Android); drag handles `references/gestures.md` §8.

## 7. Selection and callout

`user-select: none`, `-webkit-user-select: none` and `-webkit-touch-callout: none` on controls only
(button, tab, chip, drag handle). On `body` they block copying addresses and error messages.

## 8. Scroll, overscroll and touch-action

| Surface | Declaration |
|---|---|
| App page with its own scrollers | `html, body { overscroll-behavior: none }` |
| Inner scroller (sheet body, chat list, sidebar) | `overscroll-behavior: contain`: keeps its own bounce, stops chaining to the page |
| JS carousel `pan-y`; vertical sheet handle `pan-x` | `touch-action` names what the browser may still do |
| Custom gesture owning every axis | `touch-action: none`, and only there: users cannot scroll past it |
| Native scroll carousel | `scroll-snap-type: x mandatory` on the track, `scroll-snap-align: start` on slides; no `touch-action` needed |

Leave the page alone where pull-to-refresh is welcome. Never `touchmove` + `preventDefault()` to stop
overscroll: it blocks scrolling and makes the listener non-passive. Scroll-snap beats a hand-built
spring for a plain carousel.

## 9. Hover on touch

Every `:hover` rule sits in `@media (hover: hover) and (pointer: fine)`: the first excludes touch,
the second styluses and Android devices that claim hover. Touch gets `:active`.

## 10. Status bar

```html
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff" />
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0a0a0a" />
<meta name="color-scheme" content="light dark" />
```

The colour at the very top of the page (header background, not brand colour), from `DESIGN.md`.
A theme switched by class: update the tag from script. A PWA repeats it in the manifest.

## 11. Baseline CSS

```css
html {
  -webkit-tap-highlight-color: transparent;
  -webkit-text-size-adjust: 100%;     /* no font inflation in landscape */
  overscroll-behavior: none;          /* drop for a document that wants pull-to-refresh */
}
input, textarea, select { font-size: 16px; }
button, a, [role="button"] {
  touch-action: manipulation;
  -webkit-user-select: none; user-select: none;
}
@media (hover: hover) and (pointer: fine) { /* all :hover rules */ }
```

Ship it with the §2 and §10 tags first.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| `user-scalable=no` to stop input zoom | 16 px inputs |
| `100vh` on a shell or bottom bar | `100dvh`; `svh` for a hero |
| `env(safe-area-inset-*)` with no `viewport-fit=cover` | Both, or the inset is `0px` |
| Ungated `:hover` | `(hover: hover) and (pointer: fine)` |
