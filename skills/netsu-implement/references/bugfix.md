# Bug fix

Loaded before the first edit when the request is a bug, a crash, a failing test, a regression or
behaviour that is wrong. The fix comes last. Everything before it finds where the bug is made, not
where it shows.

Order: reproduce (§1) → find the origin (§2), testing hypotheses on throwaway edits, each undone
(§3) → the red test → the fix (§4). `DBG` lines and hypothesis edits are not the fix; none of them
is left in the tree.

1. [Reproduce it](#1-reproduce-it)
2. [Find where it is made](#2-find-where-it-is-made)
3. [One hypothesis at a time](#3-one-hypothesis-at-a-time)
4. [Fix it at the origin](#4-fix-it-at-the-origin)
5. [Timing and flaky failures](#5-timing-and-flaky-failures)
6. [No root cause](#6-no-root-cause)

## 1. Reproduce it

- One command or one exact sequence that shows the failure. Its output is the first line of the
  report's **Proof** — keep it.
- Read the whole error: every line of the stack trace, the `file:line`, the error code. The fix is
  often named in it.
- It does not fail every time: run it twenty times and write the count (`3/20`). After the fix, the
  same twenty runs show `0/20`; anything else is not fixed. A run too slow for twenty: write the
  number you ran, and the fix is `Not verified` past it.
- It will not reproduce: gather evidence (§2), do not fix from a guess. Still nothing: report
  `Not verified`, with what was run.

## 2. Find where it is made

Work through these in order; stop at the first that names the origin.

| Look at | How |
|---|---|
| What changed | `git log --oneline -15 -- <path>`, `git diff`, the lockfile diff, a changed env or config |
| A path that works | The nearest similar code that does not fail. List every difference, however small |
| Where the bad value comes from | Start at the line that throws. Ask who passed that value, open the caller, repeat until you reach the line that made the value |
| Which layer breaks | Several components (CI → build → sign, API → service → DB): log what enters and leaves each boundary, run once, read where it turns wrong |

Caller unclear from reading: capture the stack right before the failing call, and send it to
stderr, which test runners show:

```ts
console.error("DBG", { value, cwd: process.cwd(), stack: new Error().stack });
```

Every `DBG` line is removed before the report (`references/code.md` §3).

## 3. One hypothesis at a time

- Write it in one line before touching code: *`X` causes it because `Y`*.
- Test it with the smallest change that could prove it wrong. One variable.
- Wrong: undo that change completely, then the next hypothesis. Never a second change on top of a
  failed one: you can no longer tell which change did what.
- Count the failed hypotheses. At the **third**, stop: name the assumption all three shared and
  ask the user. Three failures in a row point at the design, not at a fourth patch.

## 4. Fix it at the origin

- Test first: write the test that reproduces the bug through the public path, and see it fail
  for the bug's reason (`references/tests.md`). No test framework: a one-off script that exits
  non-zero, run the same way.
- Fix the line that made the bad value, not the line that tripped over it. A guard added where it
  shows, with the origin untouched, is a second bug waiting.
- The fix and nothing else: no rename, no tidy, no second bug fixed along the way — that one is a
  note with `path:line`.
- Re-run the step-1 reproduction on the final tree. Its output after the fix is the second line of
  **Proof**.

## 5. Timing and flaky failures

A `sleep`, a `setTimeout` or a fixed delay in a test is a guess about speed. Wait for the
condition instead:

```ts
async function waitFor<T>(check: () => T | undefined | null | false, what: string, ms = 5000): Promise<T> {
  const start = Date.now();
  for (;;) {
    const value = check();
    if (value) return value;
    if (Date.now() - start > ms) throw new Error(`Timed out after ${ms} ms waiting for ${what}`);
    await new Promise((r) => setTimeout(r, 10));
  }
}
```

The project already has one (`waitFor`, `eventually`, `poll`): use it. A fixed delay stays only when
the delay is the behaviour under test — a debounce, a throttle — with a comment saying so. The
number of runs that proves a race fixed: `references/code.md` §4.

## 6. No root cause

The investigation found the cause outside the code — the network, the machine, a third party.
Write what was checked and what each check showed. Then the handling (a timeout, a retry, a clear
error message) is a decision block in the report, never a silent `catch`. A retry on a call that
sends, charges or creates needs an idempotency key the service honours, the same on every attempt,
or a lookup that shows the first call did nothing: a timeout does not say the work was not done.
