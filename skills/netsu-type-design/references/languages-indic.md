# Languages: Indic scripts and Sinhala

Sub-child of `references/languages.md`, read when the brief has one of them.
Detail only: marks, Latin letters and the last check stay in `languages.md`. Numbers for an em of 1000.

"Trace a model" below: draw your own strokes over the model in `look_glyphs`, never copy its paths.

## Scripts

- **Devanagari (hi, mr, ne)**: trace a model (step 7; Windows has Nirmala UI, a .ttc: `index`
  0; else Noto Sans Devanagari, OFL). Measured in Nirmala UI, scaled to an em of 1000 with Latin
  caps at 700 (2026-11-06): the headline's top at 728, its ink 17 past both edges so words join
  (side bearings −17 and −17: `set_spacing` with 0 leaves gaps);
  bodies from 0 to the headline, as wide as their shape asks (र 489, न 607, ग 624, म 673, क 863);
  ा 260; े above from 714 to 1035; ु below from −250; ascender 1079, descender −251. Set the
  ascender and descender so before drawing: the marks pass the usual 800 and −200, and the checks
  say lines collide. A headline at 600 beside Latin caps of 700 looked too small. A stem at the
  right ends about 90 inside the advance, the headline running past it (measured on the model in a
  blind run). A model keeps its own em: `list_fonts` gives its advances in its units (Nirmala UI:
  2048), while `look_glyphs` scales it to your cap height. Families, in
  this order: the consonants with a full stem at their right (ग घ च ज ञ ण त थ ध न प ब भ म य ल व
  श ष स, then क ख फ), those without (ङ छ ट ठ ड ढ द ह र), the vowels अ आ इ ई उ ऊ ऋ ए ऐ ओ औ, the
  spacing signs ा ि ी ो ौ (ि with its headline: the text engine draws it before its consonant),
  the marks े ै ं ँ above and ु ू ृ ् ़ below (advance 0), the digits ०–९ (their own shapes, from
  the model, not the Latin figures).
  Then the forms: `<consonant>.half` (for a consonant with its stem at the right, the letter
  without its stem, narrower; क ख फ keep their stem and lose their right part: trace each), `uni0930.rphf` (a hook above, advance 0, ink left of x 0), `uni0930.blwf` (a short
  stroke under the stem, advance 0), the conjuncts क्ष `uni0915_uni094D_uni0937` and ज्ञ
  `uni091C_uni094D_uni091E` (त्र श्र are welcome, named the same way). The model keeps its half
  forms, reph and conjuncts under these names: trace them with `look_glyphs {glyphs:
  ["uni0915_uni094D_uni0937", "uni0915.half"], model}`. Conjuncts look nothing like their parts. A conjunct made of components (`.half` and the full
  letter, or a letter with `scale`, its strokes thinner too) passes `languages`; a drawn shape, as in the model, reads better. `languages` names
  the rest.
- **Bengali and Assamese (bn, as), Gurmukhi (pa), Gujarati (gu), Tamil (ta)**: trace a model as
  for Devanagari; Nirmala UI (index 0) draws all four. Measured in it, scaled to Latin caps at 700
  (2026-11-16): Bengali and Gurmukhi hang from a headline whose top is at 728, its ink 17 past
  both edges, as Devanagari. Bengali: headline 656 to 728, stems about 70 wide; letters wide (ক
  878, ন 689, র ব 608, ম 726, ল 721, া 251 advance); ং is a spacing sign (advance 466, a ring
  and tail from −59 to 645, under the headline), as ঃ; the reph sits on the headline, from 728 to
  1080 and x −487 to −129 (set the ascender to 1080 first); the ya-phala is a spacing glyph with
  its headline (advance 329). A blind run (Nodi, 2026-11-17) drew letters 560 wide, then had to
  rescale them; it made ং a mark, and its conjuncts were two letters squeezed side by side: they
  pass `languages` and read as nothing. The model keeps the conjuncts, রু রূ, the reph and the
  phalas by these names (Nirmala UI has them all since 2026-11-17): trace each with
  `look_glyphs {glyphs, model}`, and spend the budget on two passes per family. A second run
  (Padma, about 90 calls, every letter traced) read as text at large sizes; ঙ ঞ শ ম ল stayed weak
  and its conjuncts were still squeezed letters, drawn before the model had them. Gujarati has
  no headline, its bodies from 0 to about 712 and their side bearings open (ક ink 47 to 529 on 585); Tamil has none either, its bodies from
  0 to 584 (Latin x-height 512), some with a tail to −209 (ந ர), and wide: க 885, ட 851, ம 959,
  ர 708, ன 1255, ண 1687, ா 709, ெ 889, ை 1221 (advances). In the model ி is spacing (advance
  261, its loop reaching back to −248 over the letter) and ீ ு ூ ் are marks of advance 0. A
  consonant with ு or ூ is one wider glyph with its own foot (கு 1058, மு 1248, down to −209): the
  model draws all 36, trace each; a consonant with one generic foot added reads poorly (Tamarai,
  blind run of 2026-11-17). Vowel signs drawn before their
  consonant are spacing glyphs: ি ে ৈ, ਿ, િ, ெ ே ை. Signs in two parts (ো ৌ ொ ோ ௌ): draw their
  parts (ে া ৗ, ெ ே ா ௗ) and `compose` makes the whole. Forms, as `languages` names them:
  Bengali the reph `uni09B0.rphf` (Assamese `uni09F0.rphf`), ra-phala `uni09B0.blwf`, ya-phala
  `uni09AF.pstf` (a spacing hook after the letter), ten common conjuncts and রু রূ; Gurmukhi
  ra, ha and va below (`uni0A30.blwf`, `uni0A39.blwf`, `uni0A35.blwf`); Gujarati as Devanagari
  (half forms, reph, ra below, ક્ષ જ્ઞ) and રુ રૂ; Tamil each consonant with ு and ூ drawn as one
  (கு `uni0B95_uni0BC1`, 36 glyphs, their shapes differ: trace each), டி டீ, க்ஷ, ஸ்ரீ. The
  Tamil pulli ் sits above the letter. Only Bengali has been drawn blind (once); the others not yet.
- **Odia (or), Malayalam (ml)**: trace Nirmala UI too (2026-11-17, measured). Malayalam was drawn
  blind once honestly (Kayal, 2026-11-22, about 66 calls): ml complete, read loosely; the vowels
  and ജ ഝ ഞ ഡ ഢ ണ ദ ബ ഭ യ ശ ഷ സ ഴ ള weak, the letters drawn narrower than the model's. Read the
  model's advances with `list_fonts {name, chars}` before drawing a family. Odia was drawn
  blind once (Mahanadi, 2026-11-22, about 50 calls, by hand with `stroke`): it read as Odia text;
  ଝ ଞ ହ ୟ ଯ ଙ ଘ ଗ and the vowels ଇ ଈ ଉ ଊ were weak, and its conjuncts, scaled copies stacked
  with components, did not look like Odia ones: draw each as one shape. Odia: round tops at 728, no headline, letters about 683 wide with side bearings of 39;
  ି is a mark above (772 to 909), the reph sits from 728 to 1015 and left of x 0. Malayalam:
  bodies to 712 and wide (ക 1179, ന 1016, ര 824, ാ 565); ു is spacing (advance 375, down to
  −251); ് and the dot reph ൎ are marks above (767 to 1019); the ra before its consonant
  `uni0D30.pref` is a narrow spacing glyph (advance 287), the ya-phala `uni0D2F.pstf` advance
  532. The model has most conjuncts by name; in Odia it lacks eight of the ten `languages`
  counts and in Malayalam three, ണ്ണ ല്ല സ്ത (it builds them another way), and the va-phala
  `uni0D35.pstf`: draw those as the shapes they are, not two letters side by side.
- **Telugu (te), Kannada (kn)**: trace Nirmala UI (2026-11-17, measured, not drawn here yet).
  Telugu bodies from 0 to about 600, the head stroke (talakattu) up to 853; క 583, మ 1178, ర 733
  wide; the signs ి ె ా are marks above, their ink left of x 0 and from y 541 to 881 (ి); ు is
  spacing (487). The model draws ఖ ఙ జ ఞ ణ బ ఱ ల without a head stroke: they need no `.base`. Kannada
  bodies to about 600, the head up to 798; ಕ 723, ಮ 1289; ಾ spacing (618), ಿ ೆ marks above. Each
  consonant's form below (`.blwf`, the vattu or ottu) hangs to about −225: set the descender to
  −300 before drawing them, or every one is named below the descender. A blind run (Godavari,
  2026-11-22, about 66 calls, by hand) made te complete; it read as Telugu, ఘ జ ఝ ఞ ఙ ళ య శ and
  the vowels weak, its vattus scaled copies of the letters. Draw each consonant,
  then its `.base` without the head stroke, then the signs; `compose {syllables}` makes the
  hundreds of syllables (కి is base and sign side by side); look at a family in `proof` and redraw
  by hand the few that do not join (the model draws each one: `look_glyphs {glyphs, model}`).
  The Kannada reph `uni0CB0.rphf` comes after the syllable. Telugu writes no reph: ర్క is ra
  with ka below.
- **Sinhala (si)**: trace Nirmala UI (2026-11-22, measured, not drawn here yet). Round bodies
  from 0 to about 595, wide (ක 1036, ග 920, ම 835), some rising to 862 (ර); ා is spacing (406),
  ෙ ෛ are drawn before the consonant (ෙ 684); ි ් above and ු ූ below are marks; ෘ ෟ ං ඃ
  are spacing. ආ ඇ ඈ are අ with ා ැ ෑ as components (x: the advance of අ), ඖ is ඔ with ෟ, ඓ is
  එ with ෙ. A blind run (Kelani, 2026-11-22, about 72 calls, by hand on the model) read as
  Sinhala text; the wide ඣ ඤ ඥ ණ and the curls of ඞ ඟ ඨ ඳ ඹ ෂ ළ were weak. Each consonant
  with the al-lakuna ් and with ු ූ is one glyph in the model (ක් කු): draw `.base` where the
  sign changes the letter, then `compose {syllables:"si"}`, and redraw by hand those that join
  in their own way. Conjuncts joined by ZWJ (ක්‍ෂ) are not shaped: the text shows the al-lakuna.

## Pangrams for proof

```
hi  ऋषियों को सताने वाले दुष्ट राक्षसों के राजा रावण का सर्वनाश करने वाले विष्णुवतार भगवान श्रीराम
bn  বাংলা ভাষা পৃথিবীর অন্যতম প্রধান ভাষা। ক্ষমা, রুমাল, বর্ষা, কৌতুক, বাক্য, প্রেম (sample)
pa  ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਗੁਰਮੁਖੀ ਲਿਪੀ ਵਿੱਚ ਲਿਖੀ ਜਾਂਦੀ ਹੈ। ਪ੍ਰੇਮ (sample)
gu  ગુજરાતી ભાષા ગુજરાતી લિપિમાં લખાય છે. ક્ષમા, ધર્મ, પ્રેમ (sample)
ta  தமிழ் மொழி உலகின் மிகப் பழமையான மொழிகளில் ஒன்று. கூட்டம், டிசம்பர், ஸ்ரீ (sample)
or  ଓଡ଼ିଆ ଭାଷା ଏକ ପ୍ରାଚୀନ ଭାଷା। କ୍ଷମା, ଧର୍ମ, ସତ୍ୟ (sample)
ml  മലയാളം ഒരു ദ്രാവിഡ ഭാഷയാണ്. ക്രമം, സത്യം, കേരളം (sample)
te  తెలుగు భాష ఒక ద్రావిడ భాష. కృష్ణ, సత్యం, ప్రేమ (sample)
kn  ಕನ್ನಡ ಒಂದು ದ್ರಾವಿಡ ಭಾಷೆ. ಕೃಷ್ಣ, ಸತ್ಯ, ಪ್ರೀತಿ (sample)
si  සිංහල භාෂාව ශ්‍රී ලංකාවේ භාෂාවකි. කුමක්, ගෙදර (sample)
```
