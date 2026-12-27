# Components: build, fix or restyle

Build a component, repair one, or change how one looks. The order is fixed: contract, semantics,
style, text, proof. Script paths are relative to this skill's directory.

## 1. Read the design file

Read `## Components` and `## Look` in `DESIGN.md`. No design file: run `references/setup.md`
first. A value this file gives as a fallback never overrides one the design file states.

## 2. Find what exists

```bash
ls components.json src/components/ui 2>/dev/null
grep -rlE "from ['\"](lucide-react|react-icons|@heroicons|@tabler/icons-react|@phosphor-icons|@radix-ui/react-icons)" src | head
grep -rnE "@theme|--color-|--radius" src --include=*.css | head -20
grep -rlE "<(Button|Dialog|Select|Table)\b" src --include=*.tsx | head
```

- A component with the same job exists: add a variant or a prop to it. Never a second `Button`.
- shadcn/ui is set up (`components.json`): add the missing primitive with the project's shadcn
  CLI, restyle it from the tokens, then compose. A shadcn file left at its generated defaults is
  the default look, which this skill's parent forbids. Its `Button` has no `isLoading`; loading is `Spinner` + `aria-disabled`,
  with the click ignored in the handler (a `disabled` button drops keyboard focus, see Button).
- Icons come from the library already imported. Never add a second one (React Doctor
  `no-mixed-icon-libraries`). No emoji as an icon (`no-emoji-heading-decoration`). Placement:
  `references/icon-placement.md`.
- Colors, radius and shadows come from the tokens the grep found (Tailwind v4: `@theme`).

**No vendor component reaches a screen.** A library primitive — shadcn, Base UI, Material, a bare
`<select>` — is wrapped once in the project's own component, styled from `DESIGN.md`, and screens
import only that wrapper. A screen that imports a library component directly is a `P1` finding,
whatever the library.

A wrapper owes: the project's tokens for every colour, radius, spacing and font, its words for
every built-in string, its own `size` and `variant` names, and the library's accessibility
behaviour left intact. One that only re-exports is an import with a new name.

Precedence for what goes *inside* the wrapper: what the project already has, then the native
element, then a vetted library. Ask before installing any new dependency. The picks assume
React and Tailwind; for Adobe CEP or Tauri, check compatibility first.

| Job | Pick |
|---|---|
| Unstyled accessible primitives (dialog, popover, menu, select) | `base-ui` |
| Command menu, toasts, OTP input, drawer or bottom sheet | `cmdk`, `sonner`, `input-otp`, Base UI Drawer (keep `vaul` where installed) |
| Springs, layout and exit animation (a hover or fade stays CSS) | `motion` |
| Animated numbers | `NumberFlow` |
| Drag and drop, long lists | `dnd kit`, `Virtuoso` |
| Conditional classes, typed variants, charts | `clsx`, `cva`, `recharts` |

## 3. Write the contract before the code

Load `references/states.md` and `references/spacing.md`. Fill this in the reply or at the top of the story, then build it:

```md
### <ComponentName>
Does: <what the user gets, one sentence>
Props: <name: type = default>, <…>
Sizes: <sm 32 px, md 36 px, lg 40 px>; padding and gaps: <from `spacing.md`>
States: default, hover, focus-visible, active, disabled (reason shown: <…>), loading, error,
        empty (holds data), success (after an action)
Keys: <Tab reaches it, Enter/Space activates, Escape closes, arrows move>
Extremes: long French label, empty, 1,000 items, 12 345 678,90 €
Out of scope: <what it does not do>
```

| Extreme | Fixture | Must hold |
|---|---|---|
| Long French | "Enregistrer les modifications" for "Save changes". French runs 15 to 35% longer than English (Crowdin, LocaleProof, 2026) | No overflow, no button on two lines, truncated text still readable in full |
| Empty | `""`, `[]`, `null`, no avatar | An empty state, never a blank box |
| Many | 1,000 rows, 50 options | Virtualized or paginated, the total shown, search above ~10 options |
| Large numbers | `1234567.89` through `Intl.NumberFormat` | `tabular-nums`, no clipping, locale separators |
| Unbreakable | A 60-character path, `Donaudampfschifffahrtsgesellschaft` | Wraps or truncates with the full value reachable; `min-w-0` on the flex child |
| Scripts | An emoji, an Arabic name in a French sentence, Vietnamese or Thai marks | No clipped marks; user text in `<bdi>` or `dir="auto"` |

## 4. Semantics and keyboard

Native element first. A `div` with `onClick` has no focus, no Enter or Space, and no role.

| Job | Element |
|---|---|
| Do something | `<button type="button">` |
| Go somewhere | `<a href>` |
| One of 2 to 7 visible choices | radio group, or a toggle group |
| One of many | `<select>`, or a combobox when it needs search |
| On/off | checkbox, or `<button role="switch" aria-checked>` |
| Show/hide a section | `<details>`, or a button with `aria-expanded` |
| Modal task | `<dialog>`, or the library's Dialog |

Keys (WAI-ARIA APG patterns, read 2026-09-16):

| Widget | Keys |
|---|---|
| Dialog | Focus moves inside on open; Tab and Shift+Tab stay inside; Escape closes; focus returns to the trigger |
| Menu button | Enter, Space or Down opens on the first item; arrows, Home, End move; Escape closes and returns focus |
| Tabs | Left and Right move between tabs; Tab leaves the tab list for the panel |
| Listbox, combobox | Up and Down move the active option; Enter selects; Escape closes |

- After an item is removed, move focus to the next item or the list heading, never to `body`.
- ARIA only where HTML falls short: `aria-expanded`, `aria-invalid` + `aria-describedby`,
  `aria-busy`, `aria-live`. No `role="button"` where a `<button>` fits.
- **Target size** (read 2026-09-16). WCAG 2.2 SC 2.5.8 (AA): 24×24 CSS px, or spaced so a 24 px
  circle touches no other target; SC 2.5.5 (AAA) and Apple HIG: 44×44; Material 48×48 dp, 8 dp
  apart. Grow the hit area with padding or a pseudo-element; the icon stays 16 to 20 px
  (`no-undersized-icon-button`).
- **Icon-only buttons** get `aria-label` in the UI language,
  with the same verb as the tooltip. A tooltip is not a name.
- **Never reveal an action only on hover.** Tailwind v4 applies `hover:` only under
  `@media (hover: hover)` (upgrade guide, read 2026-09-16), so `opacity-0 group-hover:opacity-100`
  is invisible forever on a touch screen (React Doctor `no-hover-only-reveal`). Add
  `group-focus-within:opacity-100 [@media(hover:none)]:opacity-100`.
- **Every drag has another way.** Reorder, move and resize also work with buttons or the keyboard
  (WCAG 2.2 SC 2.5.7, read 2026-09-17), and a swipe action also sits in a menu.

## 5. Style

- Tokens only: `bg-primary`, `var(--color-accent)`. No hex, no `bg-indigo-500`, no
  `rounded-[20px]` in a component.
- Radius and shadow from `## Look`. Nested surfaces: outer radius = inner radius + padding.
- A focus ring drawn only with `box-shadow` or `ring-*` disappears in Windows high contrast
  (`forced-colors: active`): keep a transparent outline on focus — Tailwind v4
  `focus-visible:outline-hidden` (its `outline-none` removes the outline for good), v3
  `focus-visible:outline-none`, CSS `outline: 2px solid transparent` (Tailwind upgrade guide,
  read 2026-09-17).
- Load `references/ai-look.md` before choosing anything visual.
- Name the transitioned properties: `transition-colors`, `transition-[opacity,transform]`.
  Never `transition-all` or `transition: all`.
- `tabular-nums` on every number that changes or lines up: tables, counters, timers, prices
  (React Doctor `prefer-tabular-numeric-data`).
- A loading button keeps its label and its width, and blocks a second click (React Doctor
  `loading-action-preserves-trigger`):

```tsx
<Button aria-disabled={pending} aria-busy={pending} onClick={() => { if (!pending) save(); }}>
  {pending ? <Spinner aria-hidden /> : <Save />} Enregistrer
</Button>
```

No icon: reserve the spinner's slot, or overlay the spinner and keep the label in place.

- Menus, selects, popovers and tooltips render in a portal, a `<dialog>`, or the popover API.
  Inside an `overflow: hidden` or `overflow: auto` parent, an absolute dropdown gets clipped.
- Old engines: CEP 11 embeds Chromium 88, CEP 12 Chromium 99 (Adobe CEP-Resources); `popover`
  needs Chromium 114, Tailwind v4 targets Chrome 111+ (tailwindcss.com; both read 2026-09-16). In
  a CEP panel use a portal; Tauri renders with the OS webview.

When `DESIGN.md` is silent, use these **fallbacks**, and write the value you picked back into
`## Look`. They are a floor for product UI, not a taste:

| Property | Fallback |
|---|---|
| Control height | The density table of `references/layout.md` §4; touch follows the target sizes above |
| Control radius | 8 to 10 px at most; panels and cards 12 px at most |
| Shadow | None on inline surfaces; one level on overlays (menu, popover, dialog, toast) |
| Border | 1 px, a neutral token |
| Spacing | `references/spacing.md` |
| Duration | 120 to 200 ms, on color, opacity and transform |

Styling happens inside the wrapper (§2), on the library's own class or slot API. When that API
cannot reach the change and more than a few `!important` would be needed, go headless instead:
your own markup on the library's positioning, stacking and gesture handling.

## 6. Text

Every label, placeholder, error, empty state and toast goes through `references/copy-app.md`.
A button is a verb and an object ("Exporter la timeline"), never "OK", "Valider" or "Submit"
alone (React Doctor `design-no-vague-button-label`).

## 7. Per-component checklists

### Button
- One primary per region. Destructive has its own variant, never the primary color.
- `type="button"` unless it submits: a bare `<button>` inside a form submits it.
- Disable with `disabled` or `aria-disabled`; `pointer-events-none` alone still fires from the
  keyboard (React Doctor `no-pointer-disabled-enabled-control`).
- A disabled button gets no hover or focus, so its reason sits next to it as text.
- A focused button that turns `disabled` loses focus to `body` (HTML focus fixup rule). When
  keyboard focus must stay through the wait, use `aria-disabled` and ignore the click.

### Text field and form
- A visible `<label htmlFor>`. The placeholder is an example, never the label.
- Validate on blur. Once a field shows an error, re-validate on change so it clears as it is fixed.
- On submit: focus the first invalid field. Several errors: a summary at the top linking to each.
- The error sits under its field, linked by `aria-describedby`, with `aria-invalid="true"`.
- Right `type`, `inputMode` and `autoComplete`. Never block paste. Never clear input on error.
  iOS Safari zooms into a focused input under 16 px: mobile inputs use 16 px text.
  A growing textarea: `field-sizing: content`, `min-height`, `max-height` (Baseline June 2026).
- Required or optional in words; radios and checkboxes in a `fieldset`; a show button on password;
  read-only stays focusable and copyable, unlike disabled.

### Select and combobox
- 2 to 7 options: radio or toggle group. More: select. Search: combobox. Native `<select>` unless custom rendering is needed; `appearance: base-select` only as an enhancement (Limited, MDN 2026-08-13).
- Combobox focus stays in the input, `aria-activedescendant` on the active option. No match shows
  a message, not an empty popover. The chosen value stays readable when truncated.

### Dialog and confirm
- A modal only when the task needs protected focus. Otherwise inline, a popover or a sheet.
- Native `<dialog>` with `showModal()` makes the page behind it inert, but Tab can still leave for
  the browser's toolbar (Chrome, 2026-09-16): wrap focus yourself, as the library dialogs do.
- A title linked by `aria-labelledby`, hidden visually if needed (shadcn: `DialogTitle`, `sr-only`).
- Destructive confirm: the title names action and object ("Supprimer 3 rushs ?"), the button
  repeats the verb ("Supprimer"), and focus starts on Cancel. Template in `references/states.md`.
- Reversible action: an Undo toast instead of a confirm.
- Closing with unsaved changes asks first, or keeps the draft.

### Toast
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

### Table and list
- Real `<table>` for tabular data. Numbers right-aligned in `tabular-nums`, text left-aligned.
- Skeleton rows keep the final column widths, so nothing jumps when data arrives.
- 1,000 rows: virtualize or paginate, and show the total. Long tables keep a sticky header.
- Row actions reachable by keyboard. Empty, filtered-empty and error are three different states
  (`references/states.md`), the empty one with the content's footprint.
- Mobile: priority columns or stacked rows, or a visible horizontal scroll. Never a silent clip.

### Card
- Only for a standalone, repeated item (a project, a file). Not the default wrapper for a section.
- No card inside a card; separate with spacing or a divider (React Doctor `no-nested-card-surface`).
- No shell with a title and nothing else (`no-empty-card-shell`), no grid of identical
  icon-title-text cards (`no-uniform-feature-card-grid`).
- One elevation: a border or a shadow. A 1 px border under a wide soft shadow is the ghost card.
- Whole card clickable: one real link stretched with `after:absolute after:inset-0`; inner
  buttons sit above it with `relative z-10`.

### Tabs
- Tabs switch views of one object. Moving between pages is navigation: links.
- `tablist` / `tab` / `tabpanel` with `aria-selected`. Selected shows by more than color.
- Labels of one or two words; long French labels scroll, never truncate silently.
- Switching tabs keeps what the user typed in a panel.

### Menu and dropdown
- A menu holds actions. Picking a value is a select; a list of pages is navigation.
- Trigger carries `aria-haspopup` and `aria-expanded`. Typeahead jumps to an item.
- Destructive item last, after a separator, in the danger token.
- Portal-rendered, and flips at the viewport edge.

### Sidebar and navigation
- The current page has `aria-current="page"` and a marker beyond color.
- Collapsed to icons: each item keeps its accessible name and gets a tooltip.
- Mobile: a drawer, or a bottom bar of 5 items at most, each with a label.
- Hover never changes its width; the content does not reflow. Provide a skip link to `<main>`.

### Tooltip
- Extra information only. Never the only place for an action or a required fact.
- Opens on hover and on focus, closes on Escape, stays open while hovered (WCAG 2.2 SC 1.4.13,
  read 2026-09-16). Touch has no hover: put the fact in the UI instead.
- Never repeats the visible label. Never sits on a disabled button (no events). Delays: `press-feel.md` §5.

## 8. Proof

1. Render every state from the contract on one page: a fixture page, a story, or a temporary route
   such as `/_states/<component>`, deleted afterwards unless the user keeps it. Capture it at
   375 px and at desktop width — emulate the width, never resize the window (`references/new-ui.md`
   §8), with the long French label in it (`stress-test.md`), then `scripts/press.mjs` (`press-feel.md` §6).
2. Keyboard only: reach, activate, open, close. Write where focus went after each step.
3. Scan the files you touched. Zero `block` findings. The scan is a regex heuristic that misses
   run-time strings and can flag code: read each finding in context, never auto-fix from it. Then run the margin check of `spacing.md`.

```bash
node <skill dir>/scripts/scan.mjs ui src/components/export-button.tsx
node <skill dir>/scripts/scan.mjs copy src/components/export-button.tsx
npx react-doctor@latest design --verbose   # optional; downloads the package, ask before the first run
```

When `AGENTS.md` forbids running the app, skip steps 1 and 2 and list the states not observed.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| A new `Button` next to the existing one | A variant on the existing one |
| Code first, states added when a reviewer asks | The contract first, every state rendered and captured |
| `<div onClick>` with `cursor-pointer` | `<button type="button">` |
| Row actions at `opacity-0 group-hover:opacity-100` | Also on `focus-within` and on `(hover: none)` |
| An icon button with a tooltip and no name | `aria-label` with the tooltip's verb, hit area to target size |
| "Loading…" replacing the label, the button shrinking | Spinner in the icon slot, same label, same width, `aria-busy` |
| A dropdown clipped by its scrolling parent | A portal |
| `<Select>` from the library imported straight into a screen | Imported once into the project's own component, screens import that |
| A wrapper that re-exports the library component unchanged | Tokens, words and variant names of the project, inside it |
| shadcn files left as generated | Restyled from `DESIGN.md` before anything uses them |
| Hand-built toast, `<div>` dropdown with manual focus, number animated by re-rendering text, 1,000-row `.map`, three-deep className ternaries | `sonner`, `base-ui`, `NumberFlow`, `Virtuoso`, `clsx`/`cva`, after the precedence rule |
| A toast region per page, or fired from an effect | One at the root; fire from the handler |
| `!important` on a dozen library classes | Go headless behind your own abstraction |
| "Done, looks good" with no render | Screenshots of each state, or a list of what was not observed |
