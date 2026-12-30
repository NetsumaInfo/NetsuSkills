# UI film: the eyes that did not make it

Sub-child of `references/ui-film.md`, read at its §9 when the deliverable is a film, once the measures pass. Method of
@norwell_tw's ui-motion 3.0.0 (MIT, read 2026-12-29), reworded. Measures find what is broken; they
never say that a film is confused or that its end is dull.

## Who, and what they get

A new subagent with no context, and a folder holding three files and nothing else: `BRIEF.md` (the
user's words), the film, its contact sheets at 4 frames a second
(`ffmpeg -y -i out.mp4 -vf "fps=4,scale=360:-1,tile=6x6" read-%d.jpg`). No plan, no code, no intentions:
what needs them to be understood is not in the film. No subagent available: answer the same
questions in writing from freshly extracted frames, and say in the report that no fresh eye saw it.

## What they are asked

> You direct motion at a demanding studio. Judge this film against its brief, from this folder only.
> Look at the sheet, then at 12 to 16 full-size frames where the picture changes. You cannot hear.
>
> 1. In two sentences, what does the film say? What was clicked, what changed? What did you guess?
> 2. The five worst defects, each with its time, seen in a frame. Start with what looks like a bug: a
>    cut word, a half-transparent letter, a ghost beside a shape, a label under a wipe, a picture that
>    denies the words.
> 3. When the words move or change, what touches them on that very frame? "Nothing" if nothing does.
> 4. Would it still work with a competitor's name in it?
> 5. The three seconds you would cut, the one you would lengthen.
> 6. The one change that would raise it most.

## What to do with the answer

1. Answer 1 does not name the event of `SHOTS.md`: the idea is not on screen. Give it time, room and a
   clear before and after; that comes before every other defect. Do not take the event out.
2. Open each frame it names. It is right about what it sees, not always about the cause.
3. Fix everything that looks like a bug, with no exception. An effect that needs explaining goes.
4. Make the change of answer 6. **Do not add**: the usual cure is one effect less, one word longer.
5. Render under another name and lay both versions side by side; keep the better one **shot by shot**,
   the end card first and at full size. A fix often breaks what stands beside it.
6. Show the result to another fresh subagent. Stop when no defect is left that you would have to
   explain to the user, or after three rounds.

```bash
ffmpeg -nostdin -v error -y -i before.mp4 -i after.mp4 -filter_complex "[0]fps=2,scale=640:-2,pad=iw+6[a];[1]fps=2,scale=640:-2[b];[a][b]hstack,tile=2x8:padding=24:color=white" versus-%d.jpg
```

Two readers contradict each other: what both see is a fact, repair it; what each would put instead
is a taste, take the one that serves the event. The report says in one or two lines what the last
reader still holds against the film.
