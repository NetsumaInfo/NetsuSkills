# States: work that outlives the press

Sub-child of `references/states.md`, read when an action runs over 10 s, acts on several items at once, or is finished by another service (a post, an email, a payment, a store submission).
Detail only: the frame, the rules of every pass, the proof and the report stay in `states.md`.

## Long or background operation

- **Show**: a step or a percentage, the time left only when it is measured, a cancel action,
  and the rest of the app usable. When the user moves on, keep a small indicator (status bar,
  tray, badge) and notify at the end if the window may be in the background.
- **Say**: « Encodage de 2 rushs sur 5. Vous pouvez continuer à travailler. » / "Encoding 2 of 5
  clips. You can keep working." At the end: « Export terminé : Montage_v3.mp4 » / "Export
  finished: Edit_v3.mp4".
- **Cancel**: confirm only if work is lost: « Arrêter l'export ? Les 2 rushs déjà encodés sont
  conservés. » [Arrêter l'export] [Continuer].
- **Never**: a modal that locks the app for minutes; a job lost when the window closes without a
  warning.
- **A11y**: `role="progressbar"` with `aria-valuetext="2 rushs sur 5"`. Announce milestones and
  the end in `role="status"`, not every percent.

## Partial success

- **Show**: how many worked out of how many, what failed, and a way to see or retry the rest.
  It stays until dismissed.
- **Say**: « 12 rushs exportés sur 14. 2 fichiers introuvables. [Voir] » /
  "Exported 12 of 14 clips. 2 files not found. [View]". The detail view lists the failed items
  with their reason and offers « Réessayer les 2 fichiers » / "Retry 2 files": a number alone names nothing.
- **Never**: "Export complete" when 2 failed; "Export failed" when 12 worked; 14 lines in a
  toast.
- **A11y**: `role="alert"`, because part of it needs action.

## Sent to another service

A post, an email, a payment, a store submission: the service accepts the request long before the
thing is done, and sometimes never answers.

- **Before**: the account it leaves from, where it goes, and for a scheduled send the full date,
  hour and time zone. Once it has left it cannot be taken back, so it gets a confirmation dialog.
- **Show** the state the service reports, each with its own word. An accepted request or a job
  number is "queued", never "published".

| State | FR | EN |
|---|---|---|
| Accepted, not done | Programmé pour le 4 mars à 9 h (Paris) | Scheduled for March 4, 9:00 AM (Paris) |
| Running there | Envoi en cours chez {service} | {service} is sending it |
| Done | Publié. [Voir la publication] | Published. [View post] |
| Refused | {service} a refusé l'envoi : {raison}. Rien n'est parti. [Modifier] | {service} rejected it: {reason}. Nothing was sent. [Edit] |
| No answer | {service} n'a pas répondu. La demande est peut-être passée. [Vérifier] | {service} didn't answer. The request may have gone through. [Check] |

- **Check** sends nothing. It looks in what the service has queued and done: found, show that
  state; absent, say so and offer to send again; the lookup fails too, open the service.
- **Never**: after no answer, a retry, automatic or offered, before that lookup shows that the
  service neither did nor queued it: a second send is a duplicate everyone sees. A link built
  from an ID instead of the one the service returned.
- **Several pieces** (a thread, a batch): which went and which did not, as in Partial success.
- **A11y**: a change of state is announced in `role="status"`; a refusal or no answer in
  `role="alert"`.

## Anti-patterns

| ❌ Default behaviour | ✅ What we want |
|---|---|
| "Export complete" when 2 of 14 failed | "Exported 12 of 14 clips. 2 files not found." |
