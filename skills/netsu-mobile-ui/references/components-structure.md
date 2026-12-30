# Components: tables, cards, tabs, navigation

Sub-child of `references/components.md`, read when the change has a table, a list, a card, tabs, a sidebar or a navigation bar.
Detail only: the frame, the rules of every pass, the proof and the report stay in `components.md`.

## Table and list
- Real `<table>` for tabular data. Numbers right-aligned in `tabular-nums`, text left-aligned.
- Skeleton rows keep the final column widths, so nothing jumps when data arrives.
- 1,000 rows: virtualize or paginate, and show the total. Long tables keep a sticky header.
- Row actions reachable by keyboard. Empty, filtered-empty and error are three different states
  (`references/states.md`), the empty one with the content's footprint.
- Mobile: priority columns or stacked rows, or a visible horizontal scroll. Never a silent clip.

## Card
- Only for a standalone, repeated item (a project, a file). Not the default wrapper for a section.
- No card inside a card; separate with spacing or a divider (React Doctor `no-nested-card-surface`).
- No shell with a title and nothing else (`no-empty-card-shell`), no grid of identical
  icon-title-text cards (`no-uniform-feature-card-grid`).
- One elevation: a border or a shadow. A 1 px border under a wide soft shadow is the ghost card.
- Whole card clickable: one real link stretched with `after:absolute after:inset-0`; inner
  buttons sit above it with `relative z-10`.

## Tabs
- Tabs switch views of one object. Moving between pages is navigation: links.
- `tablist` / `tab` / `tabpanel` with `aria-selected`. Selected shows by more than color.
- Labels of one or two words; long French labels scroll, never truncate silently.
- Switching tabs keeps what the user typed in a panel.

## Sidebar and navigation
- The current page has `aria-current="page"` and a marker beyond color.
- Collapsed to icons: each item keeps its accessible name and gets a tooltip.
- Mobile: a drawer, or a bottom bar of 5 items at most, each with a label.
- Hover never changes its width; the content does not reflow. Provide a skip link to `<main>`.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| A card inside a card inside a card | One surface, spacing inside it |
