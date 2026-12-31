# UI film: render, encode, seams, sound

Sub-child of `references/ui-film.md`, read at its §2 before the shot list. Ideas from MengTo/Skills
(github.com/MengTo/Skills, MIT, e822e1e, read 2026-12-22), reworded; the commands were run here
with ffmpeg 7.1.

## Same frame every render

- A frame depends only on the time `t`: no timer, no CSS transition, no playing `<video>`, no
  unseeded `Math.random`.
- Wait for `document.fonts.ready` and each `img.decode()` before the first capture.
- A GSAP timeline is set to each frame with `totalTime(t)`, never `seek(t)`: `references/gsap.md` §4, read it before the timeline.
- Proof: capture one `t` by jumping straight to it, and again after playing every frame from 0, then
  compare. Two direct jumps agree even when the film is wrong.

## Sharp and whole

- A capture, a logo or a picture is never drawn larger than its own pixels: take it at a device
  scale factor at least equal to the closest camera scale it gets.
- A scene boundary is rounded to a whole frame once and shared by both scenes, or one frame of the
  wrong scene flashes. A 10 fps sheet misses it: look at every frame around each seam.

```bash
ffmpeg -nostdin -v error -y -ss <seam - 0.25> -i out.mp4 -t 0.5 -vf "fps=30,scale=240:-1,tile=5x3" -frames:v 1 seam.png
```

## Encode from frames

Convert to BT.709 and tag it: by default ffmpeg converts with BT.601 and writes no tag. The
`-color_primaries` and `-color_trc` flags alone did not reach the file (7.1): `setparams` does.
`-framerate` is the render's own rate. With sound, add the mix: `-i mix.wav` after the frames input,
and `-c:a aac -b:a 192k -shortest`.

```bash
ffmpeg -nostdin -y -framerate 30 -i frames/%05d.png -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709" -c:v libx264 -crf 18 -movflags +faststart out.mp4
ffprobe -v error -select_streams v:0 -show_entries stream=color_space,color_primaries,color_transfer -of compact out.mp4
```

## Sound

From ui-motion 3.0.0 (MIT), reworded. Three lines in `SHOTS.md` before the first effect:

1. **What is it made of?** Take the sound of what is seen: two or three matters for the whole film
   (paper, wood, a click). One of each sounds like a sample pack.
2. **Where are we?** A real place has an air under its shots; no place, the music holds the ground.
3. **What is the loudest moment?** One, with 0.2-0.4 s of near silence before it. The others at half.

- A film over about 15 s that tells something gets a music bed; a short one gets effects only. Music
  comes from the user or a licensed source, never generated in code.
- One sound per cause, its cause on screen: no whoosh on a cut that does not move, no pop on a fade. At
  most 4 struck sounds in any second, one every 0.8 s on average.
- A struck sound's attack lands 0-45 ms after its picture, never before; a whoosh is loudest in the
  middle of its move and lasts as long as it.
- A sound sits where its cause is on screen, left or right. Things that arrive in a series take notes
  that climb, in the key of the music.
- A phone's speaker plays almost nothing under 250 Hz: a big hit needs a body above it.
- Under a voice: effects halved, the bed about 11 dB below it. Without one: the bed dips about 4 dB
  under an effect, 7 under the big hit.

These are measured, not heard: say so in the report.

## Master the sound

Two passes, to the target of `ui-film.md` §8 (`<target>`: -14 with music or a voice, -16 with effects
only). The first prints the measures; the second takes
them. `-ar 48000` is needed: `loudnorm` works at 192 kHz and would keep it. `master.mp4` is then the
delivered file: run `ui-film.md` §8 and §9 on it.

```bash
ffmpeg -nostdin -i out.mp4 -af loudnorm=I=<target>:TP=-2:LRA=11:print_format=json -f null -
ffmpeg -nostdin -y -i out.mp4 -af "loudnorm=I=<target>:TP=-2:LRA=11:measured_I=<input_i>:measured_TP=<input_tp>:measured_LRA=<input_lra>:measured_thresh=<input_thresh>:offset=<target_offset>:linear=true" -ar 48000 -c:v copy -c:a aac -b:a 192k -movflags +faststart master.mp4
```

## With a voiceover

The voice is the clock: record or generate it first, then time each scene to its words. The picture of
a thing leads its word by 0.1-0.2 s; a caption word lights up to 2 frames early, never late. Write 140-160
words a minute: 15 s hold about 35.

## A 9:16 cover or title

Keep it inside the centred 3:4 of the frame (1080×1920: y 240 to 1680): a profile grid such as
Instagram's crops to it.
