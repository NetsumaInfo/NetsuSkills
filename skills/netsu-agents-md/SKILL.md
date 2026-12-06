---
name: netsu-agents-md
description: Use when the user asks to write, create, set up, generate, rewrite, shorten, clean up or fix an AGENTS.md or a CLAUDE.md — the project instructions, agent instructions or repository rules a coding agent reads — or asks where to put them, how to split them per directory, or how to make one repository serve both Claude Code and another agent. Do NOT use for checking whether an existing AGENTS.md, CLAUDE.md or doc still matches the code (netsu-memory-audit), for a README or a GitHub profile page (netsu-readme), for writing or changing code (netsu-implement), or for an interface and its text (netsu-peccable, netsu-mobile-ui).
argument-hint: "[agents|claude|both] [repository path]"
---

# NetsuAgentsMd

Write the shortest file that changes what an agent does in this repository, and nothing else.

**Aim for 60 lines; never past 100.** Blank lines and code fences count, the way
`scripts/check.mjs` counts them. The vendor ceiling of 200 is a ceiling, not a target.

## Requirements

The repository checked out locally, `git`, and Node.js to run `scripts/check.mjs`.

## 0. Frame

| | |
|---|---|
| Changes | One instruction file, or the pair of them, plus a nested file where the user named a directory or a subtree has its own commands (§1) |
| Never changes | The code, the README, `CONTRIBUTING.md`, the CI config. A command that fails is left out of the file and reported with its error output. Never repair the repository to make a command work |
| Asks first | Nothing. Which agents read this repository is read from what is present: `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, `.cursor/`, `.github/copilot-instructions.md`. Nothing present: write `AGENTS.md` with a `CLAUDE.md` bridge |
| Stops when | Every command in the file has been run or labelled `Not run`, every path it names resolves, and `scripts/check.mjs` passes |
| Returns | The file, its line count, and the output of §6 |

## 1. Which file, and where

| Situation | Write |
|---|---|
| No instruction file yet | `AGENTS.md` at the root, plus a `CLAUDE.md` holding the single line `@AGENTS.md` |
| `CLAUDE.md` only, no other agent used here | Keep `CLAUDE.md`. Do not add a second file |
| `CLAUDE.md` only, another agent is used here | Move the content to `AGENTS.md`, leave `@AGENTS.md` in `CLAUDE.md` |
| Both exist with different content | `AGENTS.md` holds the content; merge into it the lines only `CLAUDE.md` had, and leave `@AGENTS.md` behind. Never two copies |
| A subtree has its own commands | An instruction file in that directory, shorter than the root, repeating none of it |

The argument overrides the table: `agents` writes `AGENTS.md` alone, `claude` writes `CLAUDE.md`
holding the content, `both` writes `AGENTS.md` plus the bridge. Omitted, the table decides.

Claude Code reads `AGENTS.md` **only when no `CLAUDE.md` exists** in the working directory or above
it, so on a repository holding both, a plain `AGENTS.md` is invisible to Claude. Bridge it with the
import, not a symlink — the documentation prefers the import on Windows (Claude Code memory
documentation, read 2026-12-06).

```markdown
@AGENTS.md
```

Discovered files are **concatenated, not overridden** (same source). A rule written in two of them
is two rules, and where they conflict the agent may follow either one. One home per rule, across
the whole hierarchy. A contradiction is fixed by editing the older line, never by adding the
correction below it.

Nested files load on demand, when the agent reads or writes a file in that directory. They carry a
hard cap — 40 000 characters at a 200K context window — past which only the start of the file
arrives (same source).

## 2. Read before writing

Open these, in this order, and write nothing until they are read:

- lock files and manifests — the package manager is the one the repository enforces, not the one you prefer;
- `package.json` scripts, `Makefile`, task runners, CI workflows — the commands come from here;
- `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `docs/`, `specs/` — what already exists gets a path, not a copy;
- the test layout, the generated files, the areas the code itself warns about.

**Run every command before you write it down**, except one that deploys, publishes, deletes, or
needs a credential or a running service: those go in under a `Not run` label saying why. A command
that failed does not go in the file at all — it goes in the report with its error.

## 3. What earns a line

| Earns a line | Why it cannot be derived |
|---|---|
| The exact test, typecheck and lint command, file-scoped where one exists | The agent otherwise guesses the ecosystem's default and runs the whole suite |
| The package manager, as a command | Two lockfiles, or a vendored manager, and the guess is wrong |
| A place where the code misleads — a name that means something else here | Reading it produces the wrong conclusion |
| A decision the user stated, or one written only in a comment | It exists nowhere a reader would look |
| Anything the user corrected twice, or the history shows fixed twice | The second time proves it is not inferrable |
| Generated files, with the command that regenerates them | Editing them by hand looks correct |
| Exact paths to the docs that already exist | Otherwise they are rewritten from scratch |

| Does not earn a line | Instead |
|---|---|
| Architecture, file layout, a directory tree | The agent reads the repository. The documentation lists this under what you can stop doing (read 2026-12-06) |
| Anything already in `README.md` or `CONTRIBUTING.md` | A path to it |
| Linter, formatter or typechecker settings | They are in the config file |
| A prohibition that must not be breached | A hook or a deny rule. An instruction file carries no guarantee of compliance — the documentation says so (read 2026-12-06) |
| Secrets, keys, tokens, connection strings | Nothing. Never, in any form |
| Installed skills, plugins or MCP servers | Nothing |
| Quality slogans — "write clean code", "follow best practices" | Nothing |
| The reason behind a rule | Only where it prevents a likely mistake, in the same bullet |

## 4. Write it

- Headings, bullets, tables. No paragraphs.
- Paths relative to the directory holding the file — which in a root file is the repository root.
  In a nested file, never write root-relative paths. Never "see the docs".
- One rule per bullet, in the imperative.
- Commands go in a table once there are two of them.
- Only sections that have something true to say. An empty section is a line of noise.

```markdown
# <Repository name>

## Commands
| Task | Command |
|---|---|
| Install | `pnpm install` |
| Test one file | `pnpm vitest run path/to/file.test.ts` |
| Typecheck | `pnpm tsc --noEmit` |

## Conventions
- Generated: `src/api/schema.ts` — regenerate with `pnpm generate`, never edit by hand.
- Tests sit beside the file they cover, named `*.test.ts`.

## Where things are documented
| Need | File |
|---|---|
| Release process | `docs/releasing.md` |
| Security policy | `SECURITY.md` |
```

## 5. Shortening one that already exists

Cut in this order, and stop at the line budget set at the top of this file:

1. Every line the agent would do anyway without it.
2. Every line restating a config file, a lockfile or the README.
3. Architecture and layout prose.
4. Rationale that prevents no mistake.
5. Duplicates between the root file and a nested one — the nested copy goes.

Never cut a command, a generated-file warning, or a decision invisible in the repository. Report
what was cut as a count and a list of headings, not line by line.

## 6. Proof

```bash
node <the directory holding this SKILL.md>/scripts/check.mjs <path to the file>
node <the directory holding this SKILL.md>/scripts/check.mjs <path to the file> --root <dir>
```

It reports the line count against 60, 100 and 200, the character count against the nested-file cap,
every backticked path that does not exist, and every command it found. Paste its output.

It checks only paths carrying a separator: a bare filename such as `SECURITY.md` is read by eye.
It resolves paths against the directory holding the file; `--root` overrides that for a
user-scope file whose paths point into a project. A file naming paths under **two or more** roots
cannot be fully checked by either run: the leftovers come back as `MISSING`, and each one is read by
eye and marked `Not verified` or corrected. Say which happened.

Then, for each command the file names, paste what running it printed — the command, not a
paraphrase. A command whose output you did not capture is written `Not verified`.

Whether the agent actually loads the file is `Not verified` unless a fresh session was started and
`/context` listed it.

## Anti-patterns

❌ A directory tree in the file → ✅ The agent reads the repository. Cut it.
❌ `pnpm` written in because the last project used it → ✅ The lockfile decides.
❌ A command copied from `package.json` and never run → ✅ Run it, paste the output, then write it.
❌ `CLAUDE.md` and `AGENTS.md` kept as two copies → ✅ One holds it, the other imports it.
❌ A symlink to bridge the two on Windows → ✅ `@AGENTS.md`, which the documentation prefers there.
❌ A correction appended under the stale line → ✅ Edit the stale line.
❌ "IMPORTANT: NEVER commit secrets" in bold → ✅ A hook. The file guarantees no compliance.
❌ A section heading with nothing true under it → ✅ Delete the section.
❌ 180 lines because the ceiling is 200 → ✅ 60 lines. The ceiling is not a target.
❌ A nested file repeating the root → ✅ Only what differs in that subtree.
