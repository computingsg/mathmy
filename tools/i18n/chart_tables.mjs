// Gives every translated chart in i18n/ms/*.json the same "Read this chart as a table" block as its English chart.
// The names in the table are taken from the words already translated inside the drawing. Usage: node tools/i18n/chart_tables.mjs
import fs from 'fs';
import { walk } from './walk.mjs';
import { TOPICS } from '../../js/content/index.js';
const DIR = new URL('../../i18n/ms/', import.meta.url);
const WORDS = [
  [/^Read this chart as a table$/, 'Baca carta ini sebagai jadual'],
  [/^halfway between (\d+) and (\d+)$/, 'di tengah-tengah antara $1 dengan $2'],
  [/^The scale starts at (\d+) and goes up in steps of (\d+)\.$/, 'Skala bermula pada $1 dan naik sebanyak $2 setiap langkah.'],
];
const SVG = /<svg[\s\S]*?<\/svg>/g, TABLE = /<details class="data-table">[\s\S]*?<\/details>/g;
const texts = svg => [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => m[1]);
const en = {};
for (const [id, t] of Object.entries(TOPICS)) for (const [p, s] of walk(t, '', [])) en[id + '|' + p] = s;
let changed = 0;
for (const f of fs.readdirSync(DIR)) {
  if (!/^p\d-/.test(f)) continue;
  const d = JSON.parse(fs.readFileSync(new URL(f, DIR), 'utf8'));
  let touched = false;
  for (const [k, ms] of Object.entries(d)) {
    const e = en[k];
    if (!e || !(e.includes('class="data-table"') || ms.includes('class="data-table"'))) continue;
    const bare = ms.replace(TABLE, ''), msSvgs = bare.match(SVG) || [];
    const parts = [...e.matchAll(/(<svg[\s\S]*?<\/svg>)(<details class="data-table">[\s\S]*?<\/details>)?/g)];
    if (parts.length !== msSvgs.length) throw new Error(`${k}: ${parts.length} charts in English, ${msSvgs.length} in BM`);
    let i = 0;
    const out = bare.replace(SVG, svg => {
      const [, enSvg, table] = parts[i++];
      if (!table) return svg;
      const a = texts(enSvg), b = texts(svg);
      if (a.length !== b.length) throw new Error(`${k}: the drawings have different words`);
      return svg + table.replace(/>([^<>]+)</g, (_, s) => {
        const w = WORDS.find(([re]) => re.test(s)), j = a.indexOf(s);
        if (!w && j < 0 && /[A-Za-z]{2}/.test(s)) throw new Error(`${k}: no BM for "${s}"`);
        return `>${w ? s.replace(w[0], w[1]) : j < 0 ? s : b[j]}<`;
      });
    });
    if (out !== ms) { d[k] = out; touched = true; changed++; }
  }
  if (touched) fs.writeFileSync(new URL(f, DIR), JSON.stringify(d, null, 1) + '\n');
}
console.log(`${changed} translated charts updated`);
