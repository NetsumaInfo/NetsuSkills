# Security: what an AI leaves open

The code works, so nobody looks. The faults are the ones a demo never shows: a key in the
bundle, a function anyone can call, a permission wider than the feature.

## Procedure

1. Say in two lines what the app is: who can reach it (this machine, the local network, the
   internet), and what it holds that is worth taking (files, accounts, keys, other users' data).
   Severity depends on it.
2. Run `leads.mjs security`. Open every lead of every section.
3. For each lead, trace the path: where the text comes from, every check on the way, where it
   ends. A finding names the person who controls the source. Only the user on their own machine:
   drop it. For a key, name instead who can get the file, the history or the bundle holding it.
4. Do the passes below that match the app, in their order. Skip the others and say so.
5. When a build already exists, search the **built** files too (`dist/`, the unpacked installer
   or APK). Search for the shape of the keys, `rg -l --no-ignore "\bsk-[\w-]*\d[\w-]{20}|\bghp_\w{30}|\bAKIA\w{16}|\bAIza[\w-]{35}" dist`: the
   bundler replaces a variable by its value, so its name proves nothing. `-l` keeps the value off
   the screen.

## Data written by someone else

The script sees none of this, and it is where the worst faults are. Take each thing one user
receives from another: a shared document, a sync, a message, an imported project.

- List its fields. For each, find the line that filters it on arrival. "The sender's app would never
  write that" is not a filter: the sender can be a modified app.
- A **path** or an address received from outside must not be opened, imported, fetched or displayed
  as if the user had picked it here. Follow it to the end: does the file come back to the sender, by
  an upload, a preview or a synced title?
- A list of "files this document refers to" is not a permission when a stranger can write in the
  document.
- An address fetched for a preview: what refuses `127.0.0.1`, `192.168.x.x`, and a redirect to them?

## Keys

- A key that was ever committed or shipped is burnt. The fix is to revoke it at the provider,
  then remove it. Removing it alone leaves it in the history: report both steps, in that order.
- Some keys are public on purpose: a Convex URL, a Supabase anon key, a Stripe `pk_`, a Tauri
  updater `pubkey`. Not a finding.
- Treat every other key as live, unless the user says it was revoked. Never call the provider to
  find out.
- A key the user typed into the app: check whether it reaches a log, a bug report, an export or a
  URL, and how it is stored. A vault whose password is written in the source is not encrypted for
  anyone who gets the file: moderate.

## Convex

- `query`, `mutation` and `action` can be called by anyone who has the deployment address, with
  any arguments. `internalQuery` and the like cannot. (docs.convex.dev, read 2026-12-25.)
- Signed in is not allowed: a check on the user, then a check that **this** user may touch
  **this** row. An id in the arguments is a request, never a right.
- A public function with no check at all, such as a sign-up form, needs a limit on its size and
  on how often it is called.

## Tauri

From v2.tauri.app, read 2026-12-25:

- The content security policy only exists when `app.security.csp` is set.
- Every command the app registers can be called by **all** its windows, unless `build.rs` lists
  them with `AppManifest::commands`. The capabilities file does not restrict them by itself.
- A window named in several capabilities gets the sum of their permissions.

So a `null` policy matters when the window shows anything it did not write itself: a web page, a
pasted note, an imported file, a model's answer. Trace each source to the screen. One arrives
unescaped: critical. All escaped: minor, the second barrier is missing.
An asset scope of `**` turns that same fault into reading any file of the user. An app that must
open media from anywhere may need it: then the policy has to be strict, and scopes are opened at
run time for the files the user picked.

A permission can also be too narrow. `opener:allow-open-path` without a path refuses every file, and
a `catch` that returns `false` hides it: the button does nothing. Report it, moderate.

For each command taking a path, an address or a program name: what stops `..\..\`, a network
path, or another program?

## Local servers

- Listening on `127.0.0.1` does not protect from a web page open in the browser. It takes a token,
  or a check of both `Host` and `Origin`.
- `Access-Control-Allow-Origin: *` is a finding on a route that returns private data without a
  token. On a health route, it is not.

## Text that reaches a model

List what the model reads that the user did not write: web pages, files, tool results, messages
from others. List what it can do. Danger is where both meet with no confirmation in between.

- Outside text goes in as data, in its own message or tool result, never into the system prompt.
- Deleting, sending, paying, publishing or running a command is confirmed by the **application**,
  not by a sentence in the prompt.
- A path or a command written by the model is checked like one typed by a stranger.

## Anti-patterns

❌ "Possible injection, please review" → ✅ Who controls the text, which line lets it through, what they get.
❌ Reports `innerHTML` alone → ✅ Reports it when outside text reaches it unescaped.
❌ Prints the key to show it is real → ✅ Kind, file, line, length.
❌ "Remove the key from the code" → ✅ Revoke it first, then remove it.
❌ Announces a percentage or "the app is secure" → ✅ What was checked, what was not.
