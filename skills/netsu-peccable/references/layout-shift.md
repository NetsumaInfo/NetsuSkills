# Layout shift: find it, fix the cause, prove it gone

A resource. `references/performance.md` §1.3, `references/motion.md` §11 and
`references/states.md` (Loading) load it when content moves that the user did not move: a page
that assembles in jumps, a button that shifts under the finger, a list that jumps on refetch.

Source: Emil Kowalski, `skills/fix-layout-shift/SKILL.md` and `CATALOG.md`,
github.com/emilkowalski/skills (MIT), commit 2f93ed7 of 2026-12-16, read 2026-12-17. Reworded.

## 1. Rules

- **A shift is movement nothing the user did explains**: data arriving, a font swapping, a banner
  appearing, a result landing a second after the click. Content moving *as* the user asks (an
  accordion they opened, a row they added) is the interface answering, not a shift.
- **Fix the cause, never the symptom.** Every fix makes the final size known before the content
  arrives: reserved space, explicit dimensions, matched font metrics, fixed-width numbers, a
  skeleton the size of the content. Never hide, fade or delay content to mask a jump.
- **The element that moved is rarely the cause**: look above or beside it for what changed size.
- **Test slow, cold, at two widths**: DevTools network "Slow 4G", cache disabled, CPU 4× slower
  for the phone width, at 390 and 1440 px, waiting 3 s after load. A pass on a warm fast machine
  proves nothing. On macOS, set scroll bars to always show: overlay scroll bars hide a whole class
  of shift that Windows users see.
- **Measure, then watch**: the Layout Instability API misses transforms, cross-origin iframes,
  elements that grow without moving others, and anything off screen. Record the load too.

## 2. Causes and fixes

| You see | Cause | Fix |
|---|---|---|
| Every text block reflows a few pixels early in the load | Web font swaps over a fallback with other metrics | A fallback `@font-face` with `size-adjust`, `ascent-override`, `descent-override`, `line-gap-override` generated from the real font files (guessed values move the shift); or `font-display: optional` |
| Headings jump, body does not | Display font not preloaded | Preload the one or two fonts used above the fold (`references/typography.md` §4) |
| Icons pop from letters or squares | Icon font | Inline SVG with `width` and `height` attributes |
| Content below an image or video jumps | No intrinsic size | `width` and `height` on `<img>` (plus `height: auto`), `aspect-ratio` on video and iframes, a sized wrapper for avatars and embeds (`min-height` at the usual height) |
| A block appears between two others after load | Rendered only once data says it exists | Decide its place at first render: a reserved slot, or a spot where growth pushes nothing (the end of the page, an overlay) |
| A list collapses to a spinner on filter, sort or page change | Data cleared while refetching | Keep the previous data on screen, dimmed, until the next arrives |
| Rows grow when real content replaces the skeleton | Skeleton bars sized to `font-size`, a fixed row count, other padding | Bars in a box of the `line-height`; count from the page size; the real row component in a loading state, so spacing is shared |
| Table columns re-flow on load or sort | Automatic table layout | `table-layout: fixed` with set widths, `tabular-nums` on numbers |
| A number or timer pushes its neighbours | Proportional digits, or the string grows (9 → 10) | `tabular-nums`, and `min-width` in `ch` for the realistic maximum |
| A button changes width (Save → Saving…, Copy → Copied) | Width from the current label | All labels stacked in one grid cell, the inactive ones `visibility: hidden`; a spinner laid over the hidden label |
| A tab or link shifts when it turns bold | Bold is wider | A hidden bold copy of the text reserves the width |
| A card nudges 1-2 px on hover or selection | A border that exists only in that state | A transparent border in every state, or `outline` / `box-shadow` |
| The submit button drops when an error appears | Error inserted in the flow | One line reserved under each field (`min-height: 1lh`) |
| The page shifts sideways when data arrives or a dialog opens | A scroll bar appears or is removed | `scrollbar-gutter: stable` on `html` |
| A banner or "new version" bar pushes the page | Inserted in the flow after load | Rendered on the server from the first paint, or a fixed overlay; toasts are always fixed |
| A full-height section resizes while scrolling on a phone | `dvh` follows the toolbar as it collapses | `svh` for layout heights; `dvh` only for overlays that must fit the visible area; `width: 100%`, never `100vw` |
| "Sign in" swaps to an avatar, the sidebar flips, the theme icon swaps | State read only on the client | Read it on the server (session, a cookie for the sidebar); a blocking `<head>` script sets the theme before paint; CSS media queries for layout; never `if (!mounted) return null`: render the server-safe version at the same size |
| New items at the top push what the user is reading | Prepended content | A "3 new" pill the user clicks; or keep the reading position by adding the height added to `scrollTop` |

## 3. Proof

Record the same page, same throttling, before and after the fix. Run this before the load or the
interaction, and expect no line after the fix:

```js
new PerformanceObserver((list) => {
  for (const e of list.getEntries()) if (!e.hadRecentInput)
    console.log("shift", e.value.toFixed(4), e.sources.map((s) => s.node?.nodeName + " " + JSON.stringify(s.previousRect) + " → " + JSON.stringify(s.currentRect)));
}).observe({ type: "layout-shift", buffered: true });
```

CLS is the largest session window: shifts less than 1 s apart, a window of 5 s at most, shifts
after input excluded. Or record in the Performance panel and expect an empty Layout shifts track.
