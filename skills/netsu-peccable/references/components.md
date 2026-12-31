# Components: build, fix or restyle

Build a component, repair one, or change how one looks. The order is fixed: contract, semantics,
style, text, proof. Script paths are relative to this skill's directory.

## Cases

Check each row against the request and the screen. A row that applies: read its file now, before writing or judging.

| If… | Read |
|---|---|
| The change has a text field, a form, a select or a combobox | `references/components-forms.md` |
| It has a dialog, a confirmation, a toast, a menu, a dropdown or a tooltip | `references/components-overlays.md` |
| It has a table, a list, a card, tabs, a sidebar or a navigation bar | `references/components-structure.md` |

## 1. Read the design file

Read `## Components` and `## Look` in `DESIGN.md`. No design file: run `references/setup.md`
first. A value this file gives as a fallback never overrides one the design file states.
The user gives an image to match: load `references/reference-match.md`.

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
| Width | The component in 320 px and 480 px boxes on the states page | Nothing overflows its box |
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
- Radius and shadow from `## Look`. Nested surfaces: inner radius = outer − border − padding.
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
| Icons | 16 to 20 px, one library, one stroke width |
| Spacing | `references/spacing.md` |
| Duration | 120 to 200 ms, on color, opacity and transform |

Styling happens inside the wrapper (§2), on the library's own class or slot API. When that API
cannot reach the change, climb only as far as needed: the library's defaults, then an inline
`style`, then classes on its parts, whose cascade needs `!important`. More than a few
`!important`: go headless instead, your own markup on the library's positioning, stacking and
gesture handling, wrapped in your own abstraction.

## 6. Text

Every label, placeholder, error, empty state and toast goes through `references/copy-app.md`.
A button is a verb and an object ("Exporter la timeline"), never "OK", "Valider" or "Submit"
alone (React Doctor `design-no-vague-button-label`).

## 7. Per-component checklists

The button is here; the others are in the files of Cases. These hold for every component, whether or
not its file was read:

- A field has a visible label. Its error is linked by `aria-describedby`, with `aria-invalid="true"`.
  Never clear input on error, never block paste.
- A destructive confirm names the action and the object, and focus starts on Cancel. Closing with
  unsaved changes asks first, or keeps the draft. Switching tabs keeps what the user typed.
- What the user chose is stored apart from what they are looking at: choose an item, type a note, browse
  another item, come back; the item and the note are unchanged.
- A toast never takes focus. An action or an error in one does not vanish on a timer.
- A tooltip is never the only place for an action or a required fact.
- Selected, current and error states show by more than color. Row actions are reachable by keyboard.
- Content that does not fit scrolls visibly or wraps, never a silent clip.

### Button
- One primary per region. Destructive has its own variant, never the primary color.
- `type="button"` unless it submits: a bare `<button>` inside a form submits it.
- Disable with `disabled` or `aria-disabled`; `pointer-events-none` alone still fires from the
  keyboard (React Doctor `no-pointer-disabled-enabled-control`).
- A disabled button gets no hover or focus, so its reason sits next to it as text.
- A focused button that turns `disabled` loses focus to `body` (HTML focus fixup rule). When
  keyboard focus must stay through the wait, use `aria-disabled` and ignore the click.

## 8. Proof

1. Render every state from the contract on one page: a fixture page, a story, or a temporary route
   such as `/_states/<component>`, deleted afterwards unless the user keeps it. Capture it at
   375 px and at desktop width — emulate the width, never resize the window (`references/new-ui.md`
   §8), with the long French label in it (full method: `stress-test.md`), then `scripts/press.mjs` (`press-feel.md` §6).
2. Keyboard only: reach, activate, open, close. Write where focus went after each step.
3. Scan the files you touched. Zero `block` findings. The scan is a regex heuristic that misses
   run-time strings and can flag code: read each finding in context, never auto-fix from it. Then run the margin check of `spacing.md`.

```bash
node <skill dir>/scripts/scan.mjs ui src/components/export-button.tsx
node <skill dir>/scripts/scan.mjs copy src/components/export-button.tsx
npx react-doctor@latest design --verbose   # optional; downloads the package, ask before the first run
```

When `AGENTS.md` forbids running the app, skip steps 1 and 2 and list the states not observed.

**Last check.** End the report with `Cases that applied: <rows>; files read: <names>`, or `none`. A row
of Cases that applied with its file unread: read it, check the work against it, then finish.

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
| `!important` on a dozen library classes | Go headless behind your own abstraction |
| "Done, looks good" with no render | Screenshots of each state, or a list of what was not observed |
