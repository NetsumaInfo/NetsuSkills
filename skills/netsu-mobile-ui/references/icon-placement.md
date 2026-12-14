# Icon placement: which elements get an icon, on which side, in which order

A resource. `references/new-ui.md` §3, `references/components.md`, `references/details.md` and
`references/review-ui.md` load it whenever a screen shows icons. Drawing an icon is not here: size
and stroke are in `references/details.md` §2 item 3, a new glyph is `netsu-icon-draw`.

Generated screens scatter icons: one button with an icon and its neighbour without, a chevron on
one row and not the next, an icon before one label and after another, a tile above every heading.
The fix is a decision made once for the whole product, written down, then applied.

Sources, all read 2026-12-10 except where a date is given: Apple HIG pages *Buttons*, *Menus* (change log
2026-06-08), *Toolbars*, *Tab bars*, *Lists and tables*, *SF Symbols*; NN/g *Icon Usability*
(2014-07-27), *Menu-Design Checklist* (2024-06-07); IBM Carbon *Button usage*, *Icons usage*;
Atlassian *Iconography*, *Button usage*; Fluent 2 *Iconography*; Material Components Android
*BottomNavigation*, *TopAppBar*; Material Web *list*, *button*; ONS Design System *Icons*;
WCAG 2.2 SC 1.1.1. Where two systems disagree, the line says so and the product picks.

## 1. Icon or no icon

The default is **no icon**. "Most buttons don't need an icon" (Atlassian); "always consider if an
icon is necessary" (ONS). An icon earns its place when one of these is true:

| Case | Example |
|---|---|
| 1. A standard action whose icon users already know | Search, close, back, add, share, download, settings, delete |
| 2. A toolbar or row with no room for words | A text editor's formatting bar, a table row's actions |
| 3. The icon is the object | A file type, a folder, the user's avatar, a status (error, success) |
| 4. Navigation destinations | A tab bar, a sidebar |

Which glyph a chosen icon draws is `references/conventions.md` §3 to §5: the reference glyph
when one exists, an invented one only after the logged search.

No icon for: a heading (`h1` to `h6`, a toolbar or page title included), a card title, a form label, a paragraph, an action with no
standard symbol ("edit" stays text on Apple's own toolbars), a menu item whose icon you would
have to invent (Apple *Menus*: "don't display an icon if you can't find one that clearly
represents the menu item"). An icon tile above every heading is the `references/ai-look.md` row "Identical feature cards with
an icon on top".

## 2. Rules for a group

A group is a set the eye compares: a menu section, a button bar, a list, a tab bar, a sidebar,
a row of cards, a toolbar.

- **All or none.** Every item of a group has an icon, or none does (Apple *Menus*; Carbon
  *Button usage*). One icon on one button does not mean every button needs one; it means that
  button is alone in its group or the icon goes.
- **Same treatment.** Same size, same style (all outline or all filled), same colour as the
  label, same side.
- **Same action, same icon, everywhere.** Delete is one glyph in the toolbar, the menu and the
  row. Two actions never share a glyph. An action used on more than one screen has its glyph
  written in the `Icons:` line of `## Look`.
- A toolbar is judged per group of §6: all-or-none holds inside each of its groups.

## 3. Side

Pick once, write it in `## Look` (`Icons:` line), apply everywhere. Material and SwiftUI's
`Label` put the icon **before** the label; Carbon puts it **after**. Leading is the default here
unless the design file says otherwise. If it says trailing, verb icons still lead and only the
trailing meanings below trail. No design file: leading, said in the report.

| Position | Holds | Never |
|---|---|---|
| Leading (before the label) | What the action does or what the item is: trash, plus, file type, avatar | A chevron or a "goes somewhere" arrow |
| Trailing (after the label) | Where it goes: `›` opens the next level, `⌄` opens a menu, `↗` leaves the app or opens a new tab; a link to another page of the same app gets no icon | A verb icon (trash after "Delete") |

- One label carries at most one leading and one trailing icon, and a trailing icon only with the
  meaning above.
- A list row: object or status leading, disclosure trailing. A row that drills down gets `›`;
  a row with an info button does not also drill down (Apple *Lists and tables*). Every row of the
  list follows the same pattern; if only some rows drill down, none gets `›` and the rows that
  do are links.
- A checkmark for the current choice sits in a fixed leading slot, reserved on every item so the
  labels stay aligned (Apple *Menus* example).
- A submenu has a trailing caret; a direct command has none (NN/g, menu design).

## 4. Size, gap, alignment

- Icon size follows the text beside it: 16 px with 14 px text, 20 px with 16 px text (Carbon
  *Icons usage*), 16 or 20 px otherwise (`references/details.md` §2 item 3); one size per
  context across the product.
- Gap between icon and label: 8 px (Carbon); a token from the spacing scale, the same in every
  component.
- Centred on the text's line box, not on its baseline (Carbon); stroke weight close to the text
  weight (Apple *SF Symbols*). Optical nudges: `references/details.md` §2 item 2.
- In a vertical list the icons share one column: same slot width even when an item has a
  narrower glyph, so the labels start on one line.

## 5. Icon-only controls

- Only for standard icons or where space forces it (Carbon). Each gets an accessible name in the
  UI language (`aria-label`, `accessibilityLabel`, `contentDescription`) and a tooltip on
  pointer devices (WCAG 2.2 SC 1.1.1; Carbon). On touch the name must be guessable from
  the glyph alone, or the control gets its word.
- A destructive action is never icon-only: it shows its word (Carbon).
- The visible icon stays 16 to 20 px; the hit area reaches the target size
  (`references/components.md`).
- An icon next to its visible label is decorative: hidden from assistive tech
  (`aria-hidden="true"`, `contentDescription = null`).

## 6. Toolbars and action bars

From Apple *Toolbars* unless marked.

1. Sort actions into **3 groups at most** — leading (back, title), trailing actions with the
   "more" menu, the primary action — by function and frequency; fixed space between groups,
   no stray separators inside one.
2. Leading edge: back, close, sidebar toggle, then the title. Trailing edge: the most used
   actions, search, then the "more" menu.
3. **One primary action**, last at the trailing end after the "more" menu, with a text label
   (Done, Save, Send); a leading icon on it only if §1 case 1 applies.
4. Icon actions and text actions sit in separate groups.
5. What does not fit, or is rare, goes in the "more" menu; never a bar that overflows by default.
   Material's top app bar: navigation icon leading, a few actions trailing, the rest in overflow.

## 7. Navigation

- Tab bar: 3–5 destinations, each with an icon **and** a visible label (Material
  *BottomNavigation*; Apple *Tab bars*; NN/g says labels stay visible, not on hover only).
- Selected item: filled icon; the others outline (Fluent 2). The state shows by more than colour.
- Sidebar: all items with icons or none, per section; collapsed to icons only with a tooltip and
  the accessible name kept (`references/components.md`).

## 8. The icon table

Before placing icons on a new screen, and when reviewing one, write this table. A screen whose
icons do not fit it is the "scattered icons" problem.

```markdown
| Group | Element | Icon | Side (leading, trailing, icon-only, none) | Why (§1 case 1–4, or none) |
|---|---|---|---|---|
| Toolbar, group 1 | Back | arrow-left | icon-only | standard, aria-label "Back" |
| Toolbar, group 3 | Export | — | none | primary action, its word |
| Row actions | Rename / Delete | pencil / trash | leading, with word | case 2; Delete keeps its word (§5) |
| Project list | each row | folder · chevron-right | leading · trailing | object · drills down |
| Settings menu | 6 items | none | — | no standard icon for 4 of 6: none for all |
```

Checks on the table: every group all-or-none; one icon per action across the table; trailing
icons only `›`, `⌄`, `↗`; no row whose "Why" is "looks nicer".
