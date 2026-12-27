# Release: can this version go out?

A web page is fixed in a minute. An installed app is fixed only if its updater still works. The
question is therefore "will the people who already have it be fine?", not "does it build?".

## Procedure

1. Run `leads.mjs release`. It gives the facts of the files; it proves nothing about the build.
2. Read how this project publishes: its `AGENTS.md`, its scripts, its CI. Those steps win over
   this page.
3. Go through the gates that match the app, on the **installer that will be published**, not on
   the development build.
4. Answer **go** or **no-go**. One gate failed or not observed: no-go, with the shortest action
   that lifts it.

Every gate in the tables below blocks. Never publish, push a tag, upload or rotate a key from here.

Installing a build or moving a data folder changes the user's machine: use a virtual machine or a
separate Windows account, or ask first. Refused, or not possible: the gate is not observed.

A web page, a command-line tool, an extension or a library: the first two gates and the last one
apply, then the project's own publish steps. The rest goes under Not verified.

## Every app

| Gate | What proves it |
|---|---|
| The version went up, and is the same everywhere | `leads.mjs release`, compared with the last published release |
| What is published is what was committed | Clean tree, or each change named and accepted by the user |
| The installed build starts on a clean profile | The app launched from the installer, its data folder moved aside (never deleted), then put back |
| Data from the last published version still opens | A **copy** of real data from that version, opened by the new one, compared before and after |
| Nothing private left inside | Search of the unpacked installer: keys, `.env`, `C:\Users\`, test files |

## Tauri desktop

From v2.tauri.app/plugin/updater, read 2026-12-25:

- Updates must be signed; it cannot be turned off. **Lose the private key and the people who
  already installed the app can never be updated again.** Gate: the user confirms a copy exists
  outside this machine. Ask only that; never open, read or display the key.
- `.env` files are not read for the signing key. It has to be in the environment of the build.
- Without `createUpdaterArtifacts` no signature file is produced.
- `latest.json` needs `version` and, for each platform, `url` and `signature`. The address in the
  config must answer without an account: a private repository returns 404 to users.

| Gate | What proves it |
|---|---|
| The last published version updates to this one | The old version installed, an update accepted, the new version number seen. A fresh install proves nothing here |
| The feed is right | `latest.json` fetched without a session, its version and links opened |
| There is a way back | Written down before publishing: a higher version number carrying the old code. An installed app does not go down by default |

A Windows build without a certificate is not a gate: SmartScreen warns, the download page says it.

## Android

From developer.android.com/studio/publish/app-signing and Play Console help, read 2026-12-25:

- With Play App Signing, a lost **upload** key can be reset by the account owner. Without it, a
  lost signing key means no update ever again for that app.

| Gate | What proves it |
|---|---|
| `versionCode` is higher than the published one | The number read in the built file: `aapt2 dump badging <apk>` |
| Signed with the release key | `apksigner verify --print-certs <apk>`, fingerprint equal to the previous version's |
| The release build works | That build, minified, on a real phone: the main path, then an update over the previous version |
| `targetSdk` is accepted by the store | The store's current requirement, looked up on the day; it changes every year |

## After it is out

A store build is rolled out in steps when the store offers it. For a direct download, install it
from the public page as a stranger would, within the hour.

## Anti-patterns

❌ "The build passed, go" → ✅ The installer was run, and an update from the old version was seen.
❌ Marks a gate as passed because the config looks right → ✅ Observed, or listed as not verified.
❌ Tests the migration on the user's real folder → ✅ On a copy.
❌ Plans to "go back to the old version" → ✅ Publishes the old code under a higher number.
