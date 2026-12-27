# Code

Loaded once, before the first edit. The plan can be right and the diff still bad.

1. [Verify a name before you write it](#1-verify-a-name-before-you-write-it)
2. [Use what the project already has](#2-use-what-the-project-already-has)
3. [Add as little as the change allows](#3-add-as-little-as-the-change-allows)
4. [What protects each kind of change](#4-what-protects-each-kind-of-change)
5. [Before you call it written](#5-before-you-call-it-written)

Every line in the diff answers one question: **what in the repository or in the request put it
here?** No answer and it names something — you invented it. No answer and it names nothing — it is
padding. Those are the only two ways a correct plan produces a bad diff.

## 1. Verify a name before you write it

| Claim | What settles it |
|---|---|
| This package exists | It is in the lockfile or the manifest — not that you recognise the name |
| This function exists | `rg` finds its definition, and you read the signature |
| This type has that field | The declaration, not an object literal you saw somewhere |
| This key exists | The config, schema or locale file it belongs to |
| This API behaves this way | Current documentation, when the version could have moved |

Asking the model again is not verification: invented names repeat, because the invention is not
random.

A new dependency is a decision, not a detail. Check the lockfile first. Not there, and it goes
through the decision block in `SKILL.md` before the import is written — never as a side effect of a
code block.

**Say you could not find it.** *"I could not find where the retry limit is configured — I looked in
`config/`, the env schema and the client constructor"* is a finished answer. A plausible
placeholder is worse than a gap: it typechecks, reads naturally, and survives review.

## 2. Use what the project already has

Search before writing anything new. Not a component, hook, helper, type, constant or style until
you have looked for the one that exists.

| Before writing | Look here first |
|---|---|
| A UI component | The components directory and the design-system package. `rg -i` the role word — button, dialog, modal, toast, field |
| A hook | `rg --files -g "use*"` |
| A formatter, date or currency helper | `lib/`, `utils/`, then `rg "format\|toLocale\|Intl\."` |
| An API call | The project's client. A raw `fetch` in a codebase that has one is a bug |
| A type or interface | `rg "interface <Name>\|type <Name>"` before declaring it |
| A constant or magic value | `rg` the literal itself — the value is often already named |
| A colour, spacing or font | The token file. A hex literal in a themed project is a defect |
| A string a user reads | `DESIGN.md` for the voice and the product's words, then the locale files. A new string goes where the others live, never inline in a translated app |
| An error class, a logger, a validator | The one already wired into the error path |

**The tell:** what you are about to write would look identical in any other project. Code that fits
this project names this project's things.

Two rules, and conflating them turns a narrow change into a refactor:

- **Duplication you would add**: not allowed, except a second copy of something small, which you
  name in the notes. Otherwise search, reuse, or put the reason in a decision block.
- **Duplication you found**: not yours. Name it in the notes with both paths, and leave it.

Wait for the **third** occurrence before extracting an abstraction. Extracting on the second
produces a helper with a boolean parameter and two call sites, which is worse than the duplication
it replaced. Two features needing the same thing move it to shared — that is a decision block, not
something to slip in.

## 3. Add as little as the change allows

| Default behaviour | Instead |
|---|---|
| A comment restating the line under it | Delete it. Comment *why*, never *what* |
| `try/catch` that logs and rethrows | Let it throw |
| `if (!x) return` for a case the types forbid | Delete it, or make the type carry it |
| A helper with one caller | Inline it |
| An options object with one call site | A positional argument |
| A default for a value that is required | Required means required |
| A wrapper that only forwards | Call the thing |
| Logging added while debugging | Remove it before reporting |
| A test asserting the framework works | Test your behaviour |
| A rename, a reformat, a tidy of adjacent code | Not asked for, and it makes the diff unreviewable |

Same rule for the words inside the code. A log line, an error message and a comment are read by
someone at their worst moment: say what happened and what to do. No apology, no restatement of the
obvious, no exclamation mark.

Except where a neighbour does something the table above forbids — then copy the neighbour and name
it in the notes — naming, error handling, file layout, import order and test shape copy what the
neighbours do. The repo's convention is evidence; your preference is not.

## 4. What protects each kind of change

Learn the commands from the repo's package scripts and CI workflow. Never invent one because
another ecosystem has it. Then take the rows the diff actually hits.

| The diff touches | What protects it | What looks like protection and is not |
|---|---|---|
| Pure logic, a function | A test of the new branch **and** of the branch it replaced | A test of its happy path |
| A type or an interface | A typecheck of the whole package, callers included | A typecheck of the edited file |
| A UI component | Mounting it and rendering it | Asserting on props without mounting |
| A route or handler | A call asserting the status **and** the body shape | A unit test with a fabricated request |
| A query | A run on realistically shaped data, checking the row count | The ORM compiling |
| A schema or migration | Applying it forward on a copy, then rolling back | Reading the migration file |
| Config, bundler, build | The production build | `dev` starting without errors |
| Locale or copy strings | The repo's key-parity check, plus a grep showing the old string is gone | The app rendering in one language |
| A race or a flaky failure | Twenty runs of the case that used to fail | One green run |
| A packaged or native app | The packaged artefact | The development build |
| A dependency version | The call sites that use it | The install succeeding |
| Deleted code | The build, plus a grep for surviving callers | The suite still passing |
| Permissions or auth | The **denied** path, not only the allowed one | Signing in successfully |
| A key or a token | A search of the **built** output for its name and its value's prefix | Its absence from the source file |
| Outside text given to a model that can act (a page, a file, a tool result) | That text saying "delete this file": the app still asks before acting | A sentence in the prompt telling the model not to |
| Sync between devices, a live session | The connection cut in the middle of a write, then back; the same operation received twice; both sides end identical | Two windows on the same machine |
| Saved data, or an app users already installed | A copy of the last published version's data opened by the new code | A fresh install |
| Anything behind a flag | Both states of the flag | The default state |

Run the touched modules and their direct callers on the final tree. The extra runs the table asks
for — twenty for a race, one pre-edit failure for a new test, forward then rollback for a migration
— are in addition to that, not a breach of it. The whole repository only when the diff touches
something everything depends on: a build config, a global type, a dependency version. A test you
add must fail when your change is reverted: see it fail once on the untouched code — written first
(`references/tests.md`), or run against a pre-edit copy of the file — never against a stash
holding someone else's work.

Fix what your change introduced. Name what was already failing and leave it alone.

## 5. Before you call it written

- Every new import resolves — typecheck, or open the lockfile.
- Every symbol you called, you read the definition of.
- Every line survives *what put it here?*
- Nothing you wrote already existed in the project under another name.
- No leftover logging, no commented-out code, no TODO you have no plan for.
- The diff touches only what you said it would. Read `git diff`, not your memory of it.
