# Components: what opens over the page

Sub-child of `references/components.md`, read when the change has a dialog, a confirmation, a toast, a menu, a dropdown or a tooltip.
Detail only: the frame, the rules of every pass, the proof and the report stay in `components.md`.

## Dialog and confirm
- A modal only when the task needs protected focus. Otherwise inline, a popover or a sheet.
- Native `<dialog>` with `showModal()` makes the page behind it inert, but Tab can still leave for
  the browser's toolbar (Chrome, 2026-09-16): wrap focus yourself, as the library dialogs do.
- A title linked by `aria-labelledby`, hidden visually if needed (shadcn: `DialogTitle`, `sr-only`).
- Destructive confirm: the title names action and object ("Supprimer 3 rushs ?"), the button
  repeats the verb ("Supprimer"), and focus starts on Cancel. Template in `references/states.md`.
- Reversible action: an Undo toast instead of a confirm.
- Closing with unsaved changes asks first, or keeps the draft.

## Toast
- For the outcome of the user's own action. An error that needs a fix stays inline, near its source.
- Never takes focus; `aria-live="polite"`. An action or an error does not vanish on a timer; the
  action also exists elsewhere. No toast for what the screen shows, none over the primary action
  or mobile nav.
- One region, mounted once at the document root — never per page or conditional (a second one
  duplicates every toast) — and outside any dialog or portal, since an ancestor with `transform`,
  `filter` or `overflow` makes a stacking context that clips or buries it.
- Fire from the handler or callback, never an effect (StrictMode's dev double-invoke gives two);
  from a server action, return the result and let the client fire it.
- Update in place through a stable id (loading becomes success or error on that id), never stack.
  A promise-bound toast needs a promise that settles. Handle both close signals, dismiss and
  timeout; an action button closes the toast unless its handler prevents it.
- Show about three, queue the rest. Edge offset 32 px desktop, 16 px under 600 px, plus safe-area
  insets. Name the region and give it a shortcut that focuses it. Semantic colours are often
  opt-in: check success and error are not grey, and wire the theme to the app's theme provider.

## Menu and dropdown
- A menu holds actions. Picking a value is a select; a list of pages is navigation.
- Trigger carries `aria-haspopup` and `aria-expanded`. Typeahead jumps to an item.
- Destructive item last, after a separator, in the danger token.
- Portal-rendered, and flips at the viewport edge.
- Group labels in sentence case, not tracked capitals.

## Tooltip
- Extra information only. Never the only place for an action or a required fact.
- Opens on hover and on focus, closes on Escape, stays open while hovered (WCAG 2.2 SC 1.4.13,
  read 2026-09-16). Touch has no hover: put the fact in the UI instead.
- Never repeats the visible label. Never sits on a disabled button (no events). Delays: `press-feel.md` §5.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| A toast region per page, or fired from an effect | One at the root; fire from the handler |
| A modal for a task that could stay inline | Inline, a popover or a sheet |
