# GSAP: the traps

A resource. `references/motion.md`, `references/scroll-stage.md` and `references/ui-film-render.md` load it when the
project already uses GSAP. It does not make GSAP the default: `motion.md` §9 still picks the tool, its §1 still
decides whether anything moves.

From GreenSock's own skills (github.com/greensock/gsap-skills, MIT, aed9cfd, read 2026-12-31), reworded. "Run" = checked
here on gsap 3.15.1; "source" = read in its code.

## 1. Licence

GSAP and all its plugins are free, commercial use included, under Webflow's "Standard no charge" licence, which is
not MIT. It forbids one use: a tool that lets people build animations visually, without code, in competition with
Webflow (gsap.com/standard-license, modified 2025-05-30, read 2026-12-31). A product that is an animation builder:
say so before adding it.

## 2. Tweens and React

- Two `from()` or `fromTo()` on one property of one target: `immediateRender: false` on the later one, or its start
  value shows at once.
- React: `useGSAP(() => { … }, { scope: ref })` from `@gsap/react`, never a bare `useEffect`. Without the revert, a
  `from()` that runs twice (StrictMode) takes the hidden state as its end, and the content stays hidden (run).
- A tween made later, in a click handler or a timeout, is outside that cleanup: wrap it in `contextSafe`, and remove the listener.
- Following the pointer: one `gsap.quickTo(el, "x", { duration: 0.4 })`, not a new tween per event.
- Reduced motion: `gsap.matchMedia()` with `(prefers-reduced-motion: reduce)`; it reverts by itself, so no
  `gsap.context()` inside it.

## 3. ScrollTrigger

- It goes on the timeline or on a lone tween, never on a tween inside a timeline.
- `scrub` or `toggleActions`, not both: `scrub` wins.
- Pinned: animate a child of the pinned element, never the element itself.
- Sideways reel: the moving tween has `ease: "none"`; triggers inside it take `containerAnimation`, with no pin and no snap.
- Positions are measured once. Late images, fonts or data need `ScrollTrigger.refresh()`; a resize does it alone, except a
  touch screen's height change of 25 % or less (source).
- Create triggers from the top of the page down. Otherwise `refreshPriority`: the **higher** number refreshes first
  (source; GreenSock's skill says the reverse).
- Values computed from the layout are functions, `x: () => -track.scrollWidth`, with `invalidateOnRefresh: true`: without
  it they keep the first measure (run).

## 4. Rendering frame by frame

- One paused master timeline holds everything, delayed calls included. Each frame: `tl.totalTime(t)`. `seek(t)`
  silences `onUpdate` and `call()`, so a canvas or a counter drawn there never changes (run).
- Two `to()` that overlap on one property give a frame that depends on how you got there: at 1 s, 50 by jumping and 25
  by playing (run). Use `fromTo()` for the later one, with `immediateRender: false`; `overwrite: "auto"` does not fix it.
