# Languages

`languages` names, per language, what `compose` can make and what has to be drawn. This page
is how to draw what it asks for. Numbers for an em of 1000 and the sheet of `construction.md`.

## 1. Marks

Draw each once, without unicode, anywhere: `compose` centres it on the base, and the checks
leave marks alone. `compose` of Greek accented letters (ά έ) needs `acute` drawn first.

| Mark | Where (lowercase) | Shape |
|---|---|---|
| acute, grave | y 560–700 | a stroke 0.8 × stem wide, 30–40° from vertical; grave the mirror |
| circumflex, caron | y 560–690 | two strokes of 0.75 × stem meeting in a point; caron upside down |
| dieresis, dotaccent | y 570–660 | dots as wide as the dot of i, 1.5 stems apart (dieresis) |
| tilde | y 570–670 | an S on its side: two arcs |
| macron | y 600–660 | a bar as wide as the o's counter |
| breve | y 560–680 | the bottom half of a ring |
| ring | y 560–740 | a small ring, stroke 0.6 × stem |
| hungarumlaut | y 560–700 | two acutes, steeper, close |
| hookabove | y 560–720 | a small question mark without its dot (Vietnamese) |
| horn | y 380–560, right of the base | a short hook (Vietnamese ơ ư) |
| cedilla | y −200–0 | a small hook that starts at the bottom of c, s, t |
| ogonek | y −200–0 | a hook curling left, 1.6 stems wide; `compose` sets its right edge on the base's (Polish ą ę, Lithuanian į) |
| commaaccent | y −220–−60 | a small comma (Romanian ș ț, Latvian ķ ļ ņ) |
| dotbelow | y −160–−60 | the dot of i (Vietnamese ạ ẹ) |

- Capitals: draw `acute.case`, `grave.case`… flatter and lower, placed above the cap height
  (y 740–850). Without them `compose` raises the lowercase marks by capHeight − xHeight. Both
  may pass the ascender: the file's line height follows its tallest glyph.
- `dotlessi` (ı) is i without its dot: `copy_glyph` i, then redraw without the ellipse. j's
  accents sit on `uni0237`, j without its dot, drawn the same way.
- After `compose`, `proof` the accented letters: a mark that touches its base or a mark of the
  line above is fixed in the mark, never in each letter.

## 2. Latin languages: what is particular

| Language | Draw or check |
|---|---|
| fr | œ Œ æ Æ (two letters joined, sharing a stem), « » with a thin space inside, ’ |
| de | ß (a long s joined to a z or an s), „ “ ‚ ‘ quotes, the capital ẞ is optional |
| es | ¿ ¡ (? ! turned, hanging below the baseline), ñ: the tilde a little wider |
| pt, it, nl | nothing beyond marks; nl: the pair ij is spaced as one letter |
| nordic | å Å (ring touching or close above A), ø Ø (a stroke through o, 20° from vertical), æ |
| pl | the acute (kreska) steeper and shorter; ł Ł (a stroke across the stem, 20° up); ogonek on the foot of a e |
| cs, sk | ď ť ľ Ľ: the caron becomes a small apostrophe to the right of the ascender: draw `caron.alt`, then fix those four with `set_glyph` components |
| hu | ő ű: hungarumlaut, never a dieresis |
| ro | ș ț with commaaccent, never cedilla |
| hr | đ Đ (a bar across the ascender, or the D's stem) |
| tr, az | ı (dotless i), İ (I with dotaccent), ğ (breve), ş ç (cedilla); az: ə Ə (an e turned) |
| lv | ķ ļ ņ Ķ Ļ Ņ Ģ with commaaccent; ģ with `commaturnedabove` (a small comma above, turned); macrons ā ē ī ū |
| lt, et | ė į ų (dotaccent, ogonek on i and u); et: õ (tilde) |
| is, fo | ð Ð (d with a bar across the ascender; Ð = Đ), þ Þ (a stem through a bowl, ascender to descender) |
| mt, cy, eo | ħ Ħ (bar across the ascender); ŵ ŷ (circumflex); ĉ ĝ ĥ ĵ ŝ ŭ |
| vi | two marks stacked (ấ ầ ẩ ẫ ậ): `compose` stacks them; check the circumflex + acute pair, often set side by side instead. ơ ư with horn |

## 3. Cases: other scripts

Check each row against the brief's codes. A row that applies: read its file now, before drawing a letter
of that script.

| If the brief has… | Read |
|---|---|
| Greek, Cyrillic, Armenian or Georgian (`el ru uk be bg sr mk kk hy ka`) | `references/languages-european.md` |
| Arabic, Persian, Urdu, Hebrew, Yiddish or Biblical Hebrew (`ar fa ur he yi hbo`) | `references/languages-semitic.md` |
| An Indic script or Sinhala (`hi mr ne bn as pa gu ta or ml te kn si`) | `references/languages-indic.md` |
| Thai, Lao, Khmer, Myanmar or Tibetan (`th lo km my bo`) | `references/languages-asian.md` |
| Japanese, Chinese or Korean (`ja zh-Hans zh-Hant ko`) | `references/cjk.md` |

Every script: marks have advance 0, a mark is judged in `proof`, and a letter you cannot draw from
memory follows a model (step 7 of `SKILL.md`), never its paths.

- **Not possible yet**: Mongolian. Say so.

## 4. Pangrams for proof

The other scripts have theirs in their own file.

```
en  The quick brown fox jumps over the lazy dog
fr  Portez ce vieux whisky au juge blond qui fume. Ça déçoit l’œuvre « où » ÎLE
es  El veloz murciélago hindú comía feliz cardillo y kiwi. ¿Año? ¡Sí!
pt  Luís argüia à Júlia que «brações, fé, chá, óxido, pôr, zângão» eram palavras
it  Quel vituperabile xenofobo zelante assaggia il whisky ed esclama: alleluja!
de  Zwölf Boxkämpfer jagen Viktor quer über den großen Sylter Deich
nl  Pa’s wijze lynx bezag vroom het fikse aquaduct
sv  Flygande bäckasiner söka hwila på mjuka tuvor
da  Høj bly gom vandt fræk sexquiz på wc
pl  Pchnąć w tę łódź jeża lub ośm skrzyń fig
cs  Příliš žluťoučký kůň úpěl ďábelské ódy
sk  Kŕdeľ šťastných ďatľov učí pri ústí Váhu mĺkveho koňa obhrýzať kôru
hu  Árvíztűrő tükörfúrógép
ro  Înjurând pițigăiat, zoofobul comandă vexat whisky și tequila
hr  Gojazni đačić s biciklom drži hmelj i finu vatu u džepu nošnje
tr  Pijamalı hasta yağız şoföre çabucak güvendi. İstanbul
vi  Tiếng Việt có dấu: ấm áp, đường phố, người ơi, ưu tiên
ca  Jove xef, porti whisky amb quinze glaçons d’hidrogen, coi!
is  Kæmi ný öxi hér, ykist þjófum nú bæði víl og ádrepa
lv  Glāžšķūņa rūķīši dzērumā čiepj Baha koncertflīģeļu vākus
lt  Įlinkdama fechtuotojo špaga sublykčiojusi pragręžė apvalų arbūzą
```

**Last check.** End the report with `Cases that applied: <rows>; files read: <names>`, or `none`. A row
of Cases that applied with its file unread: read it, check the letters against it, then finish.
