# UI film: site cards and loops

Sub-child of `references/ui-film.md`, read when the deliverable is a card for a site, or it loops.
Detail only: the frame, the rules of every pass, the proof and the report stay in `ui-film.md`.

## 1. The card

- **Composition**: a ground from the project's palette; the browser window large and cropped,
  bleeding off one or two edges, so only the acting region is in frame. Window dots and the
  product's real domain centred in the bar. The ground stays visible on at least two edges in
  every shot, at least 6 % of the frame at the tightest push: lay the content out compactly
  (within about 85 % of the frame) instead of pushing harder.
- **One story per card**: 4-6 s, one action, one payoff.
- **Loop**: the last frame equals the first. Hide the reset inside a motion: the camera returns
  to the opening framing while changed parts fade back over 0.3-0.4 s. Never a cut to the start.
- A site card plays muted: no sound.

## 2. Made in one page

A short loop made in one page (a logo
animation, a square social clip) can be encoded to MP4 in the browser with Mediabunny
(`Vanilagy/mediabunny`, MPL-2.0: using it is free, changes to its own files must be published;
read 2026-12-17), or to a GIF with gifenc (`mattdesl/gifenc`, MIT), then measured with `ui-film.md` §9 like
any render.

## 3. The loop seam

For a loop, compare the first and last frames: `ffmpeg -i out.mp4 -frames:v 1 first.png`,
`ffmpeg -sseof -0.05 -i out.mp4 -frames:v 1 -update 1 last.png`, then
`ffmpeg -i first.png -i last.png -lavfi ssim -f null - 2>&1 | grep -o "All:[0-9.]*"` (≥ 0.98). Under 0.98, the check fails.
