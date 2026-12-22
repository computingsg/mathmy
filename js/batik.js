// Batik motifs for the page design: wau bulan (explore), bunga raya (remember) and the canting pen (practise).
// Drawn in one colour (currentColor) with cream wax-resist lines, like a batik block print.
const C = '#fff6e2';
const box = inner => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${inner}</svg>`;
const L = `fill="none" stroke="${C}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"`;
export const wau = () => box(`<path d="M32 1v62" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M1 23C10 6 24 9 32 5c8 4 22 1 31 18-10 5-21 6-28 15h-6C22 29 11 28 1 23Z" fill="currentColor"/>
  <path d="M9 37C7 68 57 68 55 37 50 53 14 53 9 37Z" fill="currentColor"/>
  <path d="M7 21C15 11 25 14 32 10c7 4 17 1 25 11-9 3-19 5-25 13C26 26 16 24 7 21Z" ${L}/>
  <path d="M32 30V17M32 25c-7 0-9-5-15-5M32 25c7 0 9-5 15-5M32 18c-3-1-4-3-4-5M32 18c3-1 4-3 4-5M16 51c8 7 24 7 32 0" ${L}/>`);
export const bunga = () => box(`${[0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a} 32 32)"><path d="M32 32C18 24 18 5 27 4c3-.4 4 2 5 2s2-2.4 5-2c9 1 9 20-5 28Z" fill="currentColor" stroke="${C}" stroke-width="1.6"/><path d="M32 28V12M32 22l-4-6M32 22l4-6" ${L}/></g>`).join('')}
  <circle cx="32" cy="32" r="4.5" fill="${C}"/><path d="M32 32L47 47" stroke="${C}" stroke-width="3" stroke-linecap="round"/><g fill="#f0b23a"><circle cx="48" cy="44" r="2"/><circle cx="50" cy="49" r="2"/><circle cx="45" cy="49" r="2"/></g>`);
export const canting = () => box(`<path d="M60 5L34 31" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><path d="M55 10L40 25" stroke="${C}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M20 27C28 23 41 31 40 39 39 48 28 51 21 46 14 41 13 31 20 27Z" fill="currentColor"/><path d="M22 31c6-2 13 3 13 8" ${L}/>
  <path d="M18 43C12 44 11 49 11 53" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M4 60q5-6 9-1t9-1 9 1 9-1" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`);
