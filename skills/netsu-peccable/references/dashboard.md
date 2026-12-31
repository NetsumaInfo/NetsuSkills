# Dashboards and stats screens

Load this when the request names a dashboard, a home screen made of figures, an analytics or
insights screen, a stats tab, a weekly or yearly recap. It owns what goes on the screen and in what
order. `references/layout.md` owns the grid it sits on; `references/colors.md` owns the colours of
the marks; `references/states.md` owns the empty and loading states it asks for. A phone or tablet app — React Native, Expo, Compose, SwiftUI, UIKit — is `netsu-mobile-ui`, which has its own copy of this file.

## 0. Frame

| | |
|---|---|
| Changes | What the screen shows, in what order, and what each figure says |
| Never changes | Where the numbers come from, and the product's palette. A reading may be derived from figures the product already has; its formula goes in the report |
| Asks first | The one decision this screen supports — or, for a recap, the one sentence the user should leave with. Without it, stop |
| Stops when | Every block is level 2 or 3, the decision line is filled, and the screenshot test of §6 is answered |
| Returns | The block table of §6, the strings, the proof |

## 1. One second, not one reading

The test is not whether the screen is complete. It is whether a user who looks at it for one second
knows where they stand and what to do. Nielsen Norman Group puts the first ten seconds of a page as
the ones that decide whether a visitor stays, from Weibull analysis of over 2 billion dwell times on
205 873 pages (nngroup.com, 2011-09-11, data from Liu, White & Dumais, SIGIR 2010) — so a block that
needs reading to be understood is a block that is not read at all.

Which makes this a sorting problem, not a drawing problem. If nobody reads the screen, cut and
promote blocks (§2) before touching a single colour.

## 2. Three levels, and nothing ships at level 1

| Level | The block holds | Example |
|---|---|---|
| 1 | A figure alone | Steps today, sales this week, time on screen |
| 2 | The figure, plus a reading or the action it calls for | "€2 430 — 4 months at your average" · "3 invoices overdue [Chase them]" |
| 3 | Level 2, plus the user's own past or a milestone, in words | "Your longest week yet, 31 km" |

Every block on the screen is level 2 or 3. A level-1 block is either promoted — give it its reading
— or cut. Start writing the screen at level 2: decide the sentence the user should leave with, then
pick the figure that supports it.

A comparison is against the same period before, against the user's own target, or against their own
past — never a peer, and never unlabelled. "+18 % on your week" is a reading; "+18 %" is not.

## 3. Pick the mark, then stop decorating

Bars and lines read; pies, gauges and anything in 3D do not. One exception, and it has to be
earned: a shape that carries the meaning itself — shares of a company drawn as slices of an actual
cake — beats the correct chart. Everything else is the correct chart.

| The question | The mark |
|---|---|
| How much, across a few named things | A bar |
| How it moved over time | A line |
| When it happens | A dense grid, one cell per hour or per day, darker where there is more |
| Look one value up | A table |
| One figure that matters on its own | A tile: figure, unit, period, comparison |

Rules that hold on every mark:

- A figure never appears without its unit and its period. "1 240" is not a number; "1 240 steps,
  today" is.
- The axis starts at zero on bars. A truncated bar axis is a false claim, `P0` on `SKILL.md`'s
  scale. A line axis may start higher only when the axis is labelled.
- 0 out of 3 is 0 %; 0 out of 0 shows no percentage. A change between two rates is in points, not in %.
  A funnel keeps one scale, its step-to-step rates labelled apart. A filter that hides data says so on screen.
- A chart has its reading in one sentence and its values in a table the keyboard reaches; series differ
  by a direct label or a line style, not by hue alone (WCAG 1.1.1, 1.4.1).
- One y-axis per chart. Two units are two small charts, one above the other.
- Colour carries one meaning on the screen. `references/colors.md` chooses the hues; this file only
  requires that one hue never means two things.
- A finding is a row of §6's table whose verdict is `cut` or `promoted`, carried into `SKILL.md`'s
  findings table with its `path:line`.

## 4. Its own measure

The products people quote are the ones that invented the unit: rings closed, green squares, a
readiness score out of 100, a yearly recap the user is the subject of. Spotify reported over 200
million engaged users on Wrapped's first day and over 500 million shares that year (TechCrunch,
2025-12-04, from Spotify's own figures).

A measure earns its name when it is one number, computed the same way every period, that the user
can say out loud. Invent one only when the product can explain it in a sentence; otherwise write
the real quantity, name no measure in the report, and go on to §5.

## 5. The two screens that get forgotten

- **Nothing yet.** Day one, no data. The screen says what will appear here and the one action that
  produces the first figure — never a chart of zeros, never a fake preview.
- **Nothing left.** Everything is done, every bill is paid, the inbox is empty. This is a result,
  not a void: say so, and offer what comes next. `references/states.md` owns both.

## 6. Report and proof

```markdown
## Dashboard: <screen>

Decision it supports: <one sentence>

| Block | Was | Now | Shows | Reading beside it | Verdict |
|---|---|---|---|---|---|
| Balance | 1 | 2 | Tile, €2 430 | "4 months at your average" | promoted |
| Visits | 1 | 2 | Line, 30 days | "+18 % on last month" | promoted |
| Categories | 1 | — | 6-slice pie | — | cut, replaced by a bar list |
```

Proof: a capture of the real screen with real data, and a second with the account empty. Where real
data cannot be shown — a new product, private figures — write `Not verified` and say which.

Then the screenshot test: would this capture, alone, tell someone what the product does, where the
user stands and what to do next? Answer it in one line. A "no" names the blocks at fault; fix those
and capture again before the report is finished.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| Thirty figures and ten charts | The blocks that support one decision |
| A number with no unit, period or comparison | "1 240 steps today, +12 % on your week" |
| A pie, a gauge or a 3D bar | A bar or a line, unless the shape carries the meaning |
| A bar axis that starts at 900 to make the trend look steep | Zero, always, on bars |
| A chart of zeros on day one | What will appear here, and the action that fills it |
| An empty screen when everything is done | The result, stated, and what comes next |
| A metric invented because competitors have one | One the product can explain in a sentence |
| Beautiful and unread | Level 2 first, drawing second |
