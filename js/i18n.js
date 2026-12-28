// Language: English (default) or Bahasa Melayu.
//  - The choice is kept in localStorage ('mmt-lang'); ?lang=ms or ?lang=en in the URL sets it once.
//  - t(english, ...args) returns the BM version of a UI string in BM mode ({0}, {1} are filled from args).
//  - Catalog titles and blurbs: i18n/ms/catalog.json (English → BM), applied once at startup.
//  - Topic content: js/i18n/ms/topics/<topic id>.json (built by tools/i18n/build.mjs), applied to a topic just before it is shown.
//    Each entry is "<topicId>|<path>": [hash of the English, BM]; a stale or missing entry leaves the English in place.
//  - Words inside drawings: js/i18n/ms/labels.json (English label → Malay), applied at the same time by js/labels.js.
import { labelTopic } from './labels.js?v=20261229a';
import { walk, hash } from './walk.js';

const KEY = 'mmt-lang';
const browser = typeof window !== 'undefined' && typeof document !== 'undefined';
function detect() {
  if (!browser) return 'en';
  let lang = null;
  try {
    const u = new URL(location.href), q = u.searchParams.get('lang');
    if (q === 'ms' || q === 'en') {
      lang = q;
      try { localStorage.setItem(KEY, q); } catch { /* private mode */ }
      u.searchParams.delete('lang');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    }
  } catch { /* old browser */ }
  if (!lang) { try { lang = localStorage.getItem(KEY); } catch { /* private mode */ } }
  return lang === 'ms' ? 'ms' : 'en';
}
export const LANG = detect();
export const isMs = LANG === 'ms';
if (browser) document.documentElement.lang = isMs ? 'ms' : 'en-MY';

export function setLang(lang) {
  try { localStorage.setItem(KEY, lang); } catch { /* private mode: the reload falls back to ?lang= */ }
  const u = new URL(location.href);
  u.searchParams.set('lang', lang);
  location.replace(u.pathname + u.search + u.hash);
}

const fill = (s, a) => (a.length ? s.replace(/\{(\d+)\}/g, (m, i) => (a[i] !== undefined ? a[i] : m)) : s);
export function t(s, ...a) { return fill(isMs && MS[s] !== undefined ? MS[s] : s, a); }

// SVG drawings from art.js carry English labels; swap the ones the shell shows.
const ART = ['Rimau the tiger cub', 'Pupils and Rimau the tiger cub in a Malaysian neighbourhood'];
export function artLabel(html) {
  if (!isMs) return html;
  for (const s of ART) html = html.split(`aria-label="${s}"`).join(`aria-label="${MS[s]}"`).split(`<title>${s}</title>`).join(`<title>${MS[s]}</title>`);
  return html;
}

// ---------- catalog (level pages, topic lists) ----------
export async function translateCatalogs(levels) {
  if (!isMs) return;
  let d;
  try { const r = await fetch('i18n/ms/catalog.json'); if (!r.ok) return; d = await r.json(); } catch { return; }
  const tr = (o, k) => { if (typeof o[k] === 'string' && typeof d[o[k]] === 'string' && d[o[k]].trim()) o[k] = d[o[k]]; };
  for (const L of levels) {
    for (const p of L.parts) { tr(p, 'title'); tr(p, 'blurb'); tr(p, 'tag'); }
    for (const u of L.units) {
      tr(u, 'title'); tr(u, 'kicker'); tr(u, 'chapter');
      for (const x of u.topics) tr(x, 'title');
    }
  }
}

// ---------- topic content ----------
const files = {};
const done = new Set();
const loadWords = id => (files[id] ||= fetch(`js/i18n/ms/topics/${id}.json`)
  .then(r => (r.ok ? r.json() : {})).catch(() => ({})));
const loadLabels = () => (files.labels ||= fetch('js/i18n/ms/labels.json')
  .then(r => (r.ok ? r.json() : {})).catch(() => ({})));
export const isTranslated = id => !isMs || done.has(id);
function setAt(obj, path, val) {
  const ks = path.split('.');
  let o = obj;
  for (let i = 0; i < ks.length - 1; i++) { o = o[ks[i]]; if (o == null) return; }
  if (typeof o[ks[ks.length - 1]] === 'string') o[ks[ks.length - 1]] = val;
}
// Swap the BM into one topic object (once). Resolves quietly to English if the file is missing.
// `loading` is the promise of the topic, so that the topic and its words download at the same time.
export async function translateTopic(id, loading) {
  if (!isMs || done.has(id)) return;
  const [topic, map, labels] = await Promise.all([loading, loadWords(id), loadLabels()]);
  if (done.has(id)) return;
  for (const [p, s] of walk(topic, '', [])) {
    const e = map[id + '|' + p];
    if (Array.isArray(e) && e[0] === hash(s) && typeof e[1] === 'string' && e[1].trim()) setAt(topic, p, e[1]);
  }
  labelTopic(topic, labels);
  done.add(id);
}

// ---------- the BM dictionary for the site shell ----------
export const MS = {
  // top bar, footer, levels
  'Skip to content': 'Langkau ke kandungan',
  'MY Maths Thinkers home': 'Laman utama MY Maths Thinkers',
  'Home': 'Laman Utama',
  'My Stars': 'Bintang Saya',
  'For Adults': 'Untuk Dewasa',
  'Language': 'Bahasa',
  'Year 1 to 6': 'Tahun 1 hingga 6',
  'Year 1': 'Tahun 1', 'Year 2': 'Tahun 2', 'Year 3': 'Tahun 3', 'Year 4': 'Tahun 4', 'Year 5': 'Tahun 5', 'Year 6': 'Tahun 6',
  'Year 1 to Year 6': 'Tahun 1 hingga Tahun 6',
  'Free maths-thinking practice for Malaysian pupils from Year 1 to Year 6, built on KSSR. Questions and stories are set in Malaysia. Scene illustrations are AI-generated; Rimau and all maths diagrams are hand-drawn SVG.':
    'Latihan pemikiran matematik percuma untuk murid Malaysia dari Tahun 1 hingga Tahun 6, berasaskan KSSR. Soalan dan cerita berlatarkan Malaysia. Ilustrasi pemandangan dijana oleh AI; Rimau dan semua rajah matematik dilukis dengan SVG.',
  'Adapted from {0} by ComputingSG · Progress is saved on this device only.':
    'Diadaptasi daripada {0} oleh ComputingSG · Kemajuan disimpan pada peranti ini sahaja.',
  'Choose a year': 'Pilih tahun',
  'All years': 'Semua tahun',
  'Loading…': 'Sedang dimuatkan…',
  'Other countries: {0}': 'Negara lain: {0}',
  'This page did not load. Check the internet connection, then try again.': 'Halaman ini tidak dapat dimuatkan. Semak sambungan internet, kemudian cuba lagi.',
  'Try again': 'Cuba lagi',
  // lists
  'Coming soon': 'Akan datang',
  'Extra challenge': 'Cabaran tambahan',
  '<b>New in 2027:</b> pages marked {0} practise the new Year 1 curriculum. Pages marked {1} go further, for pupils who want more. The eight <b>Everyday Maths</b> pages at the end were written for it.':
    '<b>Baharu pada 2027:</b> halaman bertanda {0} melatih kurikulum baharu Tahun 1. Halaman bertanda {1} pergi lebih jauh, untuk murid yang mahukan lebih cabaran. Lapan halaman <b>Matematik Harian</b> di bahagian akhir ditulis khas untuk kurikulum ini.',
  '{0} of 3 stars': '{0} daripada 3 bintang',
  'Unit {0}': 'Unit {0}',
  'Part {0}': 'Bahagian {0}',
  'Topic {0}': 'Topik {0}',
  'Topic {0}: {1}': 'Topik {0}: {1}',
  'Maths in Life': 'Matematik dalam Kehidupan',
  'Maths Story': 'Kisah Matematik',
  'Method': 'Kaedah',
  'Investigation': 'Penyiasatan',
  'Challenge': 'Cabaran',
  // all-levels index
  'MY Maths Thinkers · Year 1 to Year 6': 'MY Maths Thinkers · Tahun 1 hingga Tahun 6',
  'Let your thinking fly': 'Biar fikiranmu terbang tinggi',
  'Aisyah, Wei Ming, Arjun and Dayang flying a big wau bulan kite over a padi field in Kelantan':
    'Aisyah, Wei Ming, Arjun dan Dayang menerbangkan wau bulan yang besar di atas sawah padi di Kelantan',
  'Maths-thinking practice from <b>Year 1</b> to <b>Year 6</b>, set around Malaysia and built on KSSR. Pick any year, then jump straight to any topic: you do not have to begin at Topic 1.':
    'Latihan pemikiran matematik dari <b>Tahun 1</b> hingga <b>Tahun 6</b>, berlatarkan kehidupan di Malaysia dan berasaskan KSSR. Pilih mana-mana tahun, kemudian terus ke mana-mana topik: kamu tidak perlu bermula dari Topik 1.',
  'Year': 'Tahun',
  'Topic': 'Topik',
  'Start here →': 'Mula di sini →',
  'For parents & teachers': 'Untuk ibu bapa & guru',
  '{0} pages': '{0} halaman',
  // level homes
  'Start with Topic {0} →': 'Mula dengan Topik {0} →',
  'Check your answers straight away, get hints, and see worked solutions.':
    'Semak jawapan kamu serta-merta, dapatkan petunjuk dan lihat penyelesaian langkah demi langkah.',
  'Rimau the tiger cub': 'Rimau si anak harimau',
  "Hello, I'm ": 'Hai, saya ',
  'Rimau!': 'Rimau!',
  "Let's think with ": 'Jom berfikir bersama ',
  'Puzzle time with ': 'Masa teka-teki bersama ',
  'Think like a ': 'Berfikir seperti ',
  'maths detective!': 'detektif matematik!',
  'Level up your ': 'Tingkatkan ',
  'maths thinking!': 'pemikiran matematik kamu!',
  'Ready for the ': 'Sedia untuk ',
  'big leagues?': 'cabaran besar?',
  'Year 1 is here! Rimau the tiger cub brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around Malaysia.':
    'Tahun 1 sudah tiba! Rimau si anak harimau membawa puluh dan sa, neraca dan perlumbaan, bentuk dan pola, teka-teki membilang dan banyak lagi, semuanya berlatarkan kehidupan di Malaysia.',
  'Year 2 is here! Rimau the tiger cub brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around Malaysia.':
    'Tahun 2 sudah tiba! Rimau si anak harimau membawa nombor ganjil dan genap, segi empat ajaib, teka-teki kubus, masalah menanam pokok, model bar dan banyak lagi, semuanya berlatarkan kehidupan di Malaysia.',
  'Year 3 is here! Rimau the tiger cub brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around Malaysia.':
    'Tahun 3 sudah tiba! Rimau si anak harimau membawa cara bijak untuk menambah dan mendarab, bentuk nombor ajaib, perlumbaan kejar-mengejar, helah membilang dan banyak lagi, semuanya berlatarkan kehidupan di Malaysia.',
  'Join Rimau the tiger cub and friends for Year 4 puzzles set around Malaysia: the mamak stall, the LRT, the pasar malam and more.':
    'Sertai Rimau si anak harimau dan kawan-kawan untuk teka-teki Tahun 4 di sekitar Malaysia: kedai mamak, LRT, pasar malam dan banyak lagi.',
  'Year 5 is here! Rimau the tiger cub is back with new puzzles about factors, areas, journeys, clever counting and more, all set around Malaysia.':
    'Tahun 5 sudah tiba! Rimau si anak harimau kembali dengan teka-teki baharu tentang faktor, luas, perjalanan, cara membilang yang bijak dan banyak lagi, semuanya berlatarkan kehidupan di Malaysia.',
  'Year 6 is here! Rimau the tiger cub brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around Malaysia.':
    'Tahun 6 sudah tiba! Rimau si anak harimau membawa nombor di bawah sifar, jalan pintas bulatan yang bijak, susunan, jarum jam, masalah kerja berpasukan dan banyak lagi, semuanya berlatarkan kehidupan di Malaysia.',
  'Aisyah, Wei Ming, Arjun and Dayang playing congkak on a mat in the shady yard of a wooden kampung house':
    'Aisyah, Wei Ming, Arjun dan Dayang bermain congkak di atas tikar di halaman rumah kampung kayu yang redup',
  'Aisyah, Wei Ming, Arjun and Dayang arranging colourful kuih into a pattern on a tray at a pasar malam stall':
    'Aisyah, Wei Ming, Arjun dan Dayang menyusun kuih berwarna-warni mengikut pola di atas dulang di gerai pasar malam',
  'Aisyah, Wei Ming, Arjun and Dayang measuring the riverside promenade with a measuring tape at the Kuching Waterfront':
    'Aisyah, Wei Ming, Arjun dan Dayang mengukur laluan pejalan kaki di tepi sungai dengan pita pengukur di Kuching Waterfront',
  'Aisyah, Wei Ming, Arjun and Dayang solving a shape puzzle on a picnic mat in KLCC Park, with the Petronas Twin Towers behind':
    'Aisyah, Wei Ming, Arjun dan Dayang menyelesaikan teka-teki bentuk di atas tikar perkelahan di Taman KLCC, dengan Menara Berkembar Petronas di belakang',
  'Aisyah, Wei Ming, Arjun and Dayang planning a route on a grid map in the red Dutch Square in Melaka, with decorated trishaws nearby':
    'Aisyah, Wei Ming, Arjun dan Dayang merancang laluan pada peta grid di Dataran Merah Melaka, dengan beca berhias berdekatan',
  'Aisyah, Wei Ming, Arjun and Dayang measuring the angle up to Mount Kinabalu with a big protractor on a hillside in Kundasang':
    'Aisyah, Wei Ming, Arjun dan Dayang mengukur sudut ke puncak Gunung Kinabalu dengan protraktor besar di lereng bukit di Kundasang',
  // topic page
  "That page isn't ready yet": 'Halaman itu belum siap',
  'Back to all years': 'Kembali ke semua tahun',
  "Let's Explore": 'Jom Teroka',
  'Remember': 'Ingat',
  'Practise': 'Latihan',
  'On this page': 'Pada halaman ini', 'Example': 'Contoh', 'Key idea': 'Idea utama',
  'Next step ▶': 'Langkah seterusnya ▶',
  'Show all': 'Tunjuk semua',
  'Step {0} of {1}': 'Langkah {0} daripada {1}',
  'All done ✓': 'Selesai ✓',
  'Notes for parents & teachers': 'Nota untuk ibu bapa & guru',
  'Back to all topics': 'Kembali ke semua topik',
  '{0} of {1} questions solved': '{0} daripada {1} soalan diselesaikan',
  '{0} on your own': '{0} secara sendiri', '{0} with help': '{0} dengan bantuan', '{0} left': '{0} lagi',
  '{0} solution opened': '{0} penyelesaian dibuka', '{0} solutions opened': '{0} penyelesaian dibuka',
  'Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.':
    'Selesaikan soalan untuk mendapat bintang. Cubaan pertama kamu sendiri paling banyak nilainya, dan membuka penyelesaian tidak memberi bintang. ★★★ = 90% atau lebih.',
  'Start again': 'Mula semula',
  'Clear your answers for this topic?': 'Padam jawapan kamu untuk topik ini?',
  // progress page
  'My Stars · MY Maths Thinkers': 'Bintang Saya · MY Maths Thinkers',
  'You have collected {0} star so far. Keep going!': 'Kamu sudah mengumpul {0} bintang setakat ini. Teruskan usaha!',
  'You have collected {0} stars so far. Keep going!': 'Kamu sudah mengumpul {0} bintang setakat ini. Teruskan usaha!',
  "This is the work saved in this browser. If several children share this device, their work is mixed together here, so please don't use the stars as a report of what one child can do.":
    'Ini ialah kerja yang disimpan dalam pelayar ini. Jika beberapa orang kanak-kanak berkongsi peranti ini, kerja mereka bercampur di sini, jadi jangan gunakan bintang sebagai laporan tentang kebolehan seorang kanak-kanak.',
  'Solved': 'Diselesaikan',
  'Stars': 'Bintang',
  'Clear all my progress': 'Padam semua kemajuan saya',
  'Clear ALL progress on this device?': 'Padam SEMUA kemajuan pada peranti ini?',
  // about page title
  'For Parents & Teachers · MY Maths Thinkers': 'Untuk Ibu Bapa & Guru · MY Maths Thinkers',
  // engine.js: questions
  'Warm-up': 'Pemanas Badan', 'Practice': 'Latihan',
  'Question {0}': 'Soalan {0}', 'Question {0}, choices': 'Soalan {0}, pilihan jawapan',
  'answer {0} of {1}': 'jawapan {0} daripada {1}', 'answer': 'jawapan', 'in {0}': 'dalam {0}',
  'whole number': 'nombor bulat', 'numerator': 'pengangka', 'denominator': 'penyebut',
  '<b>Choose all</b> that are correct.': '<b>Pilih semua</b> jawapan yang betul.',
  'is less than': 'kurang daripada',
  'is equal to': 'sama dengan',
  'is greater than': 'lebih daripada',
  'Write your working or proof here': 'Tulis jalan kerja atau bukti kamu di sini',
  'Write your argument here first. Then reveal the model answer and tick off what you covered.':
    'Tulis hujah kamu di sini dahulu. Kemudian buka jawapan contoh dan tandakan perkara yang sudah kamu tulis.',
  'For more than one answer, type them all, e.g. <code>3 or -5</code>.': 'Jika ada lebih daripada satu jawapan, taip semuanya, contohnya <code>3 or -5</code>.',
  'Type a pair like <code>(2, -1)</code>.': 'Taip pasangan seperti <code>(2, -1)</code>.',
  'Type an inequality like <code>m &lt; 2</code> or <code>-1 &lt;= x &lt; 3</code> (use &lt;= for ≤).':
    'Taip ketaksamaan seperti <code>m &lt; 2</code> atau <code>-1 &lt;= x &lt; 3</code> (guna &lt;= untuk ≤).',
  'Type an expression like <code>3x - 4</code> or <code>a^2 + 2ab</code>.': 'Taip ungkapan seperti <code>3x - 4</code> atau <code>a^2 + 2ab</code>.',
  'Reveal model answer': 'Tunjukkan jawapan contoh',
  'Check my answer': 'Semak jawapan saya',
  'Show me how': 'Tunjukkan caranya',
  '↻ Try it again': '↻ Cuba sekali lagi',
  'Finish first!': 'Lengkapkan dahulu!',
  'Pick an answer, then press <b>Check</b>.': 'Pilih satu jawapan, kemudian tekan <b>Semak</b>.',
  'Fill in every answer first.': 'Isi semua jawapan dahulu.',
  'Nearly there!': 'Hampir berjaya!',
  'Check what you typed': 'Semak apa yang kamu taip',
  'That is the same answer as before': 'Jawapan itu sama seperti tadi',
  'It has not used up your second try. What would you like to do?': 'Cubaan kedua kamu masih ada. Apakah yang kamu mahu lakukan?',
  'Try a different answer': 'Cuba jawapan lain',
  'See the working': 'Lihat jalan kerja',
  'Have another go': 'Cuba sekali lagi',
  'Your fraction has the right value, but it is not in its <b>simplest form</b>. Divide the numerator and the denominator by a common factor, then check again.':
    'Nilai pecahan kamu betul, tetapi pecahan itu belum dalam <b>bentuk termudah</b>. Bahagikan pengangka dan penyebut dengan faktor sepunya, kemudian semak sekali lagi.',
  '<b>Hint:</b> {0}': '<b>Petunjuk:</b> {0}',
  'Read the question again carefully.': 'Baca soalan sekali lagi dengan teliti.',
  'Model answer': 'Jawapan contoh',
  '<b>Check your own answer:</b>': '<b>Semak jawapan kamu sendiri:</b>',
  'Hide solution': 'Sembunyikan penyelesaian',
  'Show solution': 'Tunjukkan penyelesaian',
  "Let's look at it together": 'Jom lihat bersama-sama',
  "Here's how to do it": 'Begini caranya',
  'Read the steps, then press <b>Try it again</b> to have another go.': 'Baca langkah-langkahnya, kemudian tekan <b>Cuba sekali lagi</b> untuk mencuba semula.',
  'Worked solution': 'Penyelesaian',
  'Self-check': 'Semak sendiri',
  'Not tried': 'Belum dicuba',
  '✓ Self-checked': '✓ Sudah disemak sendiri',
  '✓ First try!': '✓ Cubaan pertama!',
  '✓ Solved with help': '✓ Selesai dengan bantuan',
  'Solution opened': 'Penyelesaian dibuka',
  'Not solved yet': 'Belum diselesaikan',
  // marking.js: what is said about an answer
  '{box} is not right yet.': '{box} belum betul.',
  '{typed} does not have the right value.': 'Nilai {typed} tidak betul.',
  '{box}: {typed} does not have the right value.': '{box}: nilai {typed} tidak betul.',
  '{box} has the right value, but it is not in its <b>simplest form</b>.': 'Nilai {box} betul, tetapi belum dalam <b>bentuk termudah</b>.',
  'Your fraction is equal to the answer, but the question asks for it in another form. Read the question again.': 'Pecahan kamu sama nilai dengan jawapan, tetapi soalan meminta bentuk yang lain. Baca soalan sekali lagi.',
  '{box} is equal to the answer, but the question asks for another form.': '{box} sama nilai dengan jawapan, tetapi soalan meminta bentuk yang lain.',
  'Your expression is equal to the answer, but it still has brackets. Expand and simplify it.': 'Ungkapan kamu sama dengan jawapan, tetapi masih ada kurungan. Kembangkan dan permudahkannya.',
  '{box} is equal to the answer, but it still has brackets.': '{box} sama dengan jawapan, tetapi masih ada kurungan.',
  'Check the <b>unit</b>. This answer is in <b>{unit}</b>.': 'Semak <b>unit</b>. Jawapan ini dalam <b>{unit}</b>.',
  'Check the <b>unit</b> of {box}. It is in <b>{unit}</b>.': 'Semak <b>unit</b> bagi {box}. Jawapannya dalam <b>{unit}</b>.',
  'Check the <b>unit</b>. This answer does not use the one you typed.': 'Semak <b>unit</b>. Jawapan ini tidak menggunakan unit yang kamu taip.',
  'Check the <b>unit</b> of {box}. It does not use the one you typed.': 'Semak <b>unit</b> bagi {box}. Jawapannya tidak menggunakan unit yang kamu taip.',
  'The denominator cannot be <b>0</b>: nothing can be shared into zero equal parts.': 'Penyebut tidak boleh <b>0</b>: sesuatu tidak boleh dibahagikan kepada sifar bahagian yang sama.',
  '{box}: the denominator cannot be <b>0</b>, because nothing can be shared into zero equal parts.': '{box}: penyebut tidak boleh <b>0</b>, kerana sesuatu tidak boleh dibahagikan kepada sifar bahagian yang sama.',
  'I cannot read that answer. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.': 'Saya tidak dapat membaca jawapan itu. Taip nombornya sahaja, seperti <b>12</b>, <b>0.5</b> atau <b>3/4</b>.',
  'I cannot read {box}. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.': 'Saya tidak dapat membaca {box}. Taip nombornya sahaja, seperti <b>12</b>, <b>0.5</b> atau <b>3/4</b>.',
  'I cannot read that answer. Look at the example under the box.': 'Saya tidak dapat membaca jawapan itu. Lihat contoh di bawah kotak.',
  'I cannot read {box}. Look at the example under the boxes.': 'Saya tidak dapat membaca {box}. Lihat contoh di bawah kotak.',
  'Slide sideways to see the rest': 'Leret ke sisi untuk melihat selebihnya',
  'How to type numbers': 'Cara menaip nombor',
  'Type a whole number with digits only. Leave out any comma, point or space you see inside a big number.': 'Taip nombor bulat dengan digit sahaja. Jangan taip koma, titik atau ruang yang kamu nampak di dalam nombor besar.',
  'Accepted': 'Diterima',
  'Not accepted': 'Tidak diterima',
  'Whole number': 'Nombor bulat',
  'Decimal': 'Perpuluhan',
  'Fraction': 'Pecahan',
  'In a decimal, a point and a comma both work: <b>0.5</b> and <b>0,5</b> are the same.': 'Bagi perpuluhan, titik dan koma kedua-duanya boleh digunakan: <b>0.5</b> dan <b>0,5</b> ialah nombor yang sama.',
  'A fraction must be in its simplest form.': 'Pecahan mesti dalam bentuk termudah.',
  'Check how you typed the number. Type <b>20000</b>, not <b>20,000</b>, <b>20.000</b> or <b>20 000</b>.': 'Semak cara kamu menaip nombor itu. Taip <b>20000</b>, bukan <b>20,000</b>, <b>20.000</b> atau <b>20 000</b>.',
  'Check how you typed {box}. Type <b>20000</b>, not <b>20,000</b>, <b>20.000</b> or <b>20 000</b>.': 'Semak cara kamu menaip {box}. Taip <b>20000</b>, bukan <b>20,000</b>, <b>20.000</b> atau <b>20 000</b>.',
  '{box} is right.': '{box} betul.',
  'Answer {0}': 'Jawapan {0}',
  // units.js: units in words
  'litres': 'liter', 'mL': 'mL', 'degrees': 'darjah', '°C': '°C', 'seconds': 'saat', 'minutes': 'minit', 'hours': 'jam',
  'days': 'hari', 'weeks': 'minggu', 'months': 'bulan', 'years': 'tahun', 'ringgit (RM)': 'ringgit (RM)',
  // engine.js: thinking-skill labels
  'Spot the error': 'Cari kesilapan',
  'Explain your thinking': 'Terangkan pemikiran kamu',
  'Compare methods': 'Bandingkan kaedah',
  'Read the data': 'Baca data',
  'Work it out together': 'Selesaikan bersama-sama',
  'Around the world': 'Di seluruh dunia',
  'Invent your own': 'Cipta soalan sendiri',
  'Does it make sense?': 'Adakah ia munasabah?',
  // explorer.js
  'Explore': 'Teroka',
  'Play with it': 'Cuba main-main',
  'Both {0}': 'Kedua-duanya {0}',
  'School': 'Sekolah',
  'Graph': 'Graf',
  'Track': 'Laluan',
  'Progress bar': 'Bar kemajuan',
};
// Praise and gentle "try again" lines (engine.js picks one at random).
export const PRAISE = isMs
  ? ['Syabas!', 'Tepat sekali!', 'Pemikiran yang hebat!', 'Pandai! Betul!', 'Bagus sekali!', 'Betul, kerja yang hebat!', 'Mantap! Jawapan kamu betul!']
  : ['Well done!', 'Spot on!', 'Excellent thinking!', 'Shiok! You got it!', 'Brilliant!', 'Correct, great work!', 'Steady lah! Correct!'];
export const TRY = isMs
  ? ['Belum tepat lagi…', 'Hampir! Cuba sekali lagi.', 'Hmm, semak semula.', 'Cubaan yang baik! Lihat petunjuk.']
  : ['Not quite yet…', 'Almost! Have another go.', 'Hmm, check again.', 'Good try! Look at the hint.'];
