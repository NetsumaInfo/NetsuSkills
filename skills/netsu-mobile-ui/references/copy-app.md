# Text inside the product

Buttons, labels, errors, empty states, dialogs, toasts, settings, onboarding, push notifications
and transactional emails. The output is strings in the product's own words, in the right file,
with proof.

Paths to `scripts/scan.mjs` are relative to this skill's folder. French examples use *vous*. If
`## Voice` says *tu*, convert every verb, and never mix the two in one product.

## Cases

Check each row against the request and the screen. A row that applies: read its file now, before writing.

| If… | Read |
|---|---|
| The string sits in a locale file, holds a count, a number, a date or a size, or is translated; or the app's text lives in Kotlin | `references/copy-app-i18n.md` |
| The text is an email the product sends | `references/copy-app-email.md` |

## 1. Load the voice

1. Read `## Voice`, `### Words we use` and `### Examples` in `DESIGN.md` (or `VOICE.md`). No design
   file: run `references/setup.md` first, then come back.
2. Load `references/words-<lang>.md` for each UI language you write, or `references/words-any.md`
   when that language has no file.
3. The string belongs to a state (empty, loading, error, success, disabled, offline, partial,
   stale, confirm): load `references/states.md` as well.

Ask every question now, in the same message as any setup question: the name of the object, the
address form, whether the action can be undone. Once writing starts, an open choice takes the
word the product already uses.

## 2. Find where the string lives

```bash
grep -rnF "<the visible text, or the key>" src
find src \( -name '*.json' -o -name '*.ts' -o -name '*.js' \) | grep -iE "(locales|i18n|lang|translations|messages)/|/(fr|en)([-_][A-Z]{2})?\.(json|ts|js)$"
node <skill dir>/scripts/scan.mjs copy src --list
```

- Text a user sees can also come from a core service, a setup script or an installer: search
  there too.
- The project has i18n: edit or add a key in the locale files, never a literal in the component.
- Reuse a key only when the meaning is the same, not just the wording. EN "Open" on a button and
  "Open" as a status are two keys: « Ouvrir » and « Ouvert ».
- Name keys by place and meaning (`export.dialog.title`), not by their text (`delete_3_clips`).
- Take the noun from `### Words we use`. When the glossary is silent, `--list` shows what the
  product already says: 40 hits for "rush" and 2 for "clip" means the product says "rush". A
  concept the product has never named yet is looked up with `references/conventions.md` before
  it is written.
- Write the source language from `## Voice` first, then translate from it. Add every locale in
  the same change: a missing key ships as the raw key or as the fallback language.

## 3. Write by string type

| Type | Rule | FR | EN |
|---|---|---|---|
| Button | Verb + object, 1 to 4 words, one line (about 25 characters in French). FR: infinitive; never « Je… », « Oui, j'accepte » or the imperative « Consultez ». EN: imperative, sentence case | Exporter la timeline | Export timeline |
| Link | Makes sense read alone, in a list of links | Voir les formats acceptés | See supported formats |
| Label | A noun, always visible, never replaced by the placeholder | Adresse e-mail | Email address |
| Placeholder | An example of a real value, or nothing. Never the label, never an instruction | nom@exemple.fr | name@example.com |
| Helper text | Format and limits before the user types, not after the error | 60 caractères maximum | Up to 60 characters |
| Field error | What is wrong and how to fix it, in the label's words. The input stays as typed | L'adresse e-mail doit contenir un @ | Email address must include an @ |
| Form error | Summary at the top: the count, then one link per field, same text as inline | 2 champs à corriger | 2 fields to fix |
| System error | What failed, why when known, what to do now | Impossible de lire ce fichier. Il est peut-être encore en cours de copie. | Can't read this file. It may still be copying. |
| Empty state | Why it is empty, then the next action | Aucun rush pour l'instant. Glissez un dossier pour commencer. | No clips yet. Drop a folder to start. |
| Confirmation | Title: action + object, as a question. One line of consequence. Buttons repeat the verb. Prefer undo when the action can be undone | Supprimer 3 rushs ? / Supprimer | Delete 3 clips? / Delete |
| Toast | The result, past tense, with Undo when it applies. Never "successfully" or « avec succès ». An error toast stays until dismissed | 3 rushs supprimés. Annuler | 3 clips deleted. Undo |
| Loading | Name the operation and its object | Export de 3 rushs… | Exporting 3 clips… |
| Success | Name the thing, and where it went | Timeline exportée dans Montage/Export | Timeline exported to Editing/Export |
| Onboarding | One step, shown where it happens. The empty state is the first step; no tour of the interface | Glissez un dossier de rushs ici. | Drop a folder of clips here. |
| Setting | Label: what happens when it is on, never a negative ("Hide…", "Disable…"). Description: the consequence | Ouvrir le dernier projet au démarrage / Sinon, l'app s'ouvre sur la liste des projets. | Open last project on startup / Otherwise the app opens on the project list. |
| Tooltip | What the label cannot hold: the target, the shortcut, the limit. Never the label again | Scinder à la tête de lecture (S) | Split at playhead (S) |
| Push notification | What happened, then what to do. Two lines at most. No teaser | Export terminé : Montage_v3.mp4 / Ouvrez le dossier Export pour le récupérer. | Export finished: Edit_v3.mp4 / Open the Export folder to get it. |
| Transactional email | Its parts are in the file of Cases | | |

Sources for the table: button form from the Québec government design system, *Libellés des
boutons* (updated 2026-01-15); verb first, sentence case and no period on titles from the
Microsoft Writing Style Guide, *Top 10 tips* (2026-07-02); one term per concept from Shopify's
app content guidelines (shopify.dev, read 2026-09-16).

**Alt text and accessible names.** Alt text says what the image shows or what the link does, in
the UI language; a decorative image gets `alt=""`. A control with a visible text label has a
name that contains that text (WCAG 2.2 SC 2.5.3, read 2026-09-17), so voice control finds it. An
icon button has no visible label: its name uses the tooltip's verb.

**Tooltips, in every language.** One short phrase that adds what the label cannot hold, in the UI
language, translated like any other string. A fragment takes no final period: no `.` in English
or French, no `。` in Japanese or Chinese; a full sentence keeps it. The scan's `long-tooltip`
flags one over 80 characters, or 40 in Chinese, Japanese or Korean, where each character carries
more. A keyboard shortcut is written the way the platform shows it (`Ctrl+S`, `⌘S`).

### Errors: the words to drop

GOV.UK Design System, *Error message* (read 2026-09-16): no "sorry", "please", "valid",
"invalid", "oops", "you forgot", "forbidden"; reuse the label's words; same text inline and in
the summary. NN/g, *Error-Message Guidelines* (Neusesser and Sunwall, 2023-05-14): show the
error next to its source and keep the original input so the user edits it instead of starting
over. Apple HIG, *Writing* (2025-12-16): clear over cute, no blame, no "oops". Atlassian Design
System, error messages (read 2026-09-16): a title of 3 to 4 words, a body of 1 or 2 sentences.

| Before | After |
|---|---|
| Saisie invalide | L'adresse e-mail doit contenir un @ |
| Invalid ID | Enter an ID like AB-1234 |
| Oups ! Une erreur est survenue. Veuillez réessayer. | Impossible d'enregistrer le projet. Le disque est plein : libérez de la place, puis réessayez. |
| Sorry, you forgot to enter a name | Enter a project name |
| Error 0x80070070 | Can't save the project. The disk is full. (Put the code in a details line for support.) |

Missing or wrong input is not the user's fault in the sentence: « Le nom du projet est vide »
blames nobody, « Vous n'avez pas saisi de nom » does.

### Sentences that say nothing

Generated interfaces fill space with sentences no user needs. In any language, rewrite or delete
these; the word-level lists stay in `references/words-<lang>.md`.

| Pattern | Before | After |
|---|---|---|
| States what the user already knows | Les projets restent là où tu les enregistres. | Delete it |
| Fake complicity, a chatty promise | Ça va vite, et tu m'arrêtes quand tu veux. | Visite guidée · 4 étapes |
| A literary heading | Ce que la fenêtre propose, et les touches de qui | Interface et raccourcis |
| How it works inside, where the user wanted what it does | La connexion passe par votre navigateur ; seul un jeton est gardé dans le trousseau du système. | Connectez-vous dans votre navigateur. |
| A menu item that is a sentence | Suivi de sujet : image douteuse suivante | Vérifier l'image suivante (the rest in its tooltip) |

Test: a sentence that would not change what the user does next is deleted. Implementation detail
(tokens, keychains, folders, model names) goes behind a « Détails » disclosure, or nowhere.

## 4. i18n

**Whole sentences, never fragments**: concatenation freezes the English order. **Plurals, numbers,
sizes, dates and relative times through the library or `Intl`**, with the UI language, never by hand.
The how is in the file of Cases.

**Leave room for French.** Localization vendors put French at 15 to 35% longer than English for
running text, and labels under 10 characters can double or more (LocaleProof, *Text expansion by
language*, July 2026, which gives 15 to 20% for French and +100 to 200% for short strings). No
fixed width on buttons, tabs or column headers. Look at the screen in French before calling it
done.

## 5. Proof

```bash
node <skill dir>/scripts/scan.mjs copy <touched files> --address vous
```

Locale files carry their language in their path. For strings inline in components, add
`--lang <code>`, one run per UI language. `--address` applies to French only. Strings in Kotlin: `copy-app-i18n.md`, before citing the scan.

1. Zero `block` findings. Read each `check` finding in context: the scan is a regex heuristic,
   it misses strings built at run time and can flag code. Never auto-fix from its output.
2. Read every changed string aloud, in the order the user meets them. A string you would not say
   to a colleague at the next desk gets rewritten.
3. Report changed strings as a before/after table, and new strings as `Where | Text`:

| Where | Before | After |
|---|---|---|
| `locales/fr.json` `export.error.missing` | Une erreur est survenue | Impossible de trouver 2 rushs. Ils ont été déplacés ou renommés. |
| `locales/en.json` `export.error.missing` | An error occurred | Can't find 2 clips. They were moved or renamed. |

4. If the app can run, screenshot the changed screen in each language, at the narrowest width
   the product supports. If it cannot run, say which strings were not seen rendered.

**Last check.** End the report with `Cases that applied: <rows>; files read: <names>`, or `none`. A row
of Cases that applied with its file unread: read it, check the work against it, then finish.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| "Submit", "OK", « Oui », « Valider » on every button | « Exporter la timeline », "Export timeline" |
| "Export Timeline" | "Export timeline" |
| « Je veux exporter », « Cliquez pour exporter », « Exportez » on a button | « Exporter » |
| The placeholder is the label | A visible label, and an example as placeholder |
| "Invalid input", « Saisie invalide » | "Email address must include an @" |
| "Oops! Something went wrong. Please try again." | What failed, why, what to do now |
| The form is cleared after an error | The input stays; focus goes to the error summary |
| "Successfully saved!", « Enregistré avec succès ! » | "Project saved", « Projet enregistré » |
| « Chargement… » during a 20-second export | « Export de 3 rushs : 45 % » |
| "Are you sure?" with Yes / No | "Delete 3 clips?" with Delete / Cancel |
| A tooltip "Split" on a button labelled Split | "Split at playhead (S)" |
| A seven-step welcome tour | The empty state shows the first action |
| « Les projets restent là où tu les enregistres. » | Nothing: a sentence that changes no action is cut |
| A phase called « Lumen » where every leader says « Étalonnage » | The market's word, from `references/conventions.md` |
| "clip", "media" and "asset" for the same object | The one word in `### Words we use` |
| Push: "You won't believe what's new" with an emoji | "Export finished: Edit_v3.mp4" |
| English first, French added in a later change | Source language first, every locale in the same change |
