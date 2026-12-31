# Biblia Castellionis

The Latin Bible of Sebastian Castellio (1515–1563) in USFM, from the folio edition printed at
Frankfurt and Leipzig in 1697: *Biblia sacra ex Sebastiani Castellionis interpretatione*
(Fritsch). The repository holds the whole volume: the Old Testament with the Apocrypha in
Castellio's order, the New Testament, and everything else the volume prints: the front
matter, Castellio's histories from Josephus, his *Defensio* of his translations, and the
indexes.

The page images are in the Munich Digitization Center (MDZ), [bsb10212493](https://www.digitale-sammlungen.de/en/view/bsb10212493)
([IIIF manifest](https://api.digitale-sammlungen.de/iiif/presentation/v2/bsb10212493/manifest)).

## Contents

The text is given in stages, each a folder of USFM files with the same names:

| Folder | Text |
|---|---|
| [usfm/1_transcribed/](usfm/1_transcribed/) | The text as the 1697 edition prints it, misprints included. |
| [usfm/2_corrected/](usfm/2_corrected/) | The same text with its errors corrected to what the author meant. |
| [usfm/3_standardized/](usfm/3_standardized/) | The corrected text in modern Latin spelling, capitals, punctuation and quotation marks. All 83 files. The folder is also a Paratext project (see [Paratext](#paratext)). |
| [usfm/4_formatted/](usfm/4_formatted/) | The standardized text laid out as a modern Bible: shorter paragraphs, poetry set as verse, letters and lists set off, the words of Jesus marked. Also a Paratext project. |
| [usfm/5_macronized/](usfm/5_macronized/) | The formatted text with a macron on every long vowel, as Ørberg's *Lingua Latina* marks them. Also a Paratext project. |

**2_corrected** corrects:
- misprints and punctuation slips in the 1697;
- errors the 1697 carried over from the 1573 Basel edition it was set from;
- errors in the transcription. These are corrected in 2_corrected only; 1_transcribed is left as it was;
- plain slips of fact in a name or reference, where the passage shows what was meant. For example, the summary of 2 Timothy 1 reads *Onesiphorum* where every edition prints *Onesimum*.

It also restores a few things the 1697 lost, taking them from the 1573: the chapter summaries of
1 Kings 7 and Hosea 13, and some entries in the index.

It keeps the spelling of the period (*quum*, *sequuti*, *charitas*), proper names as printed,
Castellio's wording, deliberate changes made by the 1697's editor, and the printed verse numbering.

**3_standardized** writes the corrected text in modern orthography and presentation, and keeps Castellio's
wording:
- spelling to the Oxford Latin Dictionary's forms, with Lewis & Short for the rest: *quum* → *cum*, *coelum* →
  *caelum*, *charitas* → *caritas*, *nunquam* → *numquam*, *literae* → *litterae*;
- *i* for *j* and *u*/*v* by sound: *Jesus* → *Iesus*, *ejus* → *eius*, *Vt* → *Ut*;
- modern capitals, light modern punctuation, and quotation marks for direct speech (“…”, with ‘…’ inside);
- no macrons, accents or ligatures: diphthongs are written *ae*, *oe*;
- one layout for numbers written in figures, with a colon between chapter and verse and commas between verses:
  *1. Reg. 7, 13. 14.* → *1 Reg. 7:13,14*. Roman numerals in references to Scripture become figures. Spelled-out
  numbers and other Roman numerals are left as they are;
- a target on each reference written in digits, for software to follow, in the margins, the index, the notes, the front
  matter and the *Defensio*:
  `\xt Exod. 40:34.|link-href="EXO 40:34"\xt*`. Targets use this edition's own chapter and verse numbers. The few
  references to places that don't exist have none, nor do references to other authors' books;
- one set of book names in `\h` and `\toc1`–`\toc3`.

Proper names keep Castellio's forms, one spelling for each person and place. The verse numbering is the 1697's.

**4_formatted** changes only the layout of 3_standardized. With the markers taken out, every word and mark is the
same, with one exception: a speech that runs on into a new paragraph or stanza gets an opening quotation mark there, as
modern Bibles print it. The layout follows the practice of modern English Bibles (the NIV, and the NRSV for the
Apocrypha), applied to the Latin rather than copied:
- paragraphs at the turns of the text, alongside every paragraph the 1697 prints;
- poetry as verse, with lines and stanzas (`\q1`, `\q2`, `\b`), psalm titles (`\d`) and *Sela* (`\qs`);
- letters, decrees, prayers and other quoted documents set off (`\pm`, `\pmo`, `\pmc`, `\pmr`), and lists (`\li1`, `\li2`);
- the words of Jesus marked (`\wj`);
- in the Josephus texts and the *Defensio*, paragraphs only. The indexes are as in 3_standardized.

**5_macronized** adds macrons to 4_formatted and changes nothing else: with the macrons taken out, every file is
4_formatted letter for letter. Every vowel long by nature is marked, following the practice of Hans Ørberg's *Lingua
Latina per se illustrata*:
- the quantities of the Oxford Latin Dictionary, checked against Gaffiot; Lewis & Short for later and Christian Latin
  (*ēvangelium*, *ecclēsia*);
- hidden quantities too: *dīxit*, *scrīptum*, *īnsula*, *rēx*; a vowel before *ns* or *nf* is long (*cōnsul*,
  *īnfāns*);
- no mark on diphthongs, on a vowel before consonantal *i* (*eius*, *maior*) or on *-que*, *-ne* and *-ve*; the small
  words as Ørberg writes them (*ego*, *mihi*, *ubi*, *modo* bare; *homō*, *nōn*, *sī*, *quandō* marked);
- where the length depends on the sense, the form the passage needs: *venit* or *vēnit*, *terra* or *terrā*, *hic* or
  *hīc*;
- proper names as Lewis & Short gives them, and otherwise from their Greek form in the Septuagint or the New Testament
  (*Dāvīd*, *Iōannēs*, *Iacōbus*). A name with no Latin or Greek evidence for its vowels is left bare (*Iova*), and
  each name is spelled the same everywhere;
- everything in Latin: the text, headings, summaries, notes, margin notes, front matter, Josephus, the *Defensio*, the
  indexes and the running heads. Greek and Hebrew, words in other languages, abbreviations and Roman numerals are left
  as they are.

The macrons are precomposed characters (ā ē ī ō ū ȳ, Unicode NFC). There are no breves or accents.

The files carry no list of corrections. To see them, compare the two folders:

```bash
git diff --no-index --word-diff usfm/1_transcribed/46ROM.usfm usfm/2_corrected/46ROM.usfm
```

The `\id` line of each file shows which stage the file belongs to. In 2_corrected it ends "transcribed from page images and corrected"; in 4_formatted, "corrected, standardized and formatted". 5_macronized keeps 4_formatted's `\id` and `\rem`
lines unchanged.

## PDFs

[pdf/4_formatted/](pdf/4_formatted/) holds 4_formatted typeset for reading on screen (A4, LuaLaTeX): one PDF for each
USFM file, with the same name (`01GEN.pdf`), and three that join them in the order of the volume:
- `Bible.pdf`, the whole volume, with the *Ordo librorum* as its table of contents: each entry is a link to its book,
  and the page numbers are this PDF's pages;
- `OldTestament.pdf` and `NewTestament.pdf`, each with its half of the *Ordo librorum*.

Scripture is set in two columns, with the margin's cross-references and topic notes beside them. Castellio's notes
are footnotes, and a long one runs on to the next page. The three notes too long for any page's foot (Romans 9:12,
Deuteronomy 33:2, Psalm 68:2) are set at the end of their books, marked with a dagger (†) that links to them.
`A0FRT.pdf` leaves out the *Ordo librorum*, which is in `Bible.pdf`. The indexes (`B0TDX.pdf`) are set as an index, as
the 1697 sets them: in columns, each entry's turned lines indented, a capital over each letter, and the first and last
headwords on the page in the running head.

## Plain text

[txt/](txt/) holds each stage as plain text: one file for each USFM file, with the same name
(`txt/5_macronized/01GEN.txt`), in UTF-8.

- In the books with verses, one line for each verse, in two columns separated by a tab: the reference and the text.
  The reference is `GEN 1:1`, by the book's USFM code and this edition's chapter and verse numbers (a bridge stays one
  line: `GEN 10:13-14`). The text is the verse's own words. Notes, cross-references, headings, chapter summaries and
  the books' arguments are left out. Lines of verse and paragraphs within a verse run on with a space; in 4_formatted
  and 5_macronized a verse that runs on into a new paragraph keeps the opening quotation mark those stages add there.
- In the files without verses (the front matter, *Quae via sit recta*, the histories from Josephus, the *Defensio* and
  the indexes), one line for each paragraph, headings included, with no reference. Notes and cross-references are
  left out here too.

## HTML

[html/](html/) holds three of the stages as web pages, for reading: the **1697 original** (1_transcribed), **modern
spelling** (4_formatted) and **with macrons** (5_macronized). There is one page for each USFM file
(`html/5_macronized/01GEN.html`), a contents page for each version (`html/5_macronized/index.html`) and one for the
whole set ([html/index.html](html/index.html)). The pages need no server: open them in a browser from a copy of the
repository. Every page can switch to the same book in the other two versions.

The pages follow the PDFs in one column: red chapter numbers dropped beside the first lines, chapter summaries in
small italic, verse set as verse, the words of Jesus in dark red. Lines are justified, and long words carry soft
hyphens at the places the PDFs' Latin hyphenation allows (text copied from a page leaves them out). The bar at the top
stays in view: it shows the book and the chapter being read, each a button that opens a list of books or of chapters
(the chapter changes as the page scrolls), with arrows to the books before and after. As in the PDFs, a footnote's
letter follows the word it explains. Footnotes are hidden: click a note's letter to open it under
the line the letter stands in (the line itself doesn't move), and click the letter again or the note's × to close it;
**Notes** at the top opens them all. On a wide screen the topic notes stand in the left margin and the
cross-references in the right. On a narrow screen the topic notes stand in the text, and **Cross-references** at the
top shows the cross-references. In the modern-spelling versions, references in the notes, the margins and the indexes
are links, to other books too. The page is light, in the PDFs' colours, or dark: as the system is set, or as
**Dark** at the top switches it (the choice is remembered).

The type is [Cardo](https://fonts.google.com/specimen/Cardo), a Google font close to the PDFs' Castellio Caption,
which has the text's Greek and Hebrew too. `html/assets/fonts` holds subsets of it, with its licence (SIL Open Font
License).

## E-books (EPUB)

[epub/](epub/) holds the whole volume as an EPUB 3 e-book in each of the three versions the web pages give:
`epub/1_transcribed/BibliaCastellionis.epub`, `epub/4_formatted/…` and `epub/5_macronized/…`. A Kindle reads it sent
by Amazon's Send to Kindle (or copied over USB), as do Apple Books, Kobo and other readers.

Each book opens with links to its chapters; the reader's table of contents lists the books and, under each, its
chapters. Footnotes are pop-up notes: tap a note's letter. They also stand at the end of each chapter or group of
chapters, where a long note (Romans 9:12) can be read whole. The e-books leave out the cross-references, but
references in the notes and the indexes are links. Castellio's topic notes stand as small headings between the
paragraphs. The type is Cardo, embedded; a reader can choose its own type, size, spacing and alignment.

## Files

Each file is named with its Paratext book number and USFM book code (`46ROM.usfm`). Sorted by
name, the files do not follow the order of the volume: Hebrews, printed after Jude, is `59HEB.usfm`. The tables below do. The printed title is
the file's `\h` line. Chapter and verse counts are for 2_corrected.

### Front matter

| File | Contents |
|---|---|
| `A0FRT.usfm` | Title page; dedication to Edward VI (*Praefatio*); *Ad lectores admonitio*; *Judicia doctorum virorum de Bibliis Castellionis*, ending with a short life of Castellio; *Ordo librorum*, the list of books with their pages |
| `A7INT.usfm` | *Quae via sit recta ad intelligendas sacras scripturas*; the New Testament's title page |

### Old Testament and Apocrypha

| File | Printed title | Book | Chapters | Verses |
|---|---|---|--:|--:|
| `01GEN.usfm` | Genesis | Genesis | 50 | 1,528 |
| `02EXO.usfm` | Exodus | Exodus | 40 | 1,222 |
| `03LEV.usfm` | Leviticus | Leviticus | 27 | 865 |
| `04NUM.usfm` | Numeri | Numbers | 36 | 1,219 |
| `05DEU.usfm` | Deuteronomium | Deuteronomy | 34 | 965 |
| `06JOS.usfm` | Josua | Joshua | 24 | 656 |
| `07JDG.usfm` | Judices | Judges | 21 | 621 |
| `08RUT.usfm` | Rutha | Ruth | 4 | 86 |
| `091SA.usfm` | Regum liber I | 1 Samuel | 31 | 816 |
| `102SA.usfm` | Regum liber II | 2 Samuel | 24 | 694 |
| `111KI.usfm` | Regum liber III | 1 Kings | 22 | 818 |
| `122KI.usfm` | Regum liber IIII | 2 Kings | 25 | 718 |
| `131CH.usfm` | Paralipomenon liber I | 1 Chronicles | 29 | 952 |
| `142CH.usfm` | Paralipomenon liber II | 2 Chronicles, with the Prayer of Manasseh at 33:13–25 | 36 | 833 |
| `15EZR.usfm` | Esdrae liber I | Ezra | 10 | 278 |
| `16NEH.usfm` | Esdrae liber II | Nehemiah | 13 | 405 |
| `821ES.usfm` | Esdrae liber III | 1 Esdras (3 Esdras) | 9 | 451 |
| `68TOB.usfm` | Tobias | Tobit | 14 | 329 |
| `69JDT.usfm` | Juditha | Judith | 16 | 344 |
| `70ESG.usfm` | Estera | Esther, with the Greek additions inside the chapters | 11 | 221 |
| `18JOB.usfm` | Jobus | Job | 42 | 1,065 |
| `19PSA.usfm` | Psalterium | Psalms, including Psalm 151 | 151 | 2,522 |
| `20PRO.usfm` | Proverbia | Proverbs | 31 | 926 |
| `21ECC.usfm` | Ecclesiastes | Ecclesiastes | 12 | 226 |
| `22SNG.usfm` | Canticum canticorum | Song of Songs | 8 | 118 |
| `71WIS.usfm` | Sapientia | Wisdom | 19 | 434 |
| `72SIR.usfm` | Ecclesiasticus | Sirach | 51 | 1,560 |
| `23ISA.usfm` | Esaias | Isaiah | 66 | 1,284 |
| `24JER.usfm` | Jeremias | Jeremiah | 52 | 1,362 |
| `25LAM.usfm` | Jeremiae lamentationes | Lamentations | 5 | 154 |
| `74LJE.usfm` | Jeremiae epistola | Letter of Jeremiah | 1 | 58 |
| `73BAR.usfm` | Baruchus | Baruch | 5 | 136 |
| `26EZK.usfm` | Ezechiel | Ezekiel | 48 | 1,274 |
| `B2DAG.usfm` | Daniel | Daniel, with the Greek additions: the Prayer of Azariah and Song of the Three at 3:24–91, Susanna as chapter 13, Bel and the Dragon as chapter 14 | 14 | 529 |
| `28HOS.usfm` | Osea | Hosea | 14 | 196 |
| `29JOL.usfm` | Joel | Joel | 3 | 72 |
| `30AMO.usfm` | Amosus | Amos | 9 | 146 |
| `31OBA.usfm` | Abdias | Obadiah | 1 | 21 |
| `32JON.usfm` | Jonas | Jonah | 4 | 47 |
| `33MIC.usfm` | Michaeas | Micah | 7 | 105 |
| `34NAM.usfm` | Nahumus | Nahum | 3 | 46 |
| `35HAB.usfm` | Habacucus | Habakkuk | 3 | 55 |
| `36ZEP.usfm` | Sophonias | Zephaniah | 3 | 53 |
| `37HAG.usfm` | Haggaeus | Haggai | 2 | 38 |
| `38ZEC.usfm` | Zacharias | Zechariah | 14 | 214 |
| `39MAL.usfm` | Malachias | Malachi | 4 | 55 |
| `832ES.usfm` | Esdrae liber IIII | 2 Esdras (4 Esdras) | 16 | 875 |
| `94XXA.usfm` | Historiae continuatio ex Josepho | Castellio's history from Ezra to the Maccabees, from Josephus | 8 | |
| `781MA.usfm` | Machabaeorum liber I | 1 Maccabees | 16 | 928 |
| `792MA.usfm` | Machabaeorum liber II | 2 Maccabees | 15 | 558 |
| `95XXB.usfm` | Continuatio historiae ex Josepho | Castellio's history from the Maccabees to Christ (*Quae post Machabaeos gesta sunt*), from Josephus' *Antiquities* | 88 | |
| `96XXC.usfm` | Seb. Castellionis Delineatio Reip. Judaicae ex Josepho | Moses' laws for the commonwealth as Josephus gives them (*Mosis institutio reipublicae*) | | |

### New Testament

| File | Printed title | Book | Chapters | Verses |
|---|---|---|--:|--:|
| `41MAT.usfm` | Evangelium auctore Matthaeo | Matthew | 28 | 1,071 |
| `42MRK.usfm` | Evangelium auctore Marco | Mark | 16 | 678 |
| `43LUK.usfm` | Evangelium auctore Luca | Luke | 24 | 1,151 |
| `44JHN.usfm` | Evangelium auctore Joanne | John | 21 | 879 |
| `45ACT.usfm` | Acta apostolorum | Acts | 28 | 1,007 |
| `46ROM.usfm` | Pauli epistola ad Romanos | Romans | 16 | 431 |
| `471CO.usfm` | Pauli epistola I ad Corinthios | 1 Corinthians | 16 | 436 |
| `482CO.usfm` | Pauli epistola II ad Corinthios | 2 Corinthians | 13 | 255 |
| `49GAL.usfm` | Pauli epistola ad Galatas | Galatians | 6 | 148 |
| `50EPH.usfm` | Pauli epistola ad Ephesios | Ephesians | 6 | 155 |
| `51PHP.usfm` | Pauli epistola ad Philippenses | Philippians | 4 | 104 |
| `52COL.usfm` | Pauli epistola ad Colossenses | Colossians | 4 | 95 |
| `531TH.usfm` | Pauli epistola I ad Thessalonicenses | 1 Thessalonians | 5 | 88 |
| `542TH.usfm` | Pauli epistola II ad Thessalonicenses | 2 Thessalonians | 3 | 47 |
| `551TI.usfm` | Pauli epistola I ad Timotheum | 1 Timothy | 6 | 113 |
| `562TI.usfm` | Pauli epistola II ad Timotheum | 2 Timothy | 4 | 83 |
| `57TIT.usfm` | Pauli epistola ad Titum | Titus | 3 | 46 |
| `58PHM.usfm` | Pauli epistola ad Philemonem | Philemon | 1 | 25 |
| `60JAS.usfm` | Jacobi epistola | James | 5 | 108 |
| `611PE.usfm` | Petri epistola I | 1 Peter | 5 | 105 |
| `622PE.usfm` | Petri epistola II | 2 Peter | 3 | 61 |
| `631JN.usfm` | Joannis epistola I | 1 John | 5 | 105 |
| `642JN.usfm` | Joannis epistola II | 2 John | 1 | 13 |
| `653JN.usfm` | Joannis epistola III | 3 John | 1 | 15 |
| `66JUD.usfm` | Judae epistola | Jude | 1 | 25 |
| `59HEB.usfm` | Epistola ad Hebraeos | Hebrews | 13 | 304 |
| `67REV.usfm` | Apocalypsis | Revelation | 22 | 403 |

### Back matter

| File | Contents |
|---|---|
| `97XXD.usfm` | *Sebastiani Castellionis defensio suarum translationum Bibliorum, et maxime Novi Foederis*: Beza's charges (*REPREHENSIO*) and Castellio's answers (*DEFENSIO*, *CONFESSIO*) |
| `B0TDX.usfm` | The indexes of things and words in the Old and New Testaments |

In all, the Bible books hold 37,029 verses and 731 notes.

## The text

**Kept as printed:** wording, spelling (including inconsistent and printer's spellings), punctuation,
capitals, *u*/*v* and *i*/*j*, and proper names, even where the edition spells a name two ways
(*Cajo* beside *Gajum* in 3 John).

**Normalized:**

| Printed | Written | Example |
|---|---|---|
| *q;* and other marks for *-que* | `que` | *eiusq;* → *eiusque* |
| a tilde or stroke for *m* or *n* | the letter | *circũdatis* → *circundatis* |
| *ę* | `ae` | *uitę* → *uitae* |
| ligatures | separate letters | *æ* → *ae*, *œ* → *oe* |
| *&* | `et` | *&c.* → *etc.* |
| long s (*ſ*) | `s` | *ſolitudine* → *solitudine* |
| accents | dropped | *quàm* → *quam* |

Greek and Hebrew, which appear mostly in the notes, are in their own scripts, with the accents,
breathings and vowel points as printed. Jeremiah 10:11 is in Italian in the print, because Castellio
rendered the verse, which is Aramaic in the original, in another living language. It is kept as printed.

**Marginal notes** (Castellio's lettered glosses, cross-references and topic notes) are in 2_corrected,
3_standardized and 4_formatted. 1_transcribed leaves them out.

**Left out:** running heads, page numbers, signatures and
catchwords; the paragraph sign ¶, which starts a new paragraph (`\p`) instead; and Castellio's
source marks: the italic *G.*, *L.* and *H.* around words taken from the Greek or Latin versions,
and *CHAL.* in Daniel.

## Versification

Verses are numbered as the 1697 prints them, not to a standard scheme:
- Castellio's chapter divisions sometimes differ from the usual ones. For example, the usual
  Genesis 2:25 is 3:1 here, and the usual Mark 9:1 is 8:39.
- The Psalms are numbered as in the Hebrew. A psalm title printed with a number is verse 1.
- Skipped numbers are kept: Genesis 10 has no verses 14 and 29. A number printed twice is moved on
  by one: the second Leviticus 26:46 is 26:47. Isaiah 14 restarts its numbering at 1 after verse 28,
  and those six verses are numbered on as 29–34.
- A verse printed without a number beside a drop capital runs on in verse 1, so the chapter has
  no verse 2: Psalm 42, Jeremiah 1, Joel 1, Nahum 1 and Habakkuk 1.
- 1 Samuel 13:1 keeps the printed daggers (†) that mark gaps in the Hebrew.

The Paratext project's custom versification maps these numbers to the standard ones.

## Paratext

[usfm/3_standardized/](usfm/3_standardized/) is also a Paratext 9 project, CAST1697. Beside the books it holds:
- `Settings.xml`, the project's settings. The book files keep their names (`41MAT.usfm`);
- `BookNames.xml`, the book names of `\h` and `\toc1`–`\toc3`;
- `custom.vrs`, a custom versification on Paratext's Original versification, the numbering of the Hebrew, Aramaic
  and Greek texts. It maps each of the 1697's verses to the standard verse it holds most of, and each standard verse
  back to the 1697's verse that holds most of it. Castellio's Daniel is one book of 14 chapters (`DAG`), and `custom.vrs` maps its parts to Daniel, the
  Prayer of Azariah and Song of the Three, Susanna, and Bel and the Dragon.

To open it, copy the folder into your Paratext projects folder and name the copy `CAST1697`. Paratext then lines it
up verse by verse with Bibles that use other numberings.

[usfm/4_formatted/](usfm/4_formatted/) is a second project, CAST1697F, with the same three files and the same
versification. Name its copy `CAST1697F`. [usfm/5_macronized/](usfm/5_macronized/) is a third, CAST1697M; name its
copy `CAST1697M`.

## USFM

The files are USFM 3.0, UTF-8, with LF line endings. Each file begins with `\id`, `\usfm` and
`\ide`, then two `\rem` lines. The first names the source and the MDZ image numbers of the
file's pages. The second states the transcription conventions. Then come `\h`, `\toc1` (the
printed title), `\toc2` and `\toc3` (Castellio's own abbreviation, *Gen*, *Matth*, *1 Reg*). In
3_standardized these four are one consistent set of names.

| Marker | Used for |
|---|---|
| `\mt1`–`\mt3` | Titles; on the title page, each printed line by its type size |
| `\is`, `\ip` | A book's argument (*Argumentum*) and prefaces, before chapter 1 |
| `\cd` | A chapter summary of 30 words or fewer |
| `\esb` … `\esbe` | Sidebar: a longer chapter summary, or a chapter's unnumbered opening paragraph or title (a psalm title printed without a number, the titles of Isaiah's oracles) |
| `\f + \fr \fq \ft \f*` | Castellio's notes, printed across the foot of the page, as footnotes at the end of their verse. A note on a whole chapter is attached to the chapter summary. Some notes are long essays: the one on Romans 9:12 runs to about 6,300 words |
| `\f a \fr \ft \f*` | A lettered gloss from the margin, placed where its letter is printed; the caller is the printed letter |
| `\x - \xo \xt \x*` | A cross-reference from the margin. In 3_standardized each place has a target: `\xt Exod. 40:34.\|link-href="EXO 40:34"\xt*` |
| `\+xt`, `\xt` | In 3_standardized, a reference in the wording of a note (`\+xt Marc. 1\|link-href="MRK 1"\+xt*`) or of a paragraph, summary or heading (`\xt … \xt*`), with its target |
| `\s3`, `\fl` | A topic note from the margin, as a minor heading in the text or a label in a note |
| `\is2`, `\im` | The same heading inside a book's introduction, and the text that goes on after it |
| `\fig` | Two figures printed in notes (Exodus 26; 1 Kings 7:2), referenced as `figures/0071_fig1.jpg` and `figures/0231_fig1.jpg`. The image files are not in this repository |
| `\qac` | The Hebrew acrostic letters at the start of verses in Lamentations 1–4 |
| `\dc` | Words that Castellio set between the marks *(. .)* as missing from some Greek copies (Ecclesiasticus; 3 Esdras 8:5). The brackets are kept and the points dropped |
| `\d` | Two psalm titles |
| `\ms1` | The five books of the Psalms; the books of Josephus' *Antiquities* in the Josephus texts |
| `\s1`, `\s2` | Section headings: in the Bible, headings printed within a chapter; in the front matter and the *Defensio*, headings and subheadings; in the index, its titles and letters |
| `\cl` | The printed chapter headings of the Josephus texts (*CAPVT VII.*), numbered within each book of the *Antiquities* |
| `\cls` | Closing lines: subscriptions to the epistles (*Ad Galatas scripta est Roma.*), *NOVI TESTAMENTI FINIS.*, *Hactenus verba Jeremiae.* |
| `\periph` | The divisions of `FRT` and `INT` |
| `\tr`, `\tc1`, `\tcr2` | The *Ordo librorum* table in `FRT` |
| `\q1`, `\q2`, `\q4`, `\b` | In 4_formatted, poetry: lines, indented lines, a closing *inquit Iova* on its own line, and stanza breaks. Also `\qr`, `\qc` (refrains), `\qa` (the letters of Psalm 119), `\qs` (*Sela*) |
| `\pm`, `\pmo`, `\pmc`, `\pmr`, `\pi` | In 4_formatted, a letter, decree, prayer or other document quoted within the text: its body, opening, closing and responses; `\pi` for a few indented passages |
| `\li1`, `\li2` | In 4_formatted, lists |
| `\sp` | In 4_formatted, the four speakers the 1697 names in the Song of Songs |
| `\wj` | In 4_formatted, the words of Jesus |
| `\k`, `\xt` | Index entries: the keyword and the references, in Castellio's abbreviations (*4 Reg. 19, 1*, *ibid.*; *4 Reg. 19:1* in 3_standardized). In 3_standardized they have targets, like the cross-references |

## Copyright

Castellio's translation and the 1697 edition are in the public domain. The transcription,
corrections, standardization, formatting and macrons in this repository are dedicated to the public domain too, under
[CC0 1.0 Universal](LICENSE): anyone may copy, change and use them, for any purpose, without asking.
