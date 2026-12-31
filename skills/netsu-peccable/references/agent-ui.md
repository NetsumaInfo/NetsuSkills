# Agent UI: AI chat, tool calls, approvals and runs

A resource. `references/new-ui.md` §6 and `references/review-ui.md` §5 load it when a screen shows
what an AI model or an agent does: a chat with a model, tool calls, a request for approval, a run
with steps or sub-agents, its time and its cost. Wording of the states stays in
`references/states.md`; motion values in `references/motion.md`.

Source: affectUI, github.com/flohoeller/affectui (MIT), `skills/affectui/INSTRUCTIONS.md`,
`checklist.md` and the three `example-*.md`, read 2026-12-17. Ideas reworded; its components,
registry and paid items are not needed to follow these rules.

## 1. Real state only

- Every status, step, timer, token count and cost comes from the app's real state: the chat
  library's message status and tool parts, the agent's events or spans. Never a demo label: an app
  that does not search the web never says "Searching the web".
- Waiting with nothing known says only that: "Réflexion…" / "Thinking…". A named phase appears
  only when the backend reports it.
- Times are counted from the run's start; a running item keeps its clock running.
- Costs and tokens are stored per step (the step's own, never its children's) and summed by the
  tree. A total that disagrees with its rows is a bug (`references/click-feedback.md` §1).
- A flat list of events with parent ids becomes a tree once per update; an event whose parent has
  not arrived yet waits for the next update instead of becoming a second root.

## 2. What each thing shows

| Thing | Shows | Never |
|---|---|---|
| Model thinking or writing | The message growing in place, then its actions (copy, regenerate, feedback) under it once done | A bare spinner for the whole answer |
| Tool call | One human line per tool (« 3 fichiers lus dans `src/` » / "Read 3 files in `src/`"), its status, its input and output folded under it; consecutive calls grouped | Raw JSON in the thread |
| Failed call | Marked failed in the same item, with the error message and a retry where it makes sense | A silent stop, or the error only in the console |
| Approval request | What the agent wants to do, why, the input (or the diff) and the steps waiting on it; Approve, Reject, and Edit when the input can change | A browser `confirm()`, or the request hidden in a log |
| Decision taken | Stays in place: approved, rejected or edited, by whom, when | Disappearing once answered |
| Run with sub-agents | Who did what (a tree), where the time went (a waterfall from the run's start), where the money went (cost per step) | One progress bar for a run that branches |

- One approval inline in a chat: a card in the thread. Several in one run: open ones stacked on
  top, decided ones listed below, in order of arrival. Many runs: one queue, riskiest first.
- An approval answers at once on screen, then sends; a failed send reopens it with the reason.

## 3. Look and motion

- **One animated item per area** (a message, a card, a panel, the composer); two moving side by
  side compete.
- **Quiet colour**: summaries and progress stay grey; status colour only where something failed
  or waits for the user. No coloured dots, rings or halos added around items.
- **Nothing jumps**: an item keeps its size from running to done; a folded output opens below
  without moving what is above.
- **No duplicate information**: no progress bar next to an item that shows progress, no count it
  already shows, no card around an item that already is one.
- **Decorative motion stays out**: shimmer text, reveal effects and backgrounds belong on
  marketing pages (`references/landing-build.md`), never on these screens. A shimmer on the one
  line that says "Thinking" is the exception, and it stops under reduced motion.

## 4. Check

- [ ] Every label, status, time and cost traced to real state; no demo text left (grep the demo
      strings of any kit used).
- [ ] Loading, empty, failed call and decided approval each triggered once and captured.
- [ ] Enter in the composer follows `components-forms.md`: nothing is sent while a word is composed.
- [ ] No raw JSON, bare spinner or `confirm()` left in the AI part of the UI.
- [ ] Totals equal the sum of their steps on a run with at least one sub-agent.
