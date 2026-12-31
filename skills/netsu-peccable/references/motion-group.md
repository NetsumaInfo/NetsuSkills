# Motion: several things moving at once

Sub-child of `references/motion.md`, read when two or more elements move in one change, a list arrives, a container resizes between views, or one view replaces another.
Detail only: the frame, the rules of every pass, the proof and the report stay in `motion.md`.

From Emil Kowalski, github.com/emilkowalski/skills (MIT), 2f93ed7, read 2026-12-17, `choreograph`. Durations and stagger limits stay in `references/motion.md` §2 and §7.

- **Cast first**: one lead (moves first and furthest), support (less), decoration (fades only),
  static (everything else). Two leads is a hierarchy problem motion cannot fix. Most groups shrink
  here: a panel slides in and its items are simply there.
- **One entrance per container**: never the panel's entrance and a stagger of its children.
- **Together by default.** Sequence only when order carries meaning (reading order, cause then
  effect) or when both at once would look broken (two dense views in a box changing width and
  height); then the second starts just before the first ends.
- **Never a uniform stagger**: delays that shrink down the group, the lead travelling furthest.
- **A leaving element leaves the layout at once** (Motion `mode="popLayout"`, or
  `position: absolute`), so its siblings close the gap while it fades. Swapping two views in one
  container is a crossfade the same way, never `mode="wait"`.
- **One timing family per component**: a drawer that opens in 500 ms does not resize in 200 ms.
- **Duration follows the distance**: `clamp(0.15s, Δheight / 500, 0.27s)` for a container
  resizing between views.
- **Direction**: forward enters from the right, back from the left; with Motion, pass the
  direction as `custom` to `AnimatePresence` and to the child, or the exit uses the old one.
- **Exits** run all at once, shorter, and leave the way they came. Never reverse-stagger.
- **Linked values**: a backdrop's opacity derived from the drag progress of its sheet
  (`useTransform`), never a second animation.

- **Stagger from a total**: when the count varies, derive the step from the total of `motion.md`
  §7, within its step range, delays shrinking down the group (above). On a grid, the delay follows the
  distance from the clicked cell, so the wave spreads in a circle.
  (anime.js v4, github.com/juliangarnier/anime, MIT, commit 271ec67, read 2026-12-17)

- One view or image replacing another: capture before, first, middle, last and settled frames, and look
  for five failures (impeccable 4.13, `motion-reviewer.md`, read 2026-12-31): the entrance plays again on
  content already there; the crossfade dips (the two opacities add up under 0.95) or doubles; one part ends later than
  the rest; the element on top changes when the transition ends; a shadow snaps on or off.
