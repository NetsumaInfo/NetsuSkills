# Handed-over work

Loaded when the call is `--plan`, or when the user hands over a plan, a task file or review
comments. Take the section that matches. Nothing here widens the scope: `SKILL.md` owns it.

1. [Shape of a plan](#1-shape-of-a-plan---plan)
2. [A plan handed over](#2-a-plan-handed-over)
3. [Review comments to apply](#3-review-comments-to-apply)

## 1. Shape of a plan (`--plan`)

A step is one action with a checkable result. It carries:

- the files it writes;
- the exact signature it adds or changes: name, parameters, return type;
- the check, and the output that means it passed.

Then:

- A step that uses what an earlier step makes names that signature as written there. Read the
  steps in order before showing them: the same thing has the same name everywhere.
- A body of code appears only where the signature and the check do not decide it. A plan longer
  than the diff it describes has written the diff.
- A testable change starts with its test step: the test's name and its assertions, with the
  request's own values (`references/tests.md`).
- Setup, config and docs fold into the step whose result needs them. Split only where a reviewer
  could reject one step and approve the next.
- Every thing the request asks ends in a step with a check; a step that serves no line of the
  request is cut.
- Up to three inputs or failures the request implies and no step exercises: each gets a check, or
  one line saying why not.

## 2. A plan handed over

- Read all of it, and the issue or spec it cites, before the first edit. Its global constraints
  (versions, dependency limits, wording) hold for every step.
- Run each step's check as written and read the output. A result that differs from the plan's is
  a bug in the code or a defect in the plan: decide it through **Decide**, one line in the notes,
  and keep going. Do not stop between steps.
- Run the plan's closing checks on the final tree before the report: they cover requirements no
  step names.
- A branch, commit or push step is not run (**Stop at the working tree**). One line in the notes.

## 3. Review comments to apply

- Read every item first. Any item unclear: ask about those, in one message, before editing any;
  items interact.
- Check each item against the code before touching it: is it right for this code, would it break
  something, is there a reason for the present form (comment, history, a test)? A wrong item is
  not applied; the evidence (`path:line`) goes in the notes.
- "Do it properly" on code nothing calls: search for callers first. None found: propose deleting
  it in the notes, build nothing.
- An item that contradicts a decision the user already made: not applied, named in the notes.
- Order: what breaks or leaks, then the simple fixes, then the larger ones. One item at a time,
  its check after each.
- The report lists each item as applied (where), not applied (why; a deletion proposed instead of a
  build counts here) or held (the question asked). No thanks, no agreement
  phrases: the diff is the answer.
