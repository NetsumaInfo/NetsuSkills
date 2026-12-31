# Reference match: building what an image shows

A resource. `references/new-ui.md` §4, `references/visual.md` §1 and `references/components.md` §1 load it when the
user gives a mockup, a capture or a design export and wants that result. The image outranks taste, the
AI-look list and this skill's fallbacks; accessibility and the project's own components stay. Values taken
from someone else's site follow the reference site rule of `references/setup.md` §1.

Ideas from impeccable 4.13 (Apache-2.0, `finish-reviewer.md`, `region-map.md`, read 2026-12-31), reworded.

## 1. Before building

List what is visible in the image, region by region, from the image alone, before reading any plan or code. One row
per element: what it is, where it sits, its size against its neighbours, its colour sampled from pixels, never guessed.

Three rows are always there, because they are the ones that get lost:

| Row | What to note |
|---|---|
| Letters | Width, weight, contrast, how strokes end. Then the nearest face the project may use, named as a substitute if it is one |
| Material | Flat, or painted, textured, photographic. A painted or photographic area is an image file: CSS or a clean vector in its place is a miss. No file: ask for it, leave a labelled gap |
| Ground | The background colour, read from pixels on both images |

What the image does not show (hover, empty, error, phone width) goes in one message to the user, with a
recommended answer. Nobody can answer: apply the recommended answer and
list it in the report as not decided.

## 2. After building

Same size, same crop, the two images side by side. Each row of §1 takes one word:

| Word | Means |
|---|---|
| match | Same at a glance and in the sampled value |
| adapted | Different, for a reason written beside it: contrast, real text length, a project component |
| missing | In the image, not in the build |
| contradicted | There, but it says something else |
| added | In the build, not in the image |

`missing`, `contradicted` and `added` are fixed, then compared again on a new capture. "Adapted" with no
reason is `contradicted`. The table goes in the report.
