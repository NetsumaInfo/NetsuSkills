# Languages: Greek, Cyrillic, Armenian, Georgian

Sub-child of `references/languages.md`, read when the brief has one of them.
Detail only: marks, Latin letters and the last check stay in `languages.md`. Numbers for an em of 1000.

## Letters

Build the letters that are not Latin from the parts you already have:

| Letter | From |
|---|---|
| б в ь ъ ы | the b bowl at x-height (в: two bowls, ε-style), with a flat top stroke for б |
| г п т л д | small capitals at the x-height: Γ Π Τ shrunk; л and д take a leg bent to the left; д ц щ a short descender (−120) under the right foot |
| и й я | N and R turned: `copy_glyph` then `transform {scale:[-1,1]}` and `set_spacing` again |
| ж ф ш щ ю | wide: ж = к and its mirror sharing the stem; ф = o around a stem from descender to ascender; ш = three stems and a base; ю = stem, bar, o |
| з э є | the s method (one band shared by two arcs); э = c turned, with a bar |
| Γ Δ Λ Π Σ Ω Ξ | Γ = F without the middle arm; Δ Λ = A without and with its bar; Π = H with a top bar; Σ = a zigzag E; Ω = O open at the bottom on two short feet |
| α β γ δ ζ η θ λ ξ π σ ς φ χ ψ ω | α = o + a tail to the right; η = n with a long right stem going down; θ = O with a bar; π = Π small; σ = o + a top stroke to the right; ω = two u; ζ ξ ς: a hook under the baseline, the s method for their curves |

- **Greek (el)**: `compose` makes the letters shaped like Latin ones (Α Β Ε Ζ Η Ι Κ Μ Ν Ο Ρ Τ Υ Χ ο).
  Draw α β γ δ ε ζ η θ ι κ λ μ ν ξ π ρ σ ς τ υ φ χ ψ ω and Γ Δ Θ Λ Ξ Π Σ Φ Ψ Ω. Lowercase Greek is
  rounder than Latin: α as an o with a tail, ε as a 3 turned, ι without a dot, ς final sigma with a
  descender. The tonos of ά έ is an acute, steeper.
- **Cyrillic (ru, uk)**: `compose` makes а е о р с у х і ј ѕ and А В Е К М Н О Р С Т Х. Draw the
  rest. Lowercase в г к л м н п т are small capitals at the x-height, not Latin shapes; д ц щ have a
  short descender at the bottom; и й are N turned; ж ф ш щ ы ю are wide (m width or more); я is R
  turned. ё = е + dieresis, й = и + breve (composed). Ukrainian ґ (г with an up-turn), є, ї.
  Belarusian ў (у + breve). Serbian and Macedonian ђ ћ џ љ њ ѓ ќ: ђ ћ = h with a bar, џ = ц with
  the descender in the middle, љ њ = л н + ь. Kazakh ә ғ қ ң ө ұ ү һ (һ and ә made from h and ə).
- **Armenian (hy)**: 38 letters with case; lowercase on the x-height, many with ascenders or
  descenders (բ գ դ ե զ է ը թ ժ ի լ...); uppercase on the cap height. Strokes rounded, few
  diagonals. ։ is the full stop (two dots, as a colon), ՝ ՞ ՛ sit above the line.
- **Georgian (ka)**: 33 letters, no case. Round bodies on the x-height; many letters have an
  ascender (ბ ზ თ ი...) or a descender (გ დ ე ვ...), rarely both. Draw the x-height body once and
  build each letter from it: one circle language, like o.

## Pangrams for proof

```
el  Ξεσκεπάζω την ψυχοφθόρα βδελυγμία
ru  Съешь же ещё этих мягких французских булок, да выпей чаю
uk  Чуєш їх, доцю, га? Кумедна ж ти, прощайся без ґольфів!
bg  Ах, чудна българска земьо, полюшвай цъфтящи жита
sr  Фијуче ветар у шибљу, леди пасаже и куће иза њих и гунђа у оџацима
hy  Բարեւ, աշխարհ։ (sample)
ka  ქართული ენა — სწრაფი ყავისფერი მელა (sample)
```
