# UI film: phones and real system screens

Resource for `references/ui-film.md`, loaded at its §1 when a film shows a phone, a system screen or
a known app. Phone sizes measured on Apple's images by @norwell_tw's ui-motion (MIT, 3.0.0, read
2026-12-29), reworded.

## Never from memory

A real system or app screen (Messages, an incoming call, Control Center, a lock screen, a known app)
is copied from the maker's own images: newsroom, user guide, frames of official videos. Collect them
in a folder outside the project, note sizes and glyphs as numbers, write in `SHOTS.md` which image
each screen follows. Then compare each built screen with its reference side by side until no
difference is left:

```bash
ffmpeg -nostdin -v error -y -i frame.png -i ref.png -filter_complex "[0]scale=-1:760[a];[1]scale=-1:760[b];[a][b]hstack" cmp.png
```

Status bar and island or notch on every phone screen; system glyphs, never emoji. A contact without
a photograph is a grey monogram; never a real person's face. Apple's screens in a published film need
the user's go-ahead: say so in the report.

## A drawn iPhone

| Part | Value |
|---|---|
| Screen | 776 × 1656 px, so 1 pt = 1.975 px; draw at that size and scale the set, never the reverse |
| Body | 820 × 1700 px, radius 150; screen at (22, 22), radius 128 |
| Status bar | 54 pt; time 17 pt semibold; on the lock screen the carrier replaces the time |
| Island at rest | 126 × 37 pt, 11 pt from the top |
| Home bar | 220 × 8 px, 16 px from the bottom |

- **The island opens in iOS order**: compact content leaves, the black shape grows alone (spring about
  0.55 s), expanded content arrives only when the shape is nearly open and is clipped to it; closing
  runs the other way. On the lock screen it is a card instead.
- **A sheet that opens from a small element** (mini-player to player) starts with that element's exact
  shape and colour, then grows. A dark shape that appears first reads as a bug.
- **A finger tap**: the finger travels, presses, a ripple leaves; the button answers under it.
- **Font**: the system stack. Never bundle SF, never redraw an SF Symbol or an app icon: export the
  real ones on a Mac and keep them in the film's folder, unpublished.

## In the frame

- **A phone standing whole in a 16:9 frame is a strip**: a quarter of the picture. Past 3 s, go in
  until the part that acts is as wide as the frame, or let the film's world stay behind it, or set the
  line against its edge.
- **In a hand**: three layers, fingers and palm behind, the phone, the thumb in front, all inside the
  phone's transform so nothing slides. The four fingers are one closed outline with three notches.
  The frame's edge cuts the wrist. It arrives tilted 8-10°, settles at 1-2°, never quite still.
- In a drawn world the phone is drawn too, in the film's ink and grain: no steel edge, no glass.
