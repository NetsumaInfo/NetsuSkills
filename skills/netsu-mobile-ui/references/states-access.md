# States: data that cannot be reached or trusted

Sub-child of `references/states.md`, read when the app works offline, syncs or shows cached data, a session or a right can be missing, or someone else can edit the same thing.
Detail only: the frame, the rules of every pass, the proof and the report stay in `states.md`.

## Offline

- **Show**: a persistent banner, not a toast. What still works, what is waiting, and a retry
  that happens by itself when the network comes back.
- **Detect**: `navigator.onLine === false` means offline; `true` does not prove the server is
  reachable. Confirm with a failed request, and word a server outage differently.

| Case | FR | EN |
|---|---|---|
| Device offline | Hors ligne. Vos modifications restent sur cet appareil et partiront au retour du réseau. | You're offline. Changes stay on this device and sync when you're back online. |
| Server unreachable | Le serveur ne répond pas. Nouvel essai dans 30 s. [Réessayer] | Can't reach the server. Retrying in 30 s. [Try again] |
| Back online | Connexion rétablie. 3 modifications synchronisées. | Back online. 3 changes synced. |

- **Never**: a blank page; one error per failed request; lost typing; "No internet
  connection" when the server is the problem.
- **A11y**: announce the banner change in `role="status"`; text next to any icon.

## Stale data

- **Show**: the age of the data next to it, and a refresh action. Say so when data is served
  from cache.
- **Say**: « Mis à jour il y a 5 min. [Actualiser] » / "Updated 5 min ago. [Refresh]". Build
  the age with `Intl.RelativeTimeFormat` and keep the exact time in `<time datetime>`.
- **Never**: cached data presented as live; "Last sync: 2026-09-16T08:32:11Z".
- **A11y**: announce "Updated" once after a refresh, in `role="status"`. Never tick the
  relative time inside a live region.

## Permission denied

Two kinds: the account lacks a role, or the operating system or browser refused access (files,
camera, notifications, an extension permission).

| Kind | FR | EN |
|---|---|---|
| Account role | Seuls les administrateurs peuvent supprimer ce projet. Demandez à {owner}. | Only admins can delete this project. Ask {owner}. |
| System, asked at the moment of use | Autorisez l'accès aux fichiers pour importer depuis la carte SD. [Autoriser] | Allow file access to import from the SD card. [Allow] |
| System, refused | L'accès aux fichiers est bloqué. Activez-le dans les réglages du système. [Ouvrir les réglages] | File access is blocked. Turn it on in system settings. [Open settings] |

- **Ask** at the moment the feature needs it, with one line of why, never all at first launch.
  A Chrome extension requests optional permissions with `chrome.permissions.request` inside a
  user gesture.
- **Never**: « Accès refusé », "403 Forbidden" alone; a feature that disappears without a word.
- **A11y**: the reason in text, not only a lock icon.

## Other failures

| Case | Show | EN |
|---|---|---|
| Session expired | Sign in again in place; everything typed is kept | Your session ended. Sign in to keep going; your changes are kept. |
| Not found | What is missing, and a link back to the list | This project doesn't exist or was deleted. [Back to projects] |
| Rate limited | The real wait, from `Retry-After`, and an automatic retry | Too many requests. Trying again in 20 s. |
| Edit conflict | Both versions; the user picks. Never overwrite silently | Someone changed this project while you were editing. [See both versions] |

French follows the same shape and `## Voice`: « Ce projet n'existe pas ou a été supprimé. »
