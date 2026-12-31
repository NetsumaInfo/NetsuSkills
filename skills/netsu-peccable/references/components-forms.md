# Components: fields, forms, selects

Sub-child of `references/components.md`, read when the change has a text field, a form, a select or a combobox.
Detail only: the frame, the rules of every pass, the proof and the report stay in `components.md`.

## Text field and form
- A visible `<label htmlFor>`. The placeholder is an example, never the label.
- Validate on blur. Once a field shows an error, re-validate on change so it clears as it is fixed.
- On submit: focus the first invalid field. Several errors: a summary at the top linking to each.
- The error sits under its field, linked by `aria-describedby`, with `aria-invalid="true"`.
- Right `type`, `inputMode` and `autoComplete`. Never block paste. Never clear input on error.
  iOS Safari zooms into a focused input under 16 px: mobile inputs use 16 px text.
  A growing textarea: `field-sizing: content`, `min-height`, `max-height` (Baseline June 2026).
- Enter sends (chat, search, tags): ignore it while a word is being composed, or Japanese, Chinese and
  Korean users send half a word: `if (e.isComposing || e.keyCode === 229) return` first (React:
  `e.nativeEvent.isComposing`), then `e.repeat`, then Shift+Enter as a new line. A Send button stays visible.
- Required or optional in words beside the label; radios and checkboxes in a `fieldset` with a
  `legend`; a show button on password;
  read-only stays focusable and copyable, unlike disabled.

## Select and combobox
- 2 to 7 options: radio or toggle group. More: select. Search: combobox. Native `<select>` unless custom rendering is needed: accessible, and fast on old engines; `appearance: base-select` only as an enhancement (Limited, MDN 2026-08-13).
- Combobox focus stays in the input, `aria-activedescendant` on the active option. No match shows
  a message, not an empty popover. The chosen value stays readable when truncated.
