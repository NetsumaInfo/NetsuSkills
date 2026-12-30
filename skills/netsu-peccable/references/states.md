# States

What each state shows, what it says, what it never does, and how assistive technology hears it.
Loaded by `references/components.md`, `references/copy-app.md` and `references/review-ui.md`.
French examples use *vous*; follow `## Voice`. Nouns come from `### Words we use`.

Every component that holds data or runs an action gets each state that can happen to it. A state
the design forgot ships as a blank area or a frozen button.

## Cases

Check each row against the request and the screen. A row that applies: read its file now, before writing or judging.

| If… | Read |
|---|---|
| An action runs over 10 s, acts on several items at once, or is finished by another service (a post, an email, a payment, a store submission) | `references/states-jobs.md` |
| The app works offline, syncs or shows cached data ("updated 5 min ago"), a session can expire or an account, a role, the OS or the browser can refuse the action, or someone else can edit the same thing | `references/states-access.md` |

These hold in every state, whether or not the files above were read:

- What the user typed survives an error, a dropped network and an expired session.
- An edit conflict shows both versions; the user picks. Never overwrite silently.
- Never "complete" when a part failed. Cached data is never presented as live.
- Sent to another service: an accepted request is "queued", never "published". After no answer, never
  a retry, automatic or offered, before a lookup shows that the service neither did nor queued it.
- A refused access says who or what refuses, and the way out, in text.
- A running job is not lost when the window closes without a warning.

## Empty

Show the reason and the next action, in the place the content would be. Each kind has its own
message:

| Kind | FR | EN |
|---|---|---|
| First use | Aucun rush pour l'instant. Glissez un dossier pour commencer. [Importer des rushs] | No clips yet. Drop a folder to start. [Import clips] |
| No results | Aucun rush ne correspond à « interview ». [Effacer la recherche] | No clips match "interview". [Clear search] |
| Cleared by the user | Tous les rushs sont triés. | All clips sorted. |
| No permission | Seule l'équipe Montage voit ce dossier. [Demander l'accès] | Only the Editing team can see this folder. [Request access] |
| Failed to load | Impossible de charger les rushs. Vérifiez la connexion, puis réessayez. [Réessayer] | Couldn't load clips. Check your connection, then try again. [Try again] |

- **Show**: the next action as a button, or when data will appear if the user can do nothing. Loading
  shows first: an empty state never flashes while data loads. Same footprint as the content, no
  illustration pushing the action below the fold.
- **Never**: one generic message for all five; the first-use screen while a filter is on;
  « Rien à voir ici ! »; an illustration with no action; an empty table with only its headers.
- **A11y**: the message is real text, not text inside an image. After a search, announce the
  count in a `role="status"` region.

## Loading

Thresholds from Jakob Nielsen, *Response Times: The 3 Important Limits* (NN/g, 1993, updated
2014): 0.1 s feels instant, 1 s keeps the flow of thought, 10 s is the limit of attention.
Katie Sherwin, *Progress Indicators* (NN/g, 2014-10-26): a looping indicator under 1 s
distracts; use it for 2 to 10 s, and a percent-done bar past 10 s.

| Expected wait | Show |
|---|---|
| Under 0.1 s | Nothing |
| 0.1 to 1 s | Nothing for the first 300 ms, then the loading state. Once shown, keep it at least 500 ms so it does not flicker. Both numbers are project defaults, not measured limits |
| 1 to 10 s | Content: a skeleton with the final layout's size, fading in over 300 ms; its sheen sweeps every 1.6 s with a rest, none under reduced motion. Action: a spinner inside the button, which keeps its width and its label; under reduced motion it turns 3× slower, never stops (affectUI (github.com/flohoeller/affectui, MIT, commit 8c4be48, read 2026-12-17)) |
| Over 10 s | A progress bar with a percentage or a step, a way to cancel, and the rest of the app usable: `states-jobs.md` |
| No progress for 60 s | Stop waiting: say it, with Retry and Cancel (sent to another service: Check, not Retry). A spinner never turns forever (open-design, `craft/state-coverage.md`, read 2026-12-17) |

| Where | FR | EN |
|---|---|---|
| Button, while running | [spinner] Exporter | [spinner] Export |
| Operation line | Export de 3 rushs… | Exporting 3 clips… |
| Long job | Export : étape 2 sur 3, encodage. 45 % | Exporting: step 2 of 3, encoding. 45% |

- **Never**: « Chargement… » alone when the operation is known; a bar that jumps back or waits
  at 99%; a full-page spinner for one panel; a button that shrinks to a spinner; content that
  shifts when it arrives (`references/layout-shift.md`). A refetch (filter, sort, next page)
  keeps the previous data on screen, dimmed, until the new data arrives.
- **A11y**: `aria-busy="true"` on the region being replaced. A running button gets
  `aria-disabled="true"`, keeps its name and keeps focus. Progress uses `<progress>` or
  `role="progressbar"` with `aria-valuenow` and a readable `aria-valuetext`. Announce the end in
  `role="status"`.

## Error

| Scope | Where it goes | FR | EN |
|---|---|---|---|
| Field | Under the field | Le nom du projet ne peut pas dépasser 60 caractères (72 actuellement). | Project name can't be longer than 60 characters (it has 72). |
| Form | A summary at the top, one link per field, focus moved to it on submit | 2 champs à corriger | 2 fields to fix |
| Section | Inside the panel that failed; the rest keeps working | Impossible de charger l'historique. [Réessayer] | Couldn't load history. [Try again] |
| Page | Replaces the page: what happened, what is safe, the way out | Cette page ne s'est pas ouverte. Vos projets ne sont pas touchés. [Recharger] [Retour aux projets] | This page didn't open. Your projects are safe. [Reload] [Back to projects] |
| Background | A toast that stays until dismissed, plus a status marker on the item | 2 rushs n'ont pas été synchronisés. [Voir] | 2 clips didn't sync. [View] |

- **Prevent**: the right `autocomplete` token on personal fields (WCAG 2.2 SC 1.3.5),
  `spellcheck="false"` on emails and codes, spaces trimmed before validating, keystrokes never
  filtered away.
- **Say**: what failed, why when known, what to do now. Same words inline and in the summary
  (GOV.UK Design System, *Error message*). An error code goes in a details line, for support.
- **Never**: « Une erreur est survenue » alone; « Oups »; color as the only signal; a cleared
  form; a raw exception string (`TypeError: Cannot read properties of undefined`); an error toast
  that fades out; a failure the user must fix shown only in a toast.
- **A11y**: field: `aria-invalid="true"` and `aria-describedby` pointing at the message. Summary:
  `role="alert"`, `tabindex="-1"`, focused on submit, each link jumps to its field. Background
  and page errors: `role="alert"`. Do not make every inline error an alert when the summary
  already announces them.

## Success

- **Show**: often the change itself is enough (the row appears, the toggle flips, "Enregistré"
  next to the field). A toast when the result is off screen or remote. A toast with Undo when
  the action was destructive and can be reversed.
- **Optimistic**: show the result at once; if the server refuses, put the old value back where it
  was, with the reason next to it. Never for a payment, a deletion without Undo, or anything sent
  to another service (`states-jobs.md`).
- **Say**: the thing and where it went.
- **Only after the real result**: never "Sent" or "Saved" from a form that sends nothing. A form
  with no endpoint yet keeps its button and shows no success state (Hallmark, gate 70, read
  2026-12-17).

| Case | FR | EN |
|---|---|---|
| Inline | Enregistré | Saved |
| Remote result | Timeline exportée dans Montage/Export | Timeline exported to Editing/Export |
| Reversible deletion | 3 rushs supprimés. [Annuler] | 3 clips deleted. [Undo] |

- **Never**: « Succès ! », « avec succès », "successfully"; a modal for routine success;
  confetti on a save.
- **A11y**: a `role="status"` region (`aria-live="polite"`) that is in the page, empty, before
  its text changes: a region added together with its message is often not announced (MDN, *ARIA
  live regions*, read 2026-09-17; scan `late-live-region`). Focus stays where it was. A toast
  with an action never dismisses on a timer: it stays until dismissed, and the action is
  reachable by keyboard.

## Disabled

- **Show**: the reason, always, as helper text beside the control. A tooltip alone fails for
  keyboard users: a native `disabled` button cannot take focus, so its tooltip never opens.
- **Prefer**: an enabled control that answers with the validation message on click. A Submit
  that stays grey until the form is valid leaves the user hunting for the problem.

| FR | EN |
|---|---|
| Sélectionnez au moins un rush pour exporter. | Select at least one clip to export. |
| Disponible une fois l'import terminé. | Available once the import finishes. |

- **Never**: a grey control with no reason; a label so faint it cannot be read.
- **A11y**: `disabled` removes the control from the tab order and from form submission. Use it
  when the control truly does not apply. `aria-disabled="true"` keeps it focusable and
  announced as unavailable; the handler must then block the action itself. Link the reason with
  `aria-describedby`.

## First use and hints

A whole first-run flow is `references/onboarding.md`.

- Offer a sample or a template next to the first-use empty state when the product has one.
- A hint shows once, next to what it explains, and stays dismissed. A tour runs only when asked.
- **Never**: a tour that blocks the first screen; « Vous êtes prêt ! »; the same hint on every
  visit.

## Confirmation dialog

Confirm only what cannot be undone. Everything else runs at once and offers Undo.

```text
Title    <Verb> <object>?          Supprimer le projet « Montage » ?     Delete project "Edit"?
Body     <one line: consequence>   Ses notes et ses exports sont effacés.  Its notes and exports are erased.
Primary  <verb> [object]           Supprimer le projet                  Delete project
Cancel   Annuler / Cancel          Annuler                              Cancel
```

- The title names the action and the object. The primary button repeats the verb.
- Irreversible and large (a project, an account): the user types the object's name to confirm, or
  holds the button to confirm (`references/gestures.md` §7).
- **Never**: « Êtes-vous sûr ? », "Are you sure?"; Oui / Non, Yes / No, OK; a confirmation for
  a reversible action.
- **A11y**: `role="alertdialog"` with `aria-labelledby` on the title and `aria-describedby` on the
  body. Escape cancels. For a destructive action, initial focus goes to the least destructive
  button (WAI-ARIA Authoring Practices, *Dialog (Modal) pattern*, read 2026-09-16). Focus
  returns to the trigger on close.

A timed toast pauses while hovered or focused (WCAG 2.2 SC 2.2.1). A dialog or drawer whose body
scrolls keeps its title and action row in place, with `overscroll-behavior: contain`.

## Toast or inline?

| Situation | Use |
|---|---|
| The result is visible where the user is looking | Inline, no toast |
| The result is off screen or remote (sent, synced, written to disk) | Toast |
| Destructive and reversible | Toast with Undo |
| Irreversible | Confirmation dialog before, inline result after |
| A field is wrong | Inline under the field, plus the summary on submit |
| A background task failed | Toast that stays, plus a marker on the item |
| The user must fix something to continue | Inline, never only a toast |
| A lasting condition (offline, read-only, trial ended) | Banner |

**Last check.** The file that loaded this one ends its report with `Cases that applied: <rows>; files read: <names>`, or `none`. A row
of Cases that applied with its file unread: read it, check the work against it, then finish.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| Only the happy path is built | Every state in this file that can happen to the component |
| A spinner on every fetch, even a 50 ms one | Nothing under 300 ms, a skeleton for content |
| The button turns into a bare spinner and shrinks | Same width, same label, spinner inside |
| "Something went wrong" | What failed, why, what to do |
| A grey button with no reason | The reason in text beside it |
| A success toast for a change already on screen | The change itself |
| "Are you sure?" before every deletion | Delete at once, offer Undo |
| A stack trace or `TypeError: ...` in the error state | What failed and what to do; the code in a details line |
