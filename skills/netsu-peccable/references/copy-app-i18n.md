# Copy: strings in several languages

Sub-child of `references/copy-app.md`, read when a string sits in a locale file, holds a count, a number, a date or a size, or is translated.
Detail only: the frame, the rules of every pass, the proof and the report stay in `copy-app.md`.

**Whole sentences, never fragments.** Translators reorder words; concatenation freezes the
English order.

```js
// Before
t("deleted") + " " + count + " " + t("clips")
// After
t("clips.deleted", { count })
```

**Plurals through the library.** ICU MessageFormat (FormatJS, react-intl, Lingui) or i18next's
`_one` / `_other` keys. French puts 0 in `one` and English puts it in `other`, so write the zero
case yourself when it deserves its own sentence (`=0` in ICU, `_zero` in i18next).

```json
{
  "clips.deleted": "{count, plural, =0 {Aucun rush supprimé} one {# rush supprimé} other {# rushs supprimés}}"
}
```

Browser extensions: `chrome.i18n.getMessage` has substitutions and no plural rules. Store one
message per form and pick it with `new Intl.PluralRules(locale).select(count)`.

**Numbers, sizes, dates and relative times through `Intl`**, with the UI locale, never by hand:

```js
new Intl.NumberFormat("fr-FR", { style: "unit", unit: "gigabyte", maximumFractionDigits: 1 }).format(2.1) // "2,1 Go"
new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(date)                                     // "30 septembre 2026"
new Intl.RelativeTimeFormat("fr", { numeric: "auto" }).format(-5, "minute")                             // "il y a 5 minutes"
```

**Keep machine translation off what must not change.** Product names, file names, shortcuts,
code and user content carry `translate="no"`; page translators such as Google Translate respect it
(MDN, *translate*, read 2026-09-17).

In a multilingual app, pass the current language (`i18n.language`), never a fixed `"fr-FR"`: a
fixed locale shows French dates in every language.

French output contains non-breaking spaces (`2,1 Go`, `12 345,5`): never compare it to a
string typed with an ordinary space in a test.

**Agreement.** « 1 rush supprimé » but « 1 vidéo supprimée »: an object whose gender varies
needs an ICU `select` or its own key, never a shared participle.

**Translating existing strings.** Load `references/words-<lang>.md` for the target language (or
`references/words-any.md`). Translate from the source language, never from another translation.
Write what a native user of that product would read, not a word-for-word copy: the target
language's address form, button grammar and punctuation. Keep keys, plural branches and
placeholders, whose names are never translated (`{count}`, not `{contar}`). Add the plural forms
the target language needs (`Intl.PluralRules(<lang>)`). List the strings a native speaker should
check before release.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| `t("deleted") + n + t("files")` | One key with an ICU plural |
| `n + " Go"`, `date.toLocaleString()` with no locale | `Intl` with the UI locale |
