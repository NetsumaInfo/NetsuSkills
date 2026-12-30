# Languages: Thai, Lao, Khmer, Myanmar, Tibetan

Sub-child of `references/languages.md`, read when the brief has one of them.
Detail only: marks, Latin letters and the last check stay in `languages.md`. Numbers for an em of 1000.

## Scripts

- **Thai (th), Lao (lo)**: no case; letters on the baseline at about the x-height, with a small
  loop at the start of most strokes. Vowel signs and tones above or below are marks of advance 0
  (ิ ี ึ ื ั ็ ่ ้ ๊ ๋ ์, ุ ู ฺ): the font sets each on its letter, a tone on top of a vowel sign
  above. Vowels before or after the letter (เ แ โ ใ ไ ะ า ำ) are spacing glyphs.
- **Khmer (km)**: Windows has Leelawadee UI (a .ttf) as a model. Measured in it (2026-11-22, not
  drawn here yet): bodies from about 124 to 673, raised over the baseline to leave room for the
  forms below; ក 842, ស 915, រ 329, ា 293 wide; េ is spacing (366) and drawn before. ិ ី ំ ់ are
  marks above (ink left of x 0, from 742 to 919), ុ below (to −206); ើ's part is ី's place,
  ឿ ៀ's parts are spacing (about 293 to 600). A form below (`.blwf`) has advance 0, its ink left
  of x 0 (x −557 to −110) and from −206 to 51, under the letter before; `uni179A.pref` is a
  spacing glyph of 256 whose ink runs on under the next letter (to 510). Set the descender to
  −300 first. A blind run (Mekong, 2026-11-22, about 30 calls, one look at the model) made km
  complete and readable as a pattern only: ច ជ ដ ឌ ថ ប ផ ម ហ ល ស were near-identical cups. Khmer
  letters differ by small hooks and curls: look at each family with the model, `size:400`.
- **Myanmar (my)**: Windows has Myanmar Text (mmrtext.ttf) as a model. Measured in it
  (2026-11-22, not drawn here yet): round bodies from 0 to about 512, the Latin x-height; wide (က
  1067, သ 1032, မ 631, န 546); ေ spacing (600) and drawn before; the medial ra ြ a narrow spacing
  glyph (advance 215) whose ink runs on over the next letter (x 73 to 762) and wraps it from y −474
  to 1036; ျ spacing (185); the stacked forms `.blwf` hang to about −400. `look_glyphs` shows a
  mark where it is drawn; `proof` shows it where the font puts it: judge marks in `proof`. A
  blind run (Ayeyar, 2026-11-22, about 50 calls) read as Myanmar text; ဋ ဌ ဍ ဎ ဇ ဈ and the
  vowels အ ဣ ဤ ဥ ဦ ဩ ဪ were weak. Draw the medial ra once; Myanmar Text draws it in several widths,
  a refinement the format does not ask.
- **Tibetan (bo)**: Windows has Microsoft Himalaya (himalaya.ttf) as a model. Measured in it
  (2026-11-22, not drawn here yet): letters hang from a head at 517 and come down past the
  baseline (ས to −92, ཀ's stem to −616), about 653 to 672 wide; each letter below (ྐ ྱ) is a mark
  of advance 0 hanging from 0 to about −400 or −635; ི is above (535 to 909); the tsheg ་ is a dot
  at the head (advance 250). Set the descender low before drawing the letters below. Ra over a
  letter below it is short (no hook): draw `uni0F62.base`, then `compose {syllables:"bo"}`.

## Pangrams for proof

```
th  เป็นมนุษย์สุดประเสริฐเลิศคุณค่า กว่าบรรดาฝูงสัตว์เดรัจฉาน
lo  ພາສາລາວ (sample)
my  မြန်မာဘာသာ သည် မြန်မာနိုင်ငံ၏ ရုံးသုံးဘာသာ ဖြစ်သည်။ (sample)
km  ភាសាខ្មែរជាភាសាផ្លូវការនៃកម្ពុជា។ ស្ត្រី ក្រុម (sample)
bo  བོད་ཡིག་ནི་བོད་ཀྱི་ཡི་གེ་ཡིན། སྐྱེས་ (sample)
```
