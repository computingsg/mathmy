// Units a pupil may type after (or, for money, before) a number.
// A bare number is always fine. A typed unit must be the one the answer box asks for:
// the unit is read from the text printed next to the box, or from `unit` on the blank.
// Names are in English and Bahasa Melayu, so a pupil can type either in both versions of the page.
import { t } from './i18n.js?v=20261224b';

export const UNITS = {
  RM: ['rm', 'ringgit'], sen: ['sen', 'cent', 'cents', '¢'], $: ['$', 'dollar', 'dollars', 'dolar'], baht: ['baht'], '%': ['%', 'percent', 'per cent', 'peratus'],
  mm: ['mm', 'millimetre', 'millimetres', 'milimeter'], cm: ['cm', 'centimetre', 'centimetres', 'sentimeter'], m: ['m', 'metre', 'metres', 'meter', 'meters'], km: ['km', 'kilometre', 'kilometres', 'kilometer'],
  'mm²': ['mm²'], 'cm²': ['cm²'], 'dm²': ['dm²'], 'm²': ['m²'], 'km²': ['km²'], 'cm³': ['cm³'], 'm³': ['m³'],
  g: ['g', 'gram', 'grams'], kg: ['kg', 'kilogram', 'kilograms'],
  ml: ['ml', 'millilitre', 'millilitres', 'mililiter'], l: ['l', 'litre', 'litres', 'liter', 'liters'],
  s: ['s', 'sec', 'secs', 'second', 'seconds', 'saat'], min: ['min', 'mins', 'minute', 'minutes', 'minit'], h: ['h', 'hr', 'hrs', 'hour', 'hours', 'jam'],
  days: ['day', 'days', 'hari'], weeks: ['week', 'weeks', 'minggu'], months: ['month', 'months', 'bulan'], years: ['year', 'years', 'tahun'],
  'km/h': ['km/h', 'km/j', 'kmh', 'kph'], 'm/s': ['m/s'], 'm/min': ['m/min'], 'cm/s': ['cm/s'], 'km/min': ['km/min'],
  '°': ['°', 'degree', 'degrees', 'darjah'], '°c': ['°c'],
};
const MONEY_BEFORE = /^([-−–]?)\s*(rm|\$)\s*/;
export const SHOW = { l: 'litres', ml: 'mL', '°': 'degrees', '°c': '°C', s: 'seconds', min: 'minutes', h: 'hours', days: 'days', weeks: 'weeks', months: 'months', years: 'years', RM: 'ringgit (RM)' };
export const showUnit = u => (SHOW[u] ? t(SHOW[u]) : u);

const ALIAS = new Map(Object.entries(UNITS).flatMap(([k, names]) => names.map(n => [n, k])));
const tidy = s => s.toLowerCase()
  .replace(/(?:sq\.?|square)\s+([ckm]?m)(?![a-z])/g, '$1²').replace(/(?:cu\.?|cubic)\s+([ckm]?m)(?![a-z])/g, '$1³')
  .replace(/(?:sq\.?|square)\s+(centimetre|kilometre|metre)s?/g, (_, w) => ALIAS.get(w) + '²')
  .replace(/(?<![a-z])([cdkm]?m)\s*(?:\^\s*|<sup>)?([23])(?:<\/sup>)?(?!\d)/g, (_, u, p) => u + (p === '2' ? '²' : '³'))
  .replace(/(sentimeter|kilometer|meter)\s+(persegi|padu)/g, (_, w, k) => ALIAS.get(w) + (k === 'persegi' ? '²' : '³'))
  .replace(/\s*\/\s*(?=[a-z])/g, '/');

// "30 cm" -> { num: '30', unit: 'cm' }   "$4.50" -> { num: '4.50', unit: '$' }   "8 tins" -> { num: '8', word: 'tins' }
// typed: the word as the pupil wrote it, whether or not it is a unit.
export function splitUnit(raw) {
  let s = tidy(String(raw ?? '').trim()).replace(/(\d)\s*\.$/, '$1'), unit = '';
  const money = s.match(MONEY_BEFORE);
  if (money) { unit = ALIAS.get(money[2]); s = money[1] + s.slice(money[0].length); }
  const m = s.match(/^(.*\d\.?)\s*([^\d\s.,/][^\d]*)$/);
  if (!m) return { num: s, unit, word: '' };
  const word = m[2].replace(/[\s.]+$/, ''), known = ALIAS.get(word);
  if (unit && known !== unit) return { num: s, unit, word };
  return { num: m[1], unit: known || '', word: known ? '' : word, typed: word };
}

const plain = s => s.replace(/\s+/g, ' ').replace(/ ?<br *\/?> ?/g, '\n').replace(/<sup>([23])<\/sup>/g, (_, p) => (p === '2' ? '²' : '³')).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, ' ')
  .replace(/\[\[\w:([^\]]*)\]\]/g, '$1').replace(/\*\*/g, '');
// Words that look like a unit but are not: "five {0}s" (plural), BM "Min: {1}" (mean), "hari bulan" (date), "Hari Ahad" (Sundays).
const NOT_UNIT = /^(?:s\b|\s*min\s*:|\s*hari (?:bulan|ahad))/;
// Every unit named in the question itself: "How many kg?" with nothing printed beside the box.
function unitsAsked(prompt) {
  const s = tidy(plain(String(prompt ?? '')));
  return new Set([...(/\brm\s*\d/.test(s) ? ['RM'] : []), ...s.split(/[\s,.;:?!()\d]+/).map(w => ALIAS.get(w)).filter(Boolean)]);
}
// What is printed around each answer box: { before, after, unit, asked } by blank number.
export function boxContext(q) {
  const tpl = String(q.template || ''), asked = unitsAsked(q.prompt), out = [];
  const toks = [...tpl.matchAll(/\{(?:[fm]:)?([\d,]+)\}/g)];
  toks.forEach((t, k) => {
    const prevEnd = k ? toks[k - 1].index + toks[k - 1][0].length : 0;
    const before = plain(tpl.slice(prevEnd, t.index)), after = plain(tpl.slice(t.index + t[0].length, toks[k + 1]?.index ?? tpl.length));
    // Only a word right beside the box can be its unit: after a wide gap comes the next box's label ("g = ").
    const text = tidy(after.split('\n')[0]), w = !NOT_UNIT.test(text) && text.match(/^\s?([a-z°¢²³/%]+)/);
    const unit = /RM\s*$/.test(before) ? 'RM' : (w && ALIAS.get(w[1])) || '';
    for (const i of t[1].split(',')) out[+i] = { before, after, asked, unit: q.blanks?.[i]?.unit ?? unit };
  });
  return out;
}
// Does what was typed after the number agree with the box? '' = yes, 'unit' = another unit, 'word' = not a word we expect.
// With no box to compare with, any known unit passes. A noun must be one printed beside the box; in BM that is often
// a counting word and a noun, so "5 orang" and "5 murid" both agree with "orang murid".
const words = s => (s.toLowerCase().match(/^[\s\p{L}\p{M}'-]*/u)[0].match(/[\p{L}\p{M}'-]+/gu) || []).map(w => w.replace(/s$/, ''));
export function unitClash(typed, box) {
  if (!box) return typed.word ? 'word' : '';
  if (typed.unit && typed.unit === box.unit) return typed.word ? 'word' : '';
  if (typed.typed && !box.unit) {
    const near = words(box.after || '').slice(0, 4);
    if (words(typed.typed).some(w => near.includes(w))) return '';
  }
  if (typed.word) return 'word';
  return !typed.unit || (!box.unit && box.asked?.has(typed.unit)) ? '' : 'unit';
}
