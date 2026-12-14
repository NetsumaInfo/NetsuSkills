# Conventions: the market's words and glyphs, looked up before naming

A resource. `references/setup.md` (`### Words we use`), `references/copy-app.md` §2,
`references/new-ui.md` §3, `references/icon-placement.md` §1 and `references/review-ui.md` §4 load
it when a label, tab, phase, menu item, command, setting or icon names something that
`### Words we use` and the `Icons:` line do not cover yet. It decides **which** word and **which**
glyph. Where an icon goes is `references/icon-placement.md`; the tone of a sentence is
`references/copy-app.md`.

Expert users scan for the words and shapes they already know from the tools they use every day.
A video editor that calls its colour page "Lumen" instead of « Étalonnage », or draws its own Share
glyph, makes them read where they used to recognise. Sources: NN/g, *10 Usability Heuristics*,
heuristic 2 (reviewed 2024-01-30); NN/g, *End of Web Design*, Jakob's law (2000-07-22); NN/g,
*UI Copy* (2019-03-03): familiar command labels, no branded terms in commands. The counts here
(3 leaders, 1 platform source, 3 words, a 16 px check, 4 of 5) are house rules.

**Precedence, stated once.** A word in `### Words we use`, or a word or glyph the user picked,
wins over every lookup below. When it differs from the market, say so once in the report as a P3
question; never rename it on your own.

## 1. Words: where to look

Every new name gets a lookup, in the target UI language, before it is written. User content and
the product's own name do not.

| Kind of word | Look it up in | Count |
|---|---|---|
| A generic command: Save, Save as, Undo, Redo, Cut, Copy, Paste, Export, Share, Settings, Help, Quit | The platform's own UI strings (table below) | 1 platform source |
| A domain concept: a phase, a tool, an object of the trade | The official manual or localized UI of 3 category leaders, in the target language | 3 leaders |
| A state or a unit: dates, sizes, durations | `Intl` (CLDR) in code; never a hand-made word | — |

Blogs, courses and forum posts do not count as a leader's word: only the vendor's manual, help
centre or the shipped UI. Take the 3 leaders named in `## Product`; when it names none, ask at the
start and record `Leaders: <names>, chosen by the user` there. Write their names in the report.

| Source | Covers | How to query |
|---|---|---|
| Microsoft Terminology Collection (learn.microsoft.com/globalization/reference/microsoft-terminology, page updated 2024-05-02) | About 100 languages, Windows and Office terms | Download `MicrosoftTermCollection.zip` from that page, grep the TBX for the English term |
| applelocalization.com (third-party mirror of Apple's iOS and macOS strings, read 2026-12-14) | Apple platform UI, by language | Pick the language and platform, then Advanced search on Localization |
| AOSP `core/res/res/values-<lang>/strings.xml` (android.googlesource.com) | Android system strings | Add `?format=TEXT`, base64-decode, grep |
| Pontoon search (pontoon.mozilla.org/search; Mozilla l10n blog, 2026-02-12) | Every Mozilla product and locale | Search box, filter by locale |
| The leader's manual in the target language | Domain words | The vendor's documentation site, language switched |

French platform words, checked 2026-12-14 on Microsoft Word's French shortcut page, Apple's French
Pages guide and AOSP `values-fr`:

| Command | Windows | macOS, iOS | Android |
|---|---|---|---|
| Save / Save as | Enregistrer / Enregistrer sous | Enregistrer | — |
| Undo / Redo | Annuler / Rétablir | Annuler / Rétablir | — |
| Cut / Copy / Paste | Couper / Copier / Coller | Copier / Coller (Couper not seen) | — |
| Export | — | Exporter | — |
| Settings | Paramètres | Réglages (macOS 13 and later: Réglages Système) | Paramètres |

A dash is a word not checked: look it up, never fill it from memory. A cross-platform app uses the
word of the platform it runs on, or picks one and writes it in `### Words we use`.

## 2. Words: decide

| Leaders say | Take |
|---|---|
| 3 of 3, or 2 of 3, the same word | That word |
| 3 different words | The word of the leader listed first in `## Product`; the split goes in the Source cell |
| The platform and the leaders differ | The platform word for a generic command, the leaders' word for a domain concept |
| No leader names the concept | Invent, under the gate below |

**Invention gate.** Only for a concept no leader has. The new name describes what it does, in 1 to
3 everyday words (« Suivi du visage », not « Lumen », « Studio », « Magic »). Never a metaphor, a
brand-like coinage or a word borrowed from another trade. Its Source cell reads
`invented: no market word, checked <date>`.

**Length.** A name never has more words than the market's name for the same thing. A menu item is a
verb and at most one object, 3 words at most; anything more goes in its tooltip
(`references/copy-app.md`, Tooltip row). « Suivi de sujet : image douteuse suivante » fails: the item is « Vérifier l'image suivante », the
rest is the tooltip.

**Placement follows the market too.** A command sits in the menu where the leaders put it:
projects under File, Undo under Edit, preferences where the platform puts them (`macOS`: the app
menu; Windows: File or Tools). A command moved elsewhere is a finding in `references/review-ui.md`.

## 3. Glyphs: does a reference exist?

The default stays **no icon** (`references/icon-placement.md` §1). When an element gets one, search
in this order, and log each search with its URL and date:

1. Apple HIG, *Icons*, standard-actions table (table added 2025-06-09).
2. The platform's own set, by the action's verb and its synonyms: SF Symbols, Material Symbols,
   Fluent.
3. The toolbars of 2 or 3 category leaders, with the vendor's doc page that names the tool.

"No reference exists" is allowed only when all three come back empty. A gap in Apple's table
(Export, Save, Folder) sends you to 2 and 3, not to invention.

| Action | Conventional glyph | Source |
|---|---|---|
| Search | Magnifier | NN/g *Icon Usability* (2014-07-27); Apple |
| Close, cancel | X | Apple |
| Done, confirm | Check mark | Apple |
| Add | Plus | Apple |
| Delete | Trash can | Apple |
| Undo / Redo | Arrow curving back / forward | Apple |
| Copy | Two overlapping pages | Apple |
| Paste | Page on a clipboard | Apple |
| Cut | Scissors | Apple |
| Rename | Pencil | Apple |
| Share | Arrow up out of a tray (Apple); three linked dots on Android | Apple. Android glyph not verified: run searches 2 and 3 before using it |
| Print | Printer | NN/g 2014; Apple |
| More | Three dots: horizontal on iOS, vertical on Android and web | Apple; Material 1 *Platform adaptation* |
| Filter | Three lines, shortest at the bottom | Apple |
| Home | House | NN/g 2014 |
| Save | Floppy disk: 83 % of US adults read it as save (NN/g, 2025-07-04, sample size not published) | NN/g 2025 |
| Back | Arrow with a stem on Android, chevron on iOS | Material 1 |
| Menu | Three equal lines, top left; "not universal" | NN/g, 2025-06-13 |

Domain actions (cut a clip at the playhead, snapping, a colour wheel) have no platform glyph:
search 3 is the only source, and the leaders' toolbars decide.

## 4. Glyphs: a reference exists, so match it

Take the library icon that draws the same thing, by name, and never redraw it. Same means all four:

- **Same metaphor**: the same object or gesture. A trash can stays a trash can, never a flame or
  an X.
- **Same silhouette**: rendered at 16 px next to the reference, label hidden, it reads as the
  reference: checked with the test of §5 step 5, or marked `Not verified`.
- **Same direction**: Share's arrow points up, Undo curves back, Back follows the platform.
- **Same variants**: filled for selected, a slash for off, where the platform does it (Apple,
  *SF Symbols*, change log 2025-07-28).

What may differ: stroke weight, corner radius, size and colour, which follow `## Look`. A different
metaphor for a known action (a paper plane for Share on iOS) fails even when it looks better. Where
the platforms split (More, Back, Share), use the glyph of the platform the app runs on; with no
platform, pick one and keep it everywhere.

## 5. Glyphs: nothing exists, so invent with care

1. Paste the three logged searches of §3. Without them, go back to §4.
2. One concrete object or gesture, two elements at most, built from known parts and a known
   modifier (plus, slash, check) before anything new. No culture-bound image (Apple, *Icons*).
3. Not used by the product or by a leader for another meaning (`references/icon-placement.md` §2).
4. Its word stays visible next to it, always: a tooltip does not count. Labelled icons and labels
   alone did equally well and both beat icons alone (Wiedenbeck, 1999, 60 students, an email
   program).
5. Recognition test: the glyph alone, then in its toolbar, shown to 5 people, or to one model run
   that has never seen the product, asking "what does this do?". 4 of 5 right: keep it. Fewer:
   change the metaphor. The 4-of-5 threshold is a house rule, not a measured one. Method: NN/g,
   *How to Test Digital Icons* (2024-10-04).

## 6. Record

Every word and glyph decided here goes in `DESIGN.md` with its source, so the next screen reuses it
instead of searching again:

```markdown
| Concept | FR | EN | Never say | Source |
|---|---|---|---|---|
| Colour grading page | Étalonnage | Color | Lumen | DaVinci Resolve 18 FR guide (« page Étalonnage »), read 2026-12-14; <leader 2>; <leader 3> |
| Face tracking | Suivi du visage | Face tracking | Traque | invented: no market word, checked 2026-12-14 |
```

```markdown
- Icons: Lucide, 1.5 px, leading. export = share (Apple HIG Icons, 2026-12-14) · split = <glyph>
  (<leader toolbars>, <date>) · face tracking = INVENTED, face + crosshair,
  5/5, 2026-12-14
```

A row without a source is not decided: `references/review-ui.md` reports it as a P3.
