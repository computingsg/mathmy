# Localising MY Maths Thinkers (from the Singapore original)

This repo started as a copy of `computingsg/mathsg` (Singapore, P1 to Sec 1). We are turning the P1 to P6 content into a
**Malaysian** site for Year 1 to Year 6 (Tahun 1 to 6): English first, with a Bahasa Melayu (BM) toggle.
Read `AUTHORING.md` for how a topic object is built. This file says what to change and how to translate.

Why: Malaysia scored 397 in PISA 2025 mathematics (down 11 points). Academics urged teaching that helps pupils grasp
"the why behind the how" and strong foundations (e.g. fractions) in the early primary years (The Star, 9 Sep 2026).
These pages are KBAT (higher-order thinking) problem solving that builds that understanding, set in Malaysian life.

## 1. The cast (already changed in `js/art.js`, keep the `who:` keys)
| key | name | who they are |
|---|---|---|
| `leo` | **Rimau** | the mascot, a Malayan tiger cub (was Leo the lion). Replace every "Leo" in text with "Rimau". |
| `aisyah` | Aisyah | Malay girl, wears a tudung |
| `weiming` | Wei Ming | Chinese boy |
| `arjun` | Arjun | Indian boy |
| `chloe` | **Dayang** | Iban girl from Kuching, Sarawak (was Chloe). Replace "Chloe" with "Dayang" (Chloe's → Dayang's). |

## 2. Localise the English (edit the unit `.js` files in place)
Do **not** change any number, answer, option order, question id or the maths. Change only words and settings.
If a change would need a different number (rare), leave the number and pick a setting where it is realistic.

- **Money:** `$12.50` → `RM12.50` (no space). `50 cents`/`50¢` → `50 sen`. "dollars" → "ringgit". Malaysia has no 1 sen
  coin in use (coins are 5, 10, 20, 50 sen); fine to leave amounts as they are. Note very unrealistic prices in your report.
- **Levels and school:** Primary 4 / P4 → Year 4 (Tahun 4 in BM). Secondary → Form (Tingkatan). Teacher → you may use
  "Cikgu Rahman" style. CCA → co-curricular activity (kokurikulum). PSLE → no national exam now; say "end of Year 6".
  MOE → KPM (Ministry of Education Malaysia). School terms, sports day (Sukan Tahunan), recess at the canteen.
- **Names:** keep the mix multiracial and add indigenous names: Malay (Aiman, Nurul, Farid, Siti, Hafiz, Puan Zainab),
  Chinese (Mei Ling, Jun Hao, Mr Lim, Auntie Ong), Indian (Kavitha, Ganesh, Mr Rajan, Priya), Iban/Bidayuh/Kadazandusun/
  Murut/Orang Asli/Melanau (Jalong, Nyanggau, Sinden, Linda Jaimin, Aloysius, Juita, Bah Tuan, Sumi). Names that already
  fit Malaysia can stay.
- **Places:** Singapore → Malaysia (or a city). HDB flat/block → flat / apartment block / taman (housing estate),
  terrace house, kampung house. Void deck → ground floor / lobby / playground. HDB unit numbers like #05-12 → Malaysian
  style "B-05-12" (block-floor-unit). MRT/LRT exist in Klang Valley (keep, or KTM Komuter, ETS, Rapid KL bus).
  EZ-Link → Touch 'n Go card. Sentosa → Langkawi / Pulau Redang. Merlion / Marina Bay → Petronas Twin Towers / KLCC.
  Gardens by the Bay / Botanic Gardens → Perdana Botanical Garden (KL) / Putrajaya. Zoo → Zoo Negara.
  Science Centre → Petrosains. Changi Airport → KLIA. East Coast Park → Port Dickson / a beach. Bukit Timah → Bukit Nanas /
  Penang Hill. Estates (Bishan, Tampines…) → Malaysian towns (Shah Alam, Ipoh, Kuching, Kota Kinabalu, Johor Bahru,
  George Town, Melaka, Kuantan, Kota Bharu, Seremban, Miri, Sandakan). Use places across all states, Sabah and Sarawak too.
- **Food:** prata → roti canai; "prata shop" → mamak stall. Kopitiam, hawker centre (or food court / gerai), satay, laksa,
  nasi lemak, kaya, teh tarik, durian, chicken rice all fit. Add kuih, cendol, ais kacang, char kuey teow, kek lapis
  Sarawak, hinava, pisang goreng, apam balik, mee goreng. Shops: kedai runcit, pasar malam (night market), tamu (Sabah).
- **Festivals and events:** National Day/NDP → Hari Merdeka (31 Aug) / Merdeka parade; Racial Harmony Day → Malaysia Day
  (16 Sep) or a muhibbah day; ang bao → ang pau; Hari Raya duit raya (green packets); Chinese New Year, Deepavali,
  Thaipusam, Wesak, Christmas, Gawai Dayak (1 June, Sarawak), Kaamatan (May, Sabah), open house (rumah terbuka).
- **Values (light touch, never preachy):** gotong-royong, muhibbah, budi bahasa, saving in a tabung, sharing, caring
  for the environment, respect for elders, Rukun Negara. Where a story has a moral, make it a Malaysian one.
- **Weather:** tropical, no winter or snow. Rainy/monsoon season, haze, hot afternoons.
- **Adult notes (`adult`):** replace MOE/Singapore syllabus references with KSSR. Say e.g. "Within KSSR Mathematics Year 4
  (Whole Numbers and Operations: number patterns)" or "Enrichment (KBAT): beyond the KSSR Year 4 content" using the map in
  §5. Keep the common-mistakes and tip parts. Singapore "model drawing" → "bar model (model bar)", used in KSSR too.
- **Images:** each `img` has `alt` text describing an AI picture. Update the alt to the new names/places when the picture
  still fits (a girl, a classroom, a block of flats, a market). **Delete the whole `img` property** (the SVG `art`
  fallback then shows) when the picture shows something only Singapore has (Merlion, Marina Bay Sands, NDP, SG flag,
  Singapore MRT signage) **or the lion mascot Leo**, since Rimau is now a tiger. Don't delete images just for an HDB-like
  block of flats or a hawker centre: those exist in Malaysia too.
- **SVG text** inside drawings: change only words that are Singapore-specific (e.g. "$" → "RM", "HDB").

## 3. Translate to Bahasa Melayu (a JSON file, not the JS)
After your English edits, for each of your unit files run
`node tools/i18n/extract.mjs js/content/p1/unit1.js > /tmp/<name>.en.json`
and write `i18n/ms/<level>-<unitfile>.json` (e.g. `i18n/ms/p1-unit1.json`, P4 files are `i18n/ms/p4-unit4b.json`)
with **the same keys** and the BM text as values. Translate every key. Then check it with
`node tools/i18n/build.mjs --check i18n/ms/p1-unit1.json` and fix every MARKUP MISMATCH, UNKNOWN KEY and MISSING line.
Read the NUMBERS DIFFER lines too: a number should only differ if it was written in words on one side.

Rules:
- Standard Malay (DBP spelling), as in KSSR Matematik textbooks, warm and simple for children. Address the pupil as "kamu".
- Keep **exactly**: `{0}`, `{f:0,1}`, `{m:0,1,2}`, `[[f:3/4]]`, `[[m:1 3/4]]`, `[[r:0.1(6)]]`, `**bold**` pairs, every HTML tag
  and attribute, digits, RM amounts, names, symbols (+ − × ÷ = < >), units (cm, m, km, kg, g, l, ml, km/j for km/h is OK
  only in prose; keep "km/h" if it sits next to an answer box). Translate the words around them.
- Maths terms (KSSR): nilai tempat, sa/puluh/ratus/ribu, nombor ganjil/genap, hasil tambah, beza, hasil darab,
  hasil bahagi, baki, pecahan, pengangka, penyebut, pecahan tak wajar, nombor bercampur, perpuluhan, peratus, faktor,
  gandaan, nombor perdana, perimeter, luas, isi padu, sudut, segi empat sama, segi empat tepat, segi tiga, bulatan, jejari,
  diameter, lilitan, kubus, kuboid, silinder, kon, piramid, sfera, purata, nisbah, kadaran, model bar, carta palang,
  carta pai, piktograf, mod, median, julat, pola nombor, anggaran, bundarkan, kaedah cuba jaya, bekerja ke belakang,
  membuat andaian (supposition), prinsip sarang merpati (pigeonhole), gambar rajah Venn, kes terburuk.
- Story titles and topic titles: short and child-friendly. "Let's Explore" style UI words are handled elsewhere.
- Keep the value of every string the same kind of thing: a hint stays a hint (no answer), an option stays short.
- A `kind: 'text'` answer (a word typed in a box) is checked against the English answer. If you see one whose answer is
  an English word (not a symbol or letter), add the BM word to the JS answer as an array, e.g. `answer: ['even', 'genap']`.

## Words inside drawings
The content files draw pictures with `art()` functions, so their labels are not part of `i18n/ms/*.json`. They are in
`js/i18n/ms/labels.json` (edit it by hand, there is no build step): the English label with every number written as `#`,
then the Malay with the same number of `#`, for example `"Tap A: # h": "Paip A: # jam"`. Keep labels short, because
the drawing was laid out for the English. `node tools/i18n/test.mjs` lists any label that has no entry.

## 4. Check, then report
- `node tests.mjs` must print `0 problems` for your files (another helper may be mid-edit in other files; ignore theirs).
- Run your level's verify script (e.g. `python3 tools/verify/p1/*.py | tail -1`, P4: `python3 tools/verify/unit4b.py | tail -1`).
- `grep -niE "singapore|hdb|\\$[0-9]|leo|chloe|moe\\b|psle|ndp|sentosa|merlion|ez-link|cents?\\b" <your files>` should only show
  things you decided to keep on purpose.
- Write `docs/kssr/<level>-<unitfile>.md`: one table row per topic:
  `| topic id | English title | KSSR year and topic (or "Enrichment (KBAT)") | fit: Core / Partly / Enrichment / Beyond primary | note |`
  Note anything taught in a different year in Malaysia, or not in KSSR at all.
- Do not edit `catalog.js`, `app.js`, `engine.js`, `art.js`, `css`, other people's files, and do not run git.

## 5. KSSR Mathematics (Semakan 2017, aligned) at a glance
From 2027, Year 1 moves to Kurikulum Persekolahan 2027 (KP2027): numbers to 100, number bonds, add/subtract within 30,
money (RM1/RM5/RM10 notes, 5 to 50 sen coins, saving), 2D shapes, time and calendar, length (non-standard units and cm),
pictographs. Years 2 to 6 keep KSSR in 2027.
- **Year 1 (KSSR):** whole numbers to 100 (value, place value, patterns), add/subtract within 100, repeated addition and
  subtraction, money, days/months and clock face, non-standard measuring, 3D and 2D shapes, pictographs.
- **Year 2:** numbers to 1 000, estimate, round off, patterns; + − × ÷ within 1 000; 1/2, 1/4, proper fractions,
  decimals; money (+ − × ÷); time in hours and minutes; length, mass, volume of liquid; 3D/2D shapes; bar charts.
- **Year 3:** numbers to 10 000; four operations within 10 000; fractions, decimals, percentages; money incl. foreign
  currency, saving and spending; time incl. seconds; measurement; prisms, regular polygons, lines of symmetry;
  coordinates (first quadrant); pie charts (reading).
- **Year 4:** numbers to 100 000, odd/even, estimation, rounding, patterns, mixed operations, finding unknowns;
  fractions, decimals, percentages; money incl. financial management, foreign currency, payment instruments; 12/24-hour
  time, duration; length/mass/volume; angles, parallel and perpendicular lines, perimeter and area, volume of solids;
  coordinates, ratio, proportion; pictographs and bar charts.
- **Year 5:** numbers to 1 000 000, prime numbers, estimation, rounding, patterns, mixed operations, unknowns;
  fractions, decimals, percentages; money incl. savings, investment, credit and debt; time duration and conversion;
  measurement; regular polygons, angles, perimeter and area, volume of solids; coordinates, ratio, rate; pie charts,
  mode, median, mean, range.
- **Year 6:** numbers up to seven digits, prime numbers, mixed operations; × and ÷ of fractions, decimals, percentage
  problems; money (profit and loss, discount, interest, assets and liabilities); 24-hour time, time zones; measurement;
  angles in 2D shapes, circles (centre, radius, diameter), 3D shapes and nets; coordinates; ratio and proportion;
  data handling; likelihood (chance).
- **Not in primary KSSR (say "Beyond primary" or "Enrichment"):** recurring decimals, negative numbers (Form 1),
  algebraic equations with letters beyond simple unknowns (Form 1), powers beyond squares/cubes, cylinders/cones volume
  (Form 2/3), permutations and combinations, pigeonhole principle, chickens-and-rabbits supposition, clock-hand angle
  problems, work-rate problems, defined operations. They stay as KBAT enrichment: mark them so in `adult` and the table.
