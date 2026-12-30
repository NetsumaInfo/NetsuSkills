# Languages: Arabic, Persian, Urdu, Hebrew, Yiddish

Sub-child of `references/languages.md`, read when the brief has one of them, or Biblical Hebrew.
Detail only: marks, Latin letters and the last check stay in `languages.md`. Numbers for an em of 1000.

## Arabic, Persian, Urdu

Right to left, no case, every letter on a baseline stroke that runs through the word. Look at a
model first (Noto Kufi Arabic or Noto Naskh Arabic, OFL; Windows often has them). Measured in Noto
Kufi Arabic, Latin x-height 536, caps 714 (2026-11-06): teeth of ب س and the bodies of ع م at
475–517; alef, lam and kaf at 760; descending tails (ر و م ع) to −240 or −320; `.init` and `.medi`
forms draw their joining stroke 10 past the edge they join by; ٮ isolated 778 wide, `.init` 301,
`.medi` 341, `.fina` 821. Order:

1. **Skeletons with their forms**, one `edit_font`: ا د ر و (isolated + `.fina`), and ٮ uni066E,
   ں uni06BA, ى uni0649, ح س ص ط ع ڡ uni06A1 ٯ uni066F ه ل م ك (isolated + `.init` `.medi` `.fina`).
   `.init` is the start of a word: its baseline stroke reaches x 0 (left). `.fina` reaches the
   advance (right); `.medi` both. The checks name a form that does not touch its edge.
2. **Lam-alef**: uni0644_uni0627 and its `.fina` (lam and alef as one shape: lam on the right, read
   first, alef on the left; the `.fina` joins by the right, the lam's side), then the same with
   أ إ آ (uni0623 uni0625 uni0622): `set_glyph` with components, the ligature and the hamza or madda.
3. **Dots as marks**, then one `compose` of every letter with dots (ب ت ث ن ي ج خ ذ ز ش ض ظ غ ف ق ة
   أ إ آ ؤ ئ, and پ چ ژ ی for Persian, ٹ ڈ ڑ for Urdu): it makes each letter and all its forms.
   ج چ: their dots sit inside the bowl; fix those with `set_glyph` components after.
4. **Draw** ء ك ه (and ھ ہ ے for Urdu, with their forms), the Arabic-Indic digits ٠–٩ (ar) or ۰–۹ (fa, ur), and ، ؛ ؟.

Measured in a monoline test (2026-11-06, stroke 70, `proof` and the app): teeth of ب س 200–250
high, alef 700, lam 750; dots squares of 80, above at y 330–410, below at y −230 to −150;
`.init` and `.medi` of ٮ 200 wide. `compose` keeps a dot at the height it is drawn and lifts it only
when it would touch a taller letter: draw dots at their place over a tooth.

5. **Harakat** (optional, for teaching texts and the Quran): fatha, kasra, damma, sukun, shadda and
   the tanwin (U+064B to U+0652) as marks of advance 0; the font sets them on each letter and form.

## Hebrew, Yiddish, Biblical Hebrew

- **Hebrew (he)**: right to left, no case. Letters sit on the baseline and rise to a height
  between the x-height and the cap height (about 560); horizontal strokes thicker than vertical
  ones (the reverse of Latin). Final forms ך ן ף ץ go down to the descender. `proof` and the app
  set it right to left.
- **Biblical Hebrew (hbo)**: the points, and the accents of cantillation (te'amim, U+0591 to
  U+05AF) as marks of advance 0, small and lighter than the letters. Draw each where it
  sits over or under a letter; the font puts it on every letter. Pashta ֙, zarqa ֮ and telisha qetana
  ֩ go past the left edge of the letter, telisha gedola ֠ past its right edge, yetiv ֚ and dehi ֭
  below and right. Maqaf ־ is a high hyphen, paseq ׀ a thin upright, sof pasuq ׃ a colon: all three
  spacing glyphs. Proof with Genesis 1:1 below.
- **Yiddish (yi)**: Hebrew letters, ײ װ ױ (two letters joined, drawn as one), and points as marks
  with advance 0: patah ַ  kamatz ָ  hiriq ִ  under the letter, dagesh ּ  in it, rafe ֿ  over it.
  Draw the shin dot ׁ over the right arm of ש, where it goes: it stays where drawn.

## Pangrams for proof

```
he  דג סקרן שט בים מאוכזב ולפתע מצא חברה
yi  ייִדיש איז אַ שפּראַך (sample, not a pangram)
hbo בְּרֵאשִׁ֖ית בָּרָ֣א אֱלֹהִ֑ים אֵ֥ת הַשָּׁמַ֖יִם וְאֵ֥ת הָאָֽרֶץ׃ (sample)
ar  نص حكيم له سر قاطع وذو شأن عظيم مكتوب على ثوب أخضر ومغلف بجلد أزرق
fa  بر اثر چنین تلقین و شستشوی مغزی جامعی، سطح و پایه‌ی ذهن و فهم و نظر بعضی اشخاص
ur  ٹھنڈ میں، ایک قحط زدہ گاؤں سے گذرتے وقت ایک چڑچڑے، باأثر و فارغ شخص کو بعض جل پری نما اژدہے نظر آئے
```
