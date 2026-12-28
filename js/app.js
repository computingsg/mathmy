import { PARTS, UNITS } from './content/catalog.js';
import { PARTS as P5_PARTS, UNITS as P5_UNITS } from './content/p5/catalog.js';
import { PARTS as P6_PARTS, UNITS as P6_UNITS } from './content/p6/catalog.js';
import { PARTS as P3_PARTS, UNITS as P3_UNITS } from './content/p3/catalog.js';
import { PARTS as P1_PARTS, UNITS as P1_UNITS } from './content/p1/catalog.js';
import { PARTS as P2_PARTS, UNITS as P2_UNITS } from './content/p2/catalog.js';
import { TOPICS, loadTopic, isLoaded } from './content/load.js';
import { fmt } from './format.js';
// The ?v= makes returning visitors load a matching set of files. Change it everywhere (also in index.html) whenever one of these files changes.
import { renderQuestion } from './engine.js?v=20261229a';
import { getQ, topicScore, scoreLine, resetTopic, resetAll } from './store.js?v=20261229a';
import { t as tr, isMs, setLang, artLabel, translateCatalogs, translateTopic, isTranslated } from './i18n.js?v=20261229a';
import { sectionNav, clearSectionNav } from './lesson.js?v=20261229a';
import * as A from './art.js';
import { wau, bunga, canting } from './batik.js';
import { mountNumberNote } from './numbers.js?v=20261229a';
import { fitLabels } from './fit.js';
import { mountWide } from './wide.js?v=20261229c';

const main = document.getElementById('main');
fitLabels(main);
mountWide(main, tr);
const SITE = 'MY Maths Thinkers';

// Levels: #/ is the all-levels index; each level has its own home (#/p1 … #/p6). Topic links (#/t/id) work from anywhere.
// Routes keep the p1…p6 keys (and progress is stored by topic id), but every label says Year / Tahun.
const LEVELS = {
  p1: { key: 'p1', label: tr('Year 1'), home: '#/p1', parts: P1_PARTS, units: P1_UNITS },
  p2: { key: 'p2', label: tr('Year 2'), home: '#/p2', parts: P2_PARTS, units: P2_UNITS },
  p3: { key: 'p3', label: tr('Year 3'), home: '#/p3', parts: P3_PARTS, units: P3_UNITS },
  p4: { key: 'p4', label: tr('Year 4'), home: '#/p4', parts: PARTS, units: UNITS },
  p5: { key: 'p5', label: tr('Year 5'), home: '#/p5', parts: P5_PARTS, units: P5_UNITS },
  p6: { key: 'p6', label: tr('Year 6'), home: '#/p6', parts: P6_PARTS, units: P6_UNITS },
};
await translateCatalogs(Object.values(LEVELS)); // BM titles and blurbs, before anything copies them
const allTopics = Object.values(LEVELS).flatMap(L => L.units.flatMap(u => u.topics.map(t => ({ ...t, unit: u, level: L.key }))));
let current = LEVELS.p4;

// ---------- the static shell (index.html) ----------
function shell() {
  document.getElementById('brandLogo').innerHTML = artLabel(A.leoFace('happy'));
  document.querySelector('.skip').textContent = tr('Skip to content');
  document.querySelector('.brand').setAttribute('aria-label', tr('MY Maths Thinkers home'));
  document.querySelector('.brand-text small').textContent = tr('Year 1 to 6');
  const nav = document.querySelector('.topnav');
  nav.querySelector('a[href="#/"]').textContent = tr('Home');
  nav.querySelector('a[href="#/progress"]').textContent = tr('My Stars');
  nav.querySelector('a[href="#/about"]').textContent = tr('For Adults');
  // Language toggle: two buttons, the current language pressed. Choosing the other saves it and reloads.
  const box = document.createElement('span');
  box.className = 'lang-toggle';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', isMs ? 'Bahasa / Language' : 'Language / Bahasa');
  box.innerHTML = [['en', 'EN', 'English', 'en'], ['ms', 'BM', 'Bahasa Melayu', 'ms']].map(([code, short, name, lang]) => {
    const on = (code === 'ms') === isMs;
    return `<button type="button" lang="${lang}" data-lang="${code}" aria-pressed="${on}" aria-label="${name}" title="${name}">${short}</button>`;
  }).join('');
  box.addEventListener('click', e => {
    const b = e.target.closest('button[data-lang]');
    if (b && b.getAttribute('aria-pressed') !== 'true') setLang(b.dataset.lang);
  });
  nav.append(box);
  const foot = document.querySelector('.foot');
  foot.innerHTML = `<p>${tr('Free maths-thinking practice for Malaysian pupils from Year 1 to Year 6, built on KSSR. Questions and stories are set in Malaysia. Scene illustrations are AI-generated; Rimau and all maths diagrams are hand-drawn SVG.')}</p>
  <p>${tr('Adapted from {0} by ComputingSG · Progress is saved on this device only.', '<a href="https://computing.sg/mathsg/" rel="noopener">SG Maths Thinkers</a>')}</p>
  <p>${tr('Other countries: {0}', '<a href="https://computing.sg/aseanmath/">Maths Thinkers around ASEAN</a>')}</p>`;
}
shell();

function setLevel(L) {
  current = L;
  document.querySelector('.brand-text small').textContent = L ? L.label : tr('Year 1 to 6');
  document.body.dataset.level = L ? L.key : 'all';
}
const levelSwitch = () => `<nav class="level-switch" aria-label="${tr('Choose a year')}">${Object.values(LEVELS).map(L =>
  `<a href="${L.home}" data-level="${L.key}" class="${L === current ? 'on' : ''}" ${L === current ? 'aria-current="page"' : ''}>${L.label}</a>`).join('')}<a href="#/">${tr('All years')}</a></nav>`;
const starStr = n => `${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span>`;

let routeNo = 0;
async function route() {
  clearSectionNav();
  const no = ++routeNo;
  const hash = location.hash || '#/';
  const [, page, arg] = hash.split('/');
  main.removeAttribute('aria-busy');
  if (page === 't' && arg) {
    const m = allTopics.find(x => x.id === arg);
    if (m) setLevel(LEVELS[m.level]);
    if (TOPICS[arg] && !(isLoaded(arg) && isTranslated(arg))) {
      main.setAttribute('aria-busy', 'true');
      main.innerHTML = `<div class="card loading"><p>${tr('Loading…')}</p></div>`;
      const topic = loadTopic(arg);
      const arrived = await Promise.all([topic, translateTopic(arg, topic)]).then(() => true, () => false);
      if (no !== routeNo) return; // the reader has moved on
      main.removeAttribute('aria-busy');
      if (!arrived) return renderNotLoaded();
    }
    renderTopic(arg);
  }
  else if (page === 'progress') { setLevel(null); renderProgress(); }
  else if (page === 'about') { setLevel(null); renderAbout(); }
  else if (LEVELS[page]) { setLevel(LEVELS[page]); renderHome(); }
  else { setLevel(null); renderIndex(); }
  const here = page === 'progress' || page === 'about' ? '#/' + page : (page === 't' ? null : '#/');
  document.querySelectorAll('.topnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === here));
  main.focus({ preventScroll: true });
  if (!location.hash.includes('#q-')) window.scrollTo({ top: 0 });
}
window.addEventListener('hashchange', route);
function renderNotLoaded() {
  main.innerHTML = `<div class="card loading" role="alert" style="text-align:center"><p>${tr('This page did not load. Check the internet connection, then try again.')}</p><p><button type="button" class="btn">${tr('Try again')}</button></p></div>`;
  main.querySelector('button').addEventListener('click', () => location.reload());
}

const FEAT = { Life: '🌏', Story: '📜', Method: '🔧', Explore: '🔭', Challenge: '★' };
const FEAT_LABEL = { Life: tr('Maths in Life'), Story: tr('Maths Story'), Method: tr('Method'), Explore: tr('Investigation'), Challenge: tr('Challenge') };
// Year 1 pages say whether they are in the 2027 curriculum (kp in js/content/p1/catalog.js).
const kpTag = t => (t.kp ? ` <span class="kp ${t.kp}">${t.kp === 'core' ? 'KP2027' : tr('Extra challenge')}</span>` : '');
const unitKicker = u => u.kicker || tr('Unit {0}', u.id);
function topicLink(t) {
  const ready = !!TOPICS[t.id];
  const num = `<span class="num ${t.feature ? 'feat' : ''}" style="${t.feature ? `background:${t.unit.color}22;color:${t.unit.color}` : ''}">${t.feature ? (FEAT[t.n] || '★') : t.n}</span>`;
  if (!ready) return `<li><span class="soon">${num}<span>${t.title}</span><em>${tr('Coming soon')}</em></span></li>`;
  const sc = topicScore(TOPICS[t.id]);
  return `<li><a href="#/t/${t.id}">${num}<span>${t.title}${kpTag(t)}</span><span class="stars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</span></a></li>`;
}

// A feature page shows its kind in the kicker, so the heading drops a repeated "Maths Story:" prefix (English or BM).
const bareTitle = s => String(s).replace(/^(Maths Story|Maths in Life|Method|Investigation|Kisah Matematik|Matematik dalam Kehidupan|Kaedah|Penyiasatan): /, '');
const topicLabel = t => (t.feature ? (FEAT_LABEL[t.n] || t.n) + ': ' : tr('Topic {0}', t.n) + ': ') + bareTitle(t.title);
const btnAdults = (style = '') => `<a class="btn alt" href="#/about"${style ? ` style="${style}"` : ''}>${tr('For parents & teachers')}</a>`;

// The home page: a batik painting of the friends flying a wau bulan, then six batik cloths on a line, one for each year.
function renderIndex() {
  document.title = tr('MY Maths Thinkers · Year 1 to Year 6');
  const ready = Object.values(LEVELS).map(L => ({ L, topics: allTopics.filter(t => t.level === L.key && TOPICS[t.id]) }));
  const opts = L => ready.find(r => r.L === L).topics.map(t => `<option value="${t.id}">${unitKicker(t.unit) + ' · ' + topicLabel(t)}</option>`).join('');
  main.innerHTML = `
  <section class="sky">
    <img class="sky-pic" src="img/batik/home.webp" width="1600" height="800" alt="${tr('Aisyah, Wei Ming, Arjun and Dayang flying a big wau bulan kite over a padi field in Kelantan')}">
    <div class="sky-text">
      <h1>${tr('Let your thinking fly')}</h1>
      <p>${tr('Maths-thinking practice from <b>Year 1</b> to <b>Year 6</b>, set around Malaysia and built on KSSR. Pick any year, then jump straight to any topic: you do not have to begin at Topic 1.')}</p>
      <form class="picker" id="picker">
        <label>${tr('Year')} <select id="pkLevel">${Object.values(LEVELS).map(L => `<option value="${L.key}">${L.label}</option>`).join('')}</select></label>
        <label>${tr('Topic')} <select id="pkTopic">${opts(LEVELS.p1)}</select></label>
        <button class="btn" type="submit">${tr('Start here →')}</button>
      </form>
    </div>
  </section>
  <section class="yard">
    <h2>${tr('Choose a year')}</h2>
    <div class="cloths">${ready.map(({ L, topics }) => {
      const stars = topics.reduce((s, t) => s + topicScore(TOPICS[t.id]).stars, 0);
      return `<a class="cloth" data-level="${L.key}" href="${L.home}"><span class="cloth-tag"><b>${L.label}</b><span>${tr('{0} pages', topics.length)}</span><span>${stars}/${topics.length * 3} ★</span></span></a>`;
    }).join('')}</div>
    <p class="yard-more">${btnAdults()}</p>
  </section>`;
  const lv = main.querySelector('#pkLevel'), tp = main.querySelector('#pkTopic');
  lv.addEventListener('change', () => { tp.innerHTML = opts(LEVELS[lv.value]); });
  main.querySelector('#picker').addEventListener('submit', e => { e.preventDefault(); if (tp.value) location.hash = '#/t/' + tp.value; });
}

// Level home heroes. img: an AI scene of the four friends in a Malaysian place (the SVG mascot is floated on top).
const HEROES = {
  p1: { h: ["Hello, I'm ", 'Rimau!'], p: 'Year 1 is here! Rimau the tiger cub brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around Malaysia.',
    img: { src: 'img/p1/hero.webp', h: 675, alt: 'Aisyah, Wei Ming, Arjun and Dayang playing congkak on a mat in the shady yard of a wooden kampung house' } },
  p2: { h: ["Let's think with ", 'Rimau!'], p: 'Year 2 is here! Rimau the tiger cub brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around Malaysia.',
    img: { src: 'img/p2/hero.webp', h: 675, alt: 'Aisyah, Wei Ming, Arjun and Dayang arranging colourful kuih into a pattern on a tray at a pasar malam stall' } },
  p3: { h: ['Puzzle time with ', 'Rimau!'], p: 'Year 3 is here! Rimau the tiger cub brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around Malaysia.',
    img: { src: 'img/p3/hero.webp', h: 675, alt: 'Aisyah, Wei Ming, Arjun and Dayang measuring the riverside promenade with a measuring tape at the Kuching Waterfront' } },
  p4: { h: ['Think like a ', 'maths detective!'], p: 'Join Rimau the tiger cub and friends for Year 4 puzzles set around Malaysia: the mamak stall, the LRT, the pasar malam and more.',
    img: { src: 'img/p4/hero.webp', h: 675, alt: 'Aisyah, Wei Ming, Arjun and Dayang solving a shape puzzle on a picnic mat in KLCC Park, with the Petronas Twin Towers behind' } },
  p5: { h: ['Level up your ', 'maths thinking!'], p: 'Year 5 is here! Rimau the tiger cub is back with new puzzles about factors, areas, journeys, clever counting and more, all set around Malaysia.',
    img: { src: 'img/p5/hero.webp', h: 675, alt: 'Aisyah, Wei Ming, Arjun and Dayang planning a route on a grid map in the red Dutch Square in Melaka, with decorated trishaws nearby' } },
  p6: { h: ['Ready for the ', 'big leagues?'], p: 'Year 6 is here! Rimau the tiger cub brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around Malaysia.',
    img: { src: 'img/p6/hero.webp', h: 675, alt: 'Aisyah, Wei Ming, Arjun and Dayang measuring the angle up to Mount Kinabalu with a big protractor on a hillside in Kundasang' } },
};
function renderHome() {
  const L = current, H = HEROES[L.key];
  document.title = `${SITE} · ${L.label}`;
  const first = allTopics.find(t => t.level === L.key && TOPICS[t.id]);
  const rimau = `<div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Rimau the tiger cub'))}</div>`;
  const art = `<div class="hero-art hero-photo"><img src="${H.img.src}" width="1200" height="${H.img.h}" alt="${tr(H.img.alt)}">${rimau}</div>`;
  const hero = `
  <section class="hero">
    <div>
      <h1>${tr(H.h[0])}<span>${tr(H.h[1])}</span></h1>
      <p>${tr(H.p)} ${tr('Check your answers straight away, get hints, and see worked solutions.')}</p>
      ${first ? `<a class="btn sun" href="#/t/${first.id}">${tr('Start with Topic {0} →', first.feature ? 1 : first.n)}</a>` : ''}
      ${btnAdults()}
    </div>
    ${art}
  </section>`;
  const kpNote = L.key === 'p1' ? `<p class="kp-note">${tr('<b>New in 2027:</b> pages marked {0} practise the new Year 1 curriculum. Pages marked {1} go further, for pupils who want more. The eight <b>Everyday Maths</b> pages at the end were written for it.', kpTag({ kp: 'core' }), kpTag({ kp: 'extra' }))}</p>` : '';
  main.innerHTML = `${levelSwitch()}${hero}${kpNote}
  ${L.parts.map(p => `
    <div class="part-head"><span class="tag">${p.tag || tr('Part {0}', p.id)}</span><div><h2>${p.title}</h2><p>${p.blurb}</p></div></div>
    <div class="units">${L.units.filter(u => u.part === p.id).map(u => `
      <section class="unit">
        <div class="unit-top" style="background:${u.color}">${A.UNIT_ICONS[u.icon]()}<div><small>${unitKicker(u)}</small><h3>${u.title}</h3></div></div>
        <ol>${u.topics.map(t => topicLink({ ...t, unit: u })).join('')}</ol>
      </section>`).join('')}</div>`).join('')}`;
}

const WHO = {
  leo: m => artLabel(A.leoFace(m || 'teach')),
  weiming: m => A.kidFace('weiming', m), aisyah: m => A.kidFace('aisyah', m),
  arjun: m => A.kidFace('arjun', m), chloe: m => A.kidFace('chloe', m),
};

function renderTopic(id) {
  const t = TOPICS[id];
  const meta = allTopics.find(x => x.id === id);
  if (!t || !meta) { main.innerHTML = `<div class="card"><h2>${tr("That page isn't ready yet")}</h2><p><a href="#/">${tr('Back to all years')}</a></p></div>`; return; }
  document.title = `${meta.title} · ${SITE}`;
  const u = meta.unit;
  const ready = allTopics.filter(x => x.level === meta.level && TOPICS[x.id]);
  const i = ready.findIndex(x => x.id === id);
  const prev = ready[i - 1], next = ready[i + 1];
  const label = meta.feature ? (FEAT_LABEL[meta.n] || tr('Challenge')) : tr('Topic {0}', meta.n);

  main.innerHTML = `
  <div class="crumbs"><a href="${LEVELS[meta.level].home}">${LEVELS[meta.level].label}</a> › ${unitKicker(u)}: ${u.title}</div>
  <section class="topic-hero">
    <div>
      <div class="kicker">${label}${kpTag(meta)}</div>
      <h1>${bareTitle(t.title || meta.title)}</h1>
      <p>${fmt(t.intro)}</p>
      <div class="chips">${(t.skills || []).map(s => `<span class="chip">${s}</span>`).join('')}</div>
    </div>
    <div class="art${t.img ? ' photo' : ''}">${t.img ? pic(t.img) : t.art ? t.art() : ''}</div>
  </section>

  <section class="section" id="explore">
    <div class="section-title"><div class="ico">${wau()}</div><h2>${t.explore.title || tr("Let's Explore")}</h2></div>
    <div class="card"><div class="story">
      <div><p style="margin-top:0">${fmt(t.explore.setup)}</p>${t.explore.img && t.explore.art ? `<div class="art-inline setup-art">${t.explore.art()}</div>` : ''}<div class="steps" id="steps"></div>
        <div class="step-controls"><button class="btn sun" id="nextStep">${tr('Next step ▶')}</button><button class="btn alt small" id="allSteps">${tr('Show all')}</button><span class="step-count" id="stepCount"></span></div></div>
      <div class="art${t.explore.img ? ' photo' : ''}">${t.explore.img ? pic(t.explore.img) : t.explore.art ? t.explore.art() : ''}</div>
    </div></div>
  </section>

  <section class="section" id="keys">
    <div class="section-title"><div class="ico">${bunga()}</div><h2>${tr('Remember')}</h2></div>
    <div class="keys">${t.keys.map(k => `<div class="key"><h4>${k.title}</h4><p>${fmt(k.text)}</p></div>`).join('')}</div>
  </section>

  <section class="section" id="practice">
    <div class="section-title"><div class="ico">${canting()}</div><h2>${tr('Practise')}</h2></div>
    <div class="card score-card" id="score" style="margin-bottom:18px"></div>
    <div class="qlist" id="qlist"></div>
  </section>

  ${t.adult ? `<details class="adult card"><summary>${tr('Notes for parents & teachers')}</summary><div>${fmt(t.adult)}</div></details>` : ''}

  <div class="navrow">
    ${prev ? `<a class="btn alt" href="#/t/${prev.id}">← ${prev.feature ? prev.title : tr('Topic {0}', prev.n)}</a>` : '<span></span>'}
    ${next ? `<a class="btn" href="#/t/${next.id}">${next.feature ? next.title : tr('Topic {0}: {1}', next.n, next.title)} →</a>` : `<a class="btn" href="${LEVELS[meta.level].home}">${tr('Back to all topics')}</a>`}
  </div>`;

  // explore steps
  const stepsEl = main.querySelector('#steps');
  let shown = 0;
  const steps = t.explore.steps;
  const addStep = () => {
    if (shown >= steps.length) return;
    const s = steps[shown++];
    const who = WHO[s.who] ? WHO[s.who](s.mood) : '';
    stepsEl.insertAdjacentHTML('beforeend', `<div class="step"><div class="who">${who}</div><div class="bubble">${fmt(s.text)}${s.art ? `<div class="art-inline">${s.art()}</div>` : ''}</div></div>`);
    main.querySelector('#stepCount').textContent = tr('Step {0} of {1}', shown, steps.length);
    if (shown >= steps.length) { main.querySelector('#nextStep').disabled = true; main.querySelector('#nextStep').textContent = tr('All done ✓'); main.querySelector('#allSteps').style.display = 'none'; }
  };
  addStep();
  main.querySelector('#nextStep').addEventListener('click', addStep);
  main.querySelector('#allSteps').addEventListener('click', () => { while (shown < steps.length) addStep(); });

  // practice
  const ql = main.querySelector('#qlist');
  const update = () => {
    const sc = topicScore(t);
    main.querySelector('#score').innerHTML = `<div class="bigstars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</div>
      <div style="flex:1;min-width:200px"><b>${tr('{0} of {1} questions solved', sc.done, sc.total)}</b><div>${scoreLine(sc)}</div><div class="meter" style="margin-top:6px"><i style="width:${sc.total ? Math.round(100 * sc.done / sc.total) : 0}%"></i></div>
      <small style="color:var(--ink-soft)">${tr('Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.')}</small></div>
      <button class="btn alt small" id="resetT">${tr('Start again')}</button>`;
    main.querySelector('#resetT').onclick = () => { if (confirm(tr('Clear your answers for this topic?'))) { resetTopic(t.id); renderTopic(id); } };
  };
  t.practice.forEach((q, k) => ql.append(renderQuestion(q, k + 1, t.id, update)));
  mountNumberNote(main, tr);
  update();
  sectionNav(main, [
    { label: tr('Example'), el: main.querySelector('#explore') },
    { label: tr('Key idea'), el: main.querySelector('#keys') },
    { el: main.querySelector('#practice') },
  ], el => !['first', 'later', 'proof'].includes(getQ(t.id, el.id.slice(2))?.status));
}

// AI illustration: { src, alt, w, h }
const pic = p => `<img src="${p.src}" alt="${p.alt}" width="${p.w || 1200}" height="${p.h || 676}" loading="lazy" decoding="async">`;

function renderProgress() {
  document.title = tr('My Stars · MY Maths Thinkers');
  const rows = Object.values(LEVELS).map(L => {
    const ts = allTopics.filter(t => t.level === L.key && TOPICS[t.id]);
    if (!ts.length) return '';
    return `<tr class="lvl-row"><th colspan="3" style="text-align:left">${L.label}</th></tr>` + ts.map(t => {
      const sc = topicScore(TOPICS[t.id]);
      return `<tr><td style="text-align:left"><a href="#/t/${t.id}">${t.feature ? t.title : tr('Topic {0}: {1}', t.n, t.title)}</a></td><td>${sc.done}/${sc.total}${sc.done ? `<br><small>${tr('{0} on your own', sc.independent)}</small>` : ''}</td><td style="color:#c07a00;font-size:22px;white-space:nowrap" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</td></tr>`;
    }).join('');
  }).join('');
  const total = allTopics.filter(t => TOPICS[t.id]).reduce((a, t) => a + topicScore(TOPICS[t.id]).stars, 0);
  const big = `<b style="font-size:26px;color:var(--lv)">${total}</b>`;
  main.innerHTML = `<div class="card" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
    <div style="width:120px">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Rimau the tiger cub'))}</div>
    <div><h1 style="margin:0">${tr('My Stars')}</h1><p style="margin:0">${tr(total === 1 ? 'You have collected {0} star so far. Keep going!' : 'You have collected {0} stars so far. Keep going!', big)}</p><p style="margin:6px 0 0"><small>${tr("This is the work saved in this browser. If several children share this device, their work is mixed together here, so please don't use the stars as a report of what one child can do.")}</small></p></div></div>
    <div class="card" style="margin-top:18px;overflow-x:auto"><table class="tbl" style="width:100%"><thead><tr><th style="text-align:left">${tr('Topic')}</th><th>${tr('Solved')}</th><th>${tr('Stars')}</th></tr></thead><tbody>${rows}</tbody></table>
    <p><button class="btn alt small" id="resetAll">${tr('Clear all my progress')}</button></p></div>`;
  main.querySelector('#resetAll').onclick = () => { if (confirm(tr('Clear ALL progress on this device?'))) { resetAll(); renderProgress(); } };
}

// ---------- For parents & teachers (English and BM versions) ----------
const STAR_LINK = 'https://www.thestar.com.my/news/nation/2026/09/09/academics-urge-mathematics-reforms-to-improve-pisa-literacy';
const KSSR_DOC = 'https://github.com/computingsg/mathmy/blob/main/docs/KSSR-ALIGNMENT.md';
const ORIGINAL = 'https://computing.sg/mathsg/';
const LICENCE = 'https://creativecommons.org/licenses/by-nc-sa/4.0/';
const ISSUES = 'https://github.com/computingsg/mathmy/issues';
const ABOUT_EN = `
  <h1>For parents &amp; teachers</h1>
  <p><b>MY Maths Thinkers</b> is free, interactive maths-thinking practice for pupils from <b>Year 1</b> to <b>Year 6</b> in Malaysia. It is in English, with a <b>Bahasa Melayu</b> version of every page: press <b>BM</b> at the top. Questions and stories are set in everyday Malaysian life, from the mamak stall and the pasar malam to Hari Raya open houses, Gawai, Kaamatan, the LRT and the kampung. Pupils meet Rimau the tiger cub and four friends: Aisyah, Wei Ming, Arjun and Dayang.</p>
  <h3>Why this site</h3>
  <p>Malaysia scored <b>397</b> in mathematics in PISA 2025, <b>11 points</b> lower than in the previous round. Academics have urged reforms so that pupils grasp <b>"the why behind the how"</b>, with strong foundations, such as fractions, built in the early primary years (<a href="${STAR_LINK}" rel="noopener">The Star, 9 September 2026</a>). These pages are <b>KBAT</b> (higher-order thinking) problem solving designed to build exactly that understanding: children reason, draw a bar model, make a guess and test it, work backwards and explain, instead of memorising steps.</p>
  <h3>How it works</h3>
  <ul>
    <li><b>Let's Explore</b>: a short worked example, revealed one step at a time, so children think before they see the next step.</li>
    <li><b>Remember</b>: the key ideas in a few sentences.</li>
    <li><b>Practise</b>: questions marked Warm-up, Practice or Challenge. A wrong first try gives a <i>hint</i>; a second, different wrong try shows the <i>worked solution</i>, and the child can try again. Children can also press "Show me how" at any time.</li>
    <li><b>Stars</b>: earned per topic for solved questions (★★★ for 90% or more, with first tries counting most). Opening a solution earns no star, and a question solved after a hint or a solution is counted separately as "with help". Stars are encouragement, not an assessment: to check understanding, ask your child to explain an answer or solve a similar question with new numbers. Progress is stored only in this browser, so nothing is sent anywhere, and children who share a device share one record.</li>
  </ul>
  <h3>KSSR alignment</h3>
  <p>The topics are built on <b>KSSR Mathematics</b> (Kurikulum Standard Sekolah Rendah, Semakan 2017) for Years 1 to 6: whole numbers and operations; fractions, decimals and percentages; money; time; measurement; space; coordinates, ratio and proportion; and data handling. From 2027, Year 1 follows the new <b>Kurikulum Persekolahan 2027 (KP2027)</b> (numbers to 100, adding and subtracting within 30, money, shapes, time and pictographs), while Years 2 to 6 keep KSSR. Each Year 1 page is marked <b>KP2027</b> or <b>Extra challenge</b> to show which ones fit.</p>
  <p>Many pages are <b>enrichment (KBAT)</b>: they use the year's content in non-routine problems. Some go <b>beyond primary KSSR</b> on purpose for curious pupils, for example recurring decimals, negative numbers (Form 1), the volume of cylinders and cones, arrangements, the pigeonhole principle and clock-hand problems. Each topic has a "Notes for parents &amp; teachers" box saying where it fits in KSSR, common mistakes and a tip. The full topic-by-topic map is in <a href="${KSSR_DOC}" rel="noopener">docs/KSSR-ALIGNMENT.md</a>.</p>
  <h3>Typing answers</h3>
  <p>Answer boxes accept whole numbers, decimals (<code>0.625</code>), fractions (<code>7/4</code>), mixed numbers (<code>1 3/4</code>) and negative numbers (<code>-5</code>). Whole numbers are typed with digits only: <code>20000</code>, not <code>20,000</code>, <code>20.000</code> or <code>20 000</code>. A decimal can have a point or a comma (<code>0.5</code> or <code>0,5</code>). Fractions must be in their <b>simplest form</b>: an equal but unsimplified fraction such as <code>10/24</code> gets a gentle "simplify it" nudge. You can leave the unit out. If your child types one, in English or in BM, it must fit the question, so <code>80 kg</code> is not accepted for a length in centimetres. Money can be typed either way: <code>50 sen</code> and <code>RM0.50</code> are the same amount.</p>
  <h3>Credits and licence</h3>
  <p>MY Maths Thinkers is adapted from <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> by ComputingSG, a Singapore site for Primary 1 to Secondary 1. Its Primary 1 to 6 pages were localised for Malaysia and translated into Bahasa Melayu. Each level's topic sequence follows the contents list of a maths-thinking workbook; no text or images from those books are reproduced. The <b>scene illustrations are AI-generated</b>; Rimau the tiger cub and all maths diagrams are hand-coded SVG, and every diagram is drawn to match the numbers in its question. Content and illustrations are shared under <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>; the code is MIT.</p>
  <p class="note">Spotted a mistake or have an idea? Let us know via the <a href="${ISSUES}" rel="noopener">GitHub project page</a>.</p>`;
const ABOUT_MS = `
  <h1>Untuk ibu bapa &amp; guru</h1>
  <p><b>MY Maths Thinkers</b> ialah latihan pemikiran matematik interaktif yang percuma untuk murid <b>Tahun 1</b> hingga <b>Tahun 6</b> di Malaysia. Laman ini dalam bahasa Inggeris, dengan versi <b>Bahasa Melayu</b> bagi setiap halaman: tekan <b>BM</b> atau <b>EN</b> di bahagian atas. Soalan dan cerita berlatarkan kehidupan seharian di Malaysia, dari kedai mamak dan pasar malam hingga rumah terbuka Hari Raya, Gawai, Kaamatan, LRT dan kampung. Murid akan bertemu Rimau si anak harimau dan empat orang kawannya: Aisyah, Wei Ming, Arjun dan Dayang.</p>
  <h3>Mengapa laman ini</h3>
  <p>Malaysia mendapat skor <b>397</b> bagi matematik dalam PISA 2025, <b>11 mata</b> lebih rendah berbanding pusingan sebelumnya. Ahli akademik menggesa pembaharuan supaya murid memahami <b>"sebab di sebalik cara"</b> (<i>the why behind the how</i>), dengan asas yang kukuh, seperti pecahan, dibina pada tahun-tahun awal sekolah rendah (<a href="${STAR_LINK}" rel="noopener">The Star, 9 September 2026</a>). Halaman-halaman ini ialah penyelesaian masalah <b>KBAT</b> (kemahiran berfikir aras tinggi) yang direka untuk membina kefahaman itu: murid menaakul, melukis model bar, membuat andaian lalu mengujinya, bekerja ke belakang dan menerangkan pemikiran mereka, bukan sekadar menghafal langkah.</p>
  <h3>Cara laman ini berfungsi</h3>
  <ul>
    <li><b>Jom Teroka</b>: satu contoh lengkap yang dibuka selangkah demi selangkah, supaya murid berfikir dahulu sebelum melihat langkah seterusnya.</li>
    <li><b>Ingat</b>: idea-idea utama dalam beberapa ayat.</li>
    <li><b>Latihan</b>: soalan bertanda Pemanas Badan, Latihan atau Cabaran. Jawapan salah kali pertama memberi <i>petunjuk</i>; jawapan salah kali kedua yang berbeza menunjukkan <i>penyelesaian</i>, dan murid boleh mencuba lagi. Murid juga boleh menekan "Tunjukkan caranya" pada bila-bila masa.</li>
    <li><b>Bintang</b>: diperoleh bagi setiap topik untuk soalan yang diselesaikan (★★★ untuk 90% atau lebih, dan jawapan betul pada cubaan pertama paling banyak markahnya). Membuka penyelesaian tidak memberi bintang, dan soalan yang diselesaikan selepas petunjuk atau penyelesaian dikira berasingan sebagai "dengan bantuan". Bintang ialah galakan, bukan penilaian: untuk menyemak kefahaman, minta anak anda menerangkan jawapannya atau menyelesaikan soalan serupa dengan nombor baharu. Kemajuan disimpan dalam pelayar ini sahaja, jadi tiada apa-apa yang dihantar ke mana-mana, dan kanak-kanak yang berkongsi peranti berkongsi satu rekod.</li>
  </ul>
  <h3>Penjajaran dengan KSSR</h3>
  <p>Topik-topik dibina berasaskan <b>KSSR Matematik</b> (Kurikulum Standard Sekolah Rendah, Semakan 2017) bagi Tahun 1 hingga 6: nombor bulat dan operasi; pecahan, perpuluhan dan peratus; wang; masa dan waktu; ukuran; ruang; koordinat, nisbah dan kadaran; serta pengurusan data. Mulai 2027, Tahun 1 mengikut <b>Kurikulum Persekolahan 2027 (KP2027)</b> yang baharu (nombor hingga 100, tambah dan tolak dalam lingkungan 30, wang, bentuk, masa dan piktograf), manakala Tahun 2 hingga 6 kekal dengan KSSR. Setiap halaman Tahun 1 ditanda <b>KP2027</b> atau <b>Cabaran tambahan</b> untuk menunjukkan halaman yang sesuai.</p>
  <p>Banyak halaman ialah <b>pengayaan (KBAT)</b>: kandungan tahun itu digunakan dalam masalah bukan rutin. Ada juga yang sengaja pergi <b>melangkaui KSSR sekolah rendah</b> untuk murid yang ingin tahu, contohnya perpuluhan berulang, nombor negatif (Tingkatan 1), isi padu silinder dan kon, susunan, prinsip sarang merpati dan masalah jarum jam. Setiap topik mempunyai kotak "Nota untuk ibu bapa &amp; guru" yang menyatakan kedudukannya dalam KSSR, kesilapan lazim dan satu tip. Peta lengkap bagi setiap topik terdapat dalam <a href="${KSSR_DOC}" rel="noopener">docs/KSSR-ALIGNMENT.md</a>.</p>
  <h3>Menaip jawapan</h3>
  <p>Kotak jawapan menerima nombor bulat, perpuluhan (<code>0.625</code>), pecahan (<code>7/4</code>), nombor bercampur (<code>1 3/4</code>) dan nombor negatif (<code>-5</code>). Nombor bulat ditaip dengan digit sahaja: <code>20000</code>, bukan <code>20,000</code>, <code>20.000</code> atau <code>20 000</code>. Perpuluhan boleh menggunakan titik atau koma (<code>0.5</code> atau <code>0,5</code>). Pecahan mesti dalam <b>bentuk termudah</b>: pecahan yang sama nilai tetapi belum dipermudahkan, seperti <code>10/24</code>, akan mendapat peringatan lembut untuk mempermudahkannya. Unit tidak perlu ditaip. Jika anak anda menaip unit, dalam bahasa Inggeris atau BM, unit itu mesti sesuai dengan soalan, jadi <code>80 kg</code> tidak diterima bagi panjang dalam sentimeter. Wang boleh ditaip dengan dua cara: <code>50 sen</code> dan <code>RM0.50</code> ialah jumlah yang sama.</p>
  <h3>Penghargaan dan lesen</h3>
  <p>MY Maths Thinkers diadaptasi daripada <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> oleh ComputingSG, sebuah laman Singapura untuk Darjah 1 hingga Menengah 1. Halaman Darjah 1 hingga 6 laman itu telah disesuaikan untuk Malaysia dan diterjemahkan ke dalam Bahasa Melayu. Urutan topik bagi setiap tahun mengikut senarai kandungan sebuah buku kerja pemikiran matematik; tiada teks atau gambar daripada buku-buku itu disalin. <b>Ilustrasi pemandangan dijana oleh AI</b>; Rimau si anak harimau dan semua rajah matematik dilukis dengan kod SVG, dan setiap rajah dilukis mengikut nombor dalam soalannya. Kandungan dan ilustrasi dikongsi di bawah lesen <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>; kodnya di bawah lesen MIT.</p>
  <p class="note">Terjumpa kesilapan atau ada cadangan? Beritahu kami melalui <a href="${ISSUES}" rel="noopener">halaman projek GitHub</a>.</p>`;
function renderAbout() {
  document.title = tr('For Parents & Teachers · MY Maths Thinkers');
  main.innerHTML = `<div class="card about" lang="${isMs ? 'ms' : 'en-MY'}">${isMs ? ABOUT_MS : ABOUT_EN}</div>`;
}

route();
