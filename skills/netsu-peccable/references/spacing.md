# Spacing inside components

Padding and gaps inside a component, and between like components (cards, grouped buttons, a
trigger and its popup). Values in `DESIGN.md` win, then the project's own component tokens; these
are the fallbacks. Column: the density in `## Look`; when it names none, the one matching the
control heights already in the code, comfortable in an empty project. Never switch density
unasked. Write the values picked back into `## Look`.

## Values

px (Tailwind v4: divide by 4). Padding is the same for every size; only the height changes.

| Where | Compact | Comfortable |
|---|---|---|
| Button, inline padding | 12 | 16 |
| Input and select, inline padding | 8 | 12 |
| Badge and tooltip, block × inline | 2 × 8 | 4 × 8 |
| Menu: around the list, then item inline | 4, 8 | 4, 8 |
| Table cell, inline padding | 8 | 12 |
| Card padding | 16 | 24 |
| Dialog padding | 24 | 24 |
| Toast padding | 12 | 16 |
| Label → field, title → description | 4 | 8 |
| Header → body, field → field | 16 | 16 |
| Text → actions | 16 | 24 |
| Buttons of one group | 8 | 8 |
| Avatar or large icon → text | 12 | 12 |
| Card → card in a list or grid | 12 | 16 |
| Trigger → its popup | 4 | 4 |

Control heights and table rows: `layout.md` §4. Icon → label: `icon-placement.md`. Target size:
`components.md` §4.

## Rules

- **The parent owns the space around a component.** A component ships padding and inner `gap`,
  never an outer margin; the screen or a stack spaces it with `gap` (Carbon, *Stacking*).
- **A container's padding is at least the gap inside its groups** (house rule).
- **Same kind, same spacing.** Two cards, two rows or two dialogs never differ (Material 3,
  *Similarity*; Atlassian, *Group by similarity*).
- **2, 6 and 10 px are exceptions**: 2 for the block padding of a badge or tooltip, 6 and 10
  around an icon to align it on the 4 px grid (Fluent 2 ramp; Atlassian `space.025` to
  `space.075`). Everything else stays on the project's scale.
- **Optical correction moves one side by 2 px**, the side that looks off, after seeing the render
  (Atlassian, *Use optical adjustment*).
- **One system per project.** A project already on Material, Fluent, Carbon, Atlassian or Ant
  keeps that system's tokens; never mix values from two of them.

## Margin check

```bash
grep -nE '\bm[tblrxyse]?-[0-9]|margin(-[a-z]+)?:' <the files you touched>
```

Read each hit. A margin on the component's root element is a finding; a margin between its own
children becomes a `gap`.

## Sources

Read 2026-12-22. The guides give scales and grouping principles; the value chosen for each row is
a house value on their 4 and 8 px bases.

- https://atlassian.design/foundations/spacing
- https://carbondesignsystem.com/building-blocks/foundations/spacing/overview
- https://fluent2.microsoft.design/layout
- https://m3.material.io/foundations/layout/grids-spacing/spacing
- https://developer.apple.com/design/human-interface-guidelines/layout
- https://ant.design/docs/spec/layout
