# Drift: code that contradicts itself

Several sessions, each correct alone, disagree together. No linter sees it and no test covers
it, because each side passes its own.

## Procedure

1. Read `AGENTS.md` / `CLAUDE.md`: a duplication the project declares is
   dropped only after step 5 shows both copies still give the same result.
2. Run `leads.mjs drift`. On more than 2,000 source files, add `--only` with the folders the
   user works in, and say which ones were covered.
3. Go through the sections in the order of the table below. Open **both** sides each time.
4. Do the three passes of "What the script cannot see". They are not optional: this is where
   the expensive findings are.
5. For each surviving pair, prove the disagreement: call both with the same inputs, the
   ordinary ones and the edges (0, negative, empty, missing, a decimal, the largest real value).
6. `git log -1 --format=%cs -- <file>` on each side, to say which one moved last. The newest is
   not automatically the right one.

## Reading the leads

| Section of the script | Is a finding when | Drop when |
|---|---|---|
| Same name, different body | Both answer the same question for the same kind of caller, and one input gives two answers | One wraps the other; two visual components; two languages with separate jobs; same result written two ways |
| Copied as is | The copy holds a rule of the product (a rate, a format, a limit) that will change one day: minor | Fewer than 40 tokens, or a small helper such as a `localStorage` read |
| Same constant, different value | Both describe the same thing: the same limit on both sides of a call, the same key in storage | Private to its file and about something else (`TIMEOUT_MS` of two unrelated calls). This is most of them |
| Same field, different fallback | The same setting is read in two places and the user left it empty | The two objects are different types that share a word |
| Tauri: called, not defined / defined, not registered | Always open it: the call fails at run time | The name is built from pieces, or belongs to another bridge |
| Tauri: registered, never named in the front end | `rg` the whole repository. Nothing: dead code, minor | Called from another window, a plugin or the Rust side |

## What the script cannot see

**1. The same rule under two names.** Agents rewrite a logic more often than they copy it, so the
twins share neither name nor text. List the product's rules from its docs and its types (how a
frame becomes a time, how a path is compared, how a file is named, who may edit what). `rg` each
one by its **ingredients**, not by its name: `1000 / 1001`, `toLowerCase()` next to a path,
`role ===`. Two implementations: step 5.

**2. What a value is worth.** For each time, frame, size, rate, percentage and price that crosses
a boundary (IPC, HTTP, file, database):

- where it is created, write its unit: seconds or frames, inclusive or exclusive end, 0–1 or
  0–100, pixels or points, UTC or local;
- at each place that reads it, check the arithmetic against that unit, whatever the variable is
  called there.

**3. What must already exist.** For each event handler, webhook, job, or effect that runs after an
`await`: list the state it reads and did not create. For each, find the line that **guarantees**
it is there: an existence check, an upsert, a transaction, an awaited call. "It usually comes
first" is not a line. Then look at what happens when the same event arrives twice.

Also look at each `??`, `||` and `.get(key, default)` on a saved setting: `||` replaces a 0, an
empty string or a `false` the user chose. The order matters too: `default ?? saved` never reads
the saved value.

## Anti-patterns

❌ Reports a pair because the names match → ✅ Same question, same input, two answers. Or dropped.
❌ "Inconsistent style between modules" → ✅ Not a finding. Style never is here.
❌ Declares the newest version right → ✅ Shows both outputs; the user or the spec decides.
❌ Proposes one shared helper for two things that only look alike → ✅ Says they differ on purpose.
❌ Finds one side fixed and calls it closed → ✅ Checks the other side; a half-fix is a new drift.
