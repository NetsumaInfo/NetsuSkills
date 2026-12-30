# Adapt: another screen size, orientation or mobile OS

Make an existing screen work well in a context it was not built for: another phone size, tablet,
landscape, the other mobile OS. Load this only when the user asks to adapt, port or "make it work
on" another device. A desktop window, a browser extension panel or a web version of the screen is
`netsu-peccable` — stop and say so.

## 0. Frame

| | |
|---|---|
| Changes | The named screen's layout, controls and interactions for the target context |
| Never changes | Its features and look, and its content except the shorter labels of §3. The source context keeps working as before |
| Asks first | The target contexts and their sizes, when the request and `## Product` do not say them |
| Stops when | The main task completes in every target context, checked once each |
| Returns | The context table of §1, the changes of §3, the proof |

Adaptation is rethinking for the context, not scaling pixels (impeccable, `reference/adapt.md`,
read 2026-09-17).

## 1. Name the contexts

| Context | Size | Input | Connection | Use |
|---|---|---|---|---|
| Source: phone | 393 × 873 dp | Thumb, on-screen keyboard | Variable | A quick check between tasks |
| Target: tablet, landscape | 1024 dp wide | Two hands, sometimes a keyboard | Variable | Longer sessions, seated |

## 2. What breaks when the context changes

| From → to | Check |
|---|---|
| Small phone → large phone | A primary action that leaves the thumb's reach, text that wrapped at one width and not the other, a sheet whose detent was tuned to one height |
| Phone → tablet or landscape | Stretched single columns, a bottom sheet where a side panel fits, a tab bar on a 1024 dp width, a dialog pinned to the bottom edge |
| Android → iOS | The back gesture and the system back button, the navigation pattern users expect, platform pickers and switches, the safe-area insets (`references/mobile-web.md` §4) |
| iOS → Android | Coarser haptics and many devices with them off, a slower slowest device, `values-xx/strings.xml` for text, the keyboard's `interactive-widget` behaviour (`references/mobile-web.md` §2, §5) |
| Any → a web view inside the app | Viewport, `dvh`, input zoom under 16 px and overscroll (`references/mobile-web.md` §2 to §8). A full browser page is `netsu-peccable` |

## 3. Adapt

- **Layout** through `references/layout.md`: breakpoints where the content stops fitting,
  container queries for panels, single column with the main action in reach on phones.
- **Controls**: hover actions become visible or move into a menu; right-click has a visible
  alternative; targets meet the platform size.
- **Reach on a phone**: the actions used most often sit in the bottom half of the screen, where a
  thumb reaches on the largest phone supported. A primary action in a top corner is a finding.
  Check it one-handed on hardware, not with a cursor — a drag that works with a mouse can be
  unusable with a thumb, and a keyboard that covers the field being typed into shows up nowhere
  else.
- **Tables** on a phone: the key columns, the rest in a detail view; never sideways scrolling for
  the main task.
- **Navigation**: the pattern users expect on that platform (`references/new-ui.md` §5); the
  destinations stay the same.
- **Input**: the right keyboard for each field (`references/mobile-web.md` §5), and the keyboard never
  covering the field being typed into at any size.
- **Text**: the same strings in every context. A shorter label for a small screen is a new
  string, written through `references/copy-app.md` in every language.

## 4. Check each context once

A simulator for each size, and a real device for the one the product ships on most. The main task,
start to end, in each.

A simulator settles layout, safe areas and whether the keyboard covers a field. The tap delay, the
frame rate, rubber-banding, haptics and one-handed reach appear only on hardware
(`references/mobile.md` Requirements). Anything about those checked only in a simulator is
reported `Not verified`, naming the device check it needs.

## 5. Report and proof

```markdown
## Adapt: <screen> to <contexts>

| Context | Main task | Changes |
|---|---|---|
| Phone, 393 dp | Completes | Primary action moved into thumb reach; table → list with detail view |
| Tablet, 1024 dp | Completes | Two columns; the bottom sheet becomes a side panel |
```

Proof: one capture per context of the main task's key step; the `ui` scan with zero `block`;
`hover-only` findings at zero on the screen.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| The phone layout stretched to 1024 dp | Rethought for the tablet task |
| Features cut on mobile to make it fit | The same features, one step away |
| A separate mobile copy of the screen | One screen that adapts |
| A long-press menu as the only path | A visible control doing the same job |
| Breakpoints at device widths | Where the content stops fitting |
| One platform's navigation on both | The pattern each platform's users expect |
| A shorter English label only | A new string in every language |
