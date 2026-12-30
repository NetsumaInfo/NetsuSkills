# Motion: fix, reduce or remove what exists

Sub-child of `references/motion.md`, read when the task fixes, calms, reviews or removes an animation that already exists.
Detail only: the frame, the rules of every pass, the proof and the report stay in `motion.md`.

## 1. Reduce it

**Reducing instead of deleting**, when the purpose holds but the tier is too frequent:

| Today | Reduced to |
|---|---|
| Hover with scale, lift or shadow growth | Colour or opacity only, 150 ms at most, `ease` |
| Slide or scale entrance on a frequent surface | Opacity only, 150 ms |
| Over 300 ms on product UI, outside the exceptions of `motion.md` §2 | 200 to 250 ms, same curve |
| Stagger over 300 ms in total | 30 ms a step, or fade the group as one |
| Infinite loop on a persistent element | Run once, keep the static end state |

If reducing leaves too little to carry the purpose, delete it.

## 2. Order of fixes

Prefer the earliest that solves it: delete it → reduce it → fix the easing → fix the origin and
the entrance scale → make it interruptible → move it off the main thread → asymmetric timing (slow
where the user decides, snappy where the system answers) → polish (blur mask, stagger,
`@starting-style`) → accessibility and cohesion.

Cohesion is last and it is real: a playful product may be slower and softer, a dashboard stays
crisp, and five near-identical hand-typed curves in one codebase is a consolidation finding.
