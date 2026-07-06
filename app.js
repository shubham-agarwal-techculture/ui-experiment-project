/* ═══════════════════════════════════════════════════════════
   THE TESSELLARIUM — stochastic behaviour engine
   Nothing here is deterministic on purpose.
   ═══════════════════════════════════════════════════════════ */
'use strict';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const rnd = (n) => Math.floor(Math.random() * n);
const pick = (arr) => arr[rnd(arr.length)];
const chance = (p) => Math.random() < p;
const shuffle = (arr) => arr.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);

const GLYPHS = ['g-nest', 'g-draw', 'g-knot', 'g-star', 'g-fan', 'g-cube', 'g-wave', 'g-cross', 'g-wedge', 'g-bind', 'g-ladder', 'g-doubt'];
const THEMES = ['retro', 'acid', 'zellige', 'mono'];
// the dial label never describes what the dial does
const DIAL_LIES = ['volume', 'humidity', 'trust', 'gravity', 'tuesday', 'salt', 'regret', 'altitude'];

const RUNE_ALPHABET = '⟁◍⌘✶◬⦿ǂ⟟᚛᚜ᚠᚱᚴᛃᛟᛝ𐡀𐡄𐡊∴∷⋮⁂';
const toRunes = (text) => [...text].map(ch => ch === ' ' ? ' · ' : RUNE_ALPHABET[ch.charCodeAt(0) % RUNE_ALPHABET.length]).join('');

function glyphSVG(id, cls = 'glyph') {
  return `<svg class="${cls}"><use href="#${id}"/></svg>`;
}

/* ── toasts: the bureau's only feedback channel, mostly lies ── */
const TOAST_POOL = [
  'your click has been archived under M for maybe',
  'the lattice noticed that. it is deciding how to feel',
  'action deferred to the previous visitor',
  'a hexagon somewhere has been notified',
  'receipt issued. receipt immediately tessellated',
  'that was almost the correct gesture',
  'the knot tightened by 3%',
  'nothing happened, ceremonially',
  'your cursor position has been embroidered',
  'the bureau thanks you and also does not',
];
function toast(msg) {
  const rail = $('#toastRail');
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg ?? pick(TOAST_POOL);
  rail.appendChild(t);
  setTimeout(() => t.remove(), 4600);
}

/* ── theme dial: rotates through palettes, never says so ── */
let dialTurns = 0;
$('#themeDial').addEventListener('click', () => {
  dialTurns++;
  $('#themeDial').style.transform = `rotate(${dialTurns * 137}deg)`;
  // sometimes the dial simply refuses
  if (chance(0.2)) { toast('the dial is resting. try again, or don\u2019t'); return; }
  const current = document.documentElement.dataset.theme;
  const next = pick(THEMES.filter(t => t !== current));
  document.documentElement.dataset.theme = next;
  $('#dialLabel').textContent = pick(DIAL_LIES);
  toast(`atmosphere re-tiled. previous atmosphere owed you nothing`);
});

/* ── the veil: asks you not to click, opens only on click ── */
$('#veil').addEventListener('click', () => {
  $('#veil').classList.add('gone');
  toast('you clicked. it found you. welcome');
}, { once: true });

/* ── rune marquee content ── */
$('#runeTrack').textContent =
  ('  ' + toRunes('the tessellarium accepts no responsibility for pattern-induced longing') + '  ')
    .repeat(4);

/* ── glyph nav: icons with lying tooltips and shuffled targets ── */
const NAV_LIES = ['open settings', 'mute the sea', 'download yesterday', 'contact a hexagon', 'undo birth', 'print this smell'];
const SECTIONS = ['#sec-hero', '#sec-wares', '#sec-creed', '#sec-ledger'];
function buildNav() {
  const nav = $('#glyphNav');
  nav.innerHTML = '';
  shuffle(GLYPHS).slice(0, 5).forEach(g => {
    const b = document.createElement('button');
    b.className = 'navrune';
    b.title = pick(NAV_LIES);
    b.innerHTML = glyphSVG(g);
    b.addEventListener('click', () => {
      // stochastic routing: usually scrolls somewhere, occasionally does worse
      const roll = Math.random();
      if (roll < 0.55) {
        $(pick(SECTIONS)).scrollIntoView({ behavior: pick(['smooth', 'auto', 'instant']) });
        toast('you have been relocated. destinations are assigned, not chosen');
      } else if (roll < 0.7) {
        openModal(pick(['modal-login', 'modal-signup', 'modal-oracle']));
      } else if (roll < 0.85) {
        buildNav(); // the nav rebuilds itself and remembers nothing
        toast('the navigation has molted');
      } else {
        document.body.classList.toggle('tilted');
        toast('the building has settled slightly');
      }
    });
    nav.appendChild(b);
  });
}
buildNav();

/* ── site mark: not a home button, as promised ── */
$('#siteMark').addEventListener('click', () => {
  if (chance(0.5)) {
    document.body.classList.toggle('mirrored');
    toast('the premises have been reflected for cleaning');
  } else {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    toast('home is at the bottom. it always was');
  }
});

/* ── hero: tile-word letters, drifting sigils, whisper-entry ── */
(function heroInit() {
  const word = $('#tileWord');
  word.innerHTML = [...word.textContent].map(ch =>
    `<span style="--tilt:${rnd(50) - 25}deg">${ch}</span>`).join('');

  const field = $('#heroSigils');
  for (let i = 0; i < 14; i++) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('class', 'drift');
    s.innerHTML = `<use href="#${pick(GLYPHS)}"/>`;
    const size = 24 + rnd(56);
    s.style.width = s.style.height = size + 'px';
    s.style.left = rnd(100) + '%';
    s.style.animationDuration = (14 + rnd(26)) + 's';
    s.style.animationDelay = -rnd(30) + 's';
    field.appendChild(s);
  }

  $('#enterControl').addEventListener('click', () => {
    // "entering" enrolls you in a rite you did not pick
    openModal(chance(0.5) ? 'modal-login' : 'modal-signup');
  });

  // the big fake button, and all ornaments like it
  $$('[data-ornament]').forEach(el => el.addEventListener('click', () =>
    toast('that is ornament. ornament is load-bearing but not interactive')));
})();

/* ── wares: departments injected in random order at random prices ── */
const WARES = [
  { g: 'g-nest', name: 'DEPT. OF HEXAGONS', desc: 'Six-sided certainties, slightly used. Each cell contains the echo of the cell beside it.' },
  { g: 'g-fan', name: 'SCALLOP ARCHIVE', desc: 'Fish-scale awnings for buildings that do not exist yet and never will, in four sunset colours.' },
  { g: 'g-cube', name: 'TUMBLING BLOCK EXCHANGE', desc: 'Isometric cubes that face three ways at once. Do not ask which face is the floor.' },
  { g: 'g-star', name: 'ZELLIGE ORACLE ANNEX', desc: 'Eight-pointed stars, hand-cut, cobalt and ochre. They radiate outward toward a center that files complaints.' },
  { g: 'g-wave', name: 'BUREAU OF CURRENTS', desc: 'Striped waves in colours that hum audibly. Prolonged viewing may reorder your weekdays.' },
  { g: 'g-bind', name: 'THE KNOTTING FLOOR', desc: 'Interlace woven over-under-over. Guaranteed to have no beginning; ends sold separately.' },
  { g: 'g-cross', name: 'STAR-AND-CROSS CUSTOMS', desc: 'Where crosses become stars at the border. Declare all symmetry upon entry.' },
  { g: 'g-wedge', name: 'TRIANGLE SURPLUS', desc: 'Assorted shards from mosaics that resolved their differences. Sharp edges guaranteed inward.' },
];
function buildWares() {
  const grid = $('#wareGrid');
  grid.innerHTML = '';
  shuffle(WARES).forEach(w => {
    const card = document.createElement('article');
    card.className = 'ware';
    card.innerHTML = `
      <div class="ware-band"></div>
      ${glyphSVG(w.g, 'glyph glyph-lg')}
      <h3>${w.name}</h3>
      <p>${w.desc}</p>
      <span class="ware-price">ᚴᛟ ${rnd(900) + 11}.${rnd(9)}${rnd(9)}</span>`;
    card.addEventListener('click', (e) => {
      if (e.target.closest('.ware-price')) return; // if you managed to catch it, it costs nothing
      const roll = Math.random();
      if (roll < 0.4) toast(`${w.name.toLowerCase()} has added YOU to its cart`);
      else if (roll < 0.65) { card.style.transform = `rotate(${rnd(360)}deg)`; toast('the department has turned to face the wall'); }
      else if (roll < 0.85) openModal('modal-oracle');
      else { buildWares(); toast('all departments have exchanged premises'); }
    });
    grid.appendChild(card);
  });
}
buildWares();

/* ── modal machinery ── */
const veilEl = $('#modalVeil');
function openModal(id) {
  $$('.modal').forEach(m => m.hidden = true);
  veilEl.hidden = false;
  $('#' + id).hidden = false;
  if (id === 'modal-oracle') speakOracle();
  if (id === 'modal-signup') startBinding();
  if (id === 'modal-login') startRite();
}
function closeModal() { veilEl.hidden = true; toast(pick(['the door forgives you', 'exit noted in the ledger', 'you may leave; leaving is also woven'])); }
$$('.modal-close').forEach(x => x.addEventListener('click', closeModal));
veilEl.addEventListener('click', (e) => {
  // clicking the backdrop only sometimes closes; sometimes it swaps the rite
  if (e.target !== veilEl) return;
  if (chance(0.7)) closeModal();
  else {
    const open = $$('.modal').find(m => !m.hidden);
    const others = ['modal-login', 'modal-signup', 'modal-oracle'].filter(i => i !== open?.id);
    openModal(pick(others));
    toast('the backdrop redirected you. backdrops have opinions');
  }
});

/* ── RITE OF RETURN (login) ── */
const SIGIL_TITLES = ['definitely this one', 'not this one', 'this one is decorative', 'the correct one', 'a trap', 'your mother\u2019s favourite'];
let trace = [];
function startRite() {
  trace = [];
  $('#loginName').value = '';
  $('#mirrorText').textContent = '—';
  $('#sigilTrace').textContent = '';
  const pad = $('#sigilPad');
  pad.innerHTML = '';
  shuffle(GLYPHS).slice(0, 8).forEach(g => {
    const b = document.createElement('button');
    b.type = 'button';
    b.title = pick(SIGIL_TITLES);
    b.innerHTML = glyphSVG(g);
    b.addEventListener('click', () => {
      // sometimes your touch lands on a neighbouring sigil instead
      let landed = b;
      if (chance(0.25)) {
        const sibs = $$('button', pad);
        landed = pick(sibs);
        toast('your touch slid along the glaze');
      }
      landed.classList.toggle('lit');
      trace.push(g);
      $('#sigilTrace').textContent = toRunes(trace.join(''))
        .slice(0, 40);
    });
    pad.appendChild(b);
  });
}
$('#loginName').addEventListener('input', (e) => {
  $('#mirrorText').textContent = [...e.target.value].reverse().join('') || '—';
});
$('#loginCommit').addEventListener('click', () => {
  const verdicts = [
    'the knot recognises you from a dream it has not had yet. ENTRY: pending',
    'your trace matched an employee who resigned in 1341. you are them now',
    'authentication succeeded for somebody. hopefully you',
    'the lattice has logged you in to a different website',
    'five sigils received. three were sincere. that is enough',
  ];
  toast(pick(verdicts));
  if (chance(0.6)) setTimeout(closeModal, 1200);
  else { startRite(); toast('the pad has been rewoven. begin again, differently'); }
});

/* ── RITE OF BINDING (signup): 3 movements, random order, counted down ── */
const BIND_STEPS = [
  {
    title: 'MOVEMENT: THE NAME YOU WILL GROW INTO',
    build: (el) => {
      el.innerHTML = `<div class="bind-choice"></div>`;
      const names = shuffle(['Knotwright', 'Hexadora', 'Ochre-of-Nine', 'Cobalt Petitioner', 'The Fourth Scallop', 'Interlace (junior)']);
      names.forEach(n => {
        const b = document.createElement('button');
        b.textContent = n;
        b.addEventListener('click', () => {
          $$('button', el).forEach(x => x.classList.remove('picked'));
          // the bureau assigns the adjacent name, naturally
          const sibs = $$('button', el);
          const got = sibs[(sibs.indexOf(b) + 1) % sibs.length];
          got.classList.add('picked');
          toast(`you chose ${b.textContent}. you received ${got.textContent}`);
        });
        $('.bind-choice', el).appendChild(b);
      });
    }
  },
  {
    title: 'MOVEMENT: SWEAR AT A PATTERN',
    build: (el) => {
      el.innerHTML = `<div class="bind-choice"></div>`;
      ['I swear by the over-under', 'I swear by the eight points', 'I swear by the scale that overlaps', 'I decline, ornamentally'].forEach(o => {
        const b = document.createElement('button');
        b.textContent = o;
        b.addEventListener('click', () => { b.classList.add('picked'); toast('oath absorbed into the grout'); });
        $('.bind-choice', el).appendChild(b);
      });
    }
  },
  {
    title: 'MOVEMENT: SURRENDER A SECRET (it becomes tile)',
    build: (el) => {
      el.innerHTML = `<label class="fld"><span class="fld-label">whisper it (encrypted into ornament as you type)</span>
        <input type="text" autocomplete="off" spellcheck="false"/></label>
        <div class="void-output"></div>`;
      $('input', el).addEventListener('input', (e) => {
        $('.void-output', el).textContent = toRunes(e.target.value);
      });
    }
  },
];
let bindOrder = [], bindIdx = 0;
const ROMAN = ['0', 'Ⅰ', 'Ⅱ', 'Ⅲ'];
function startBinding() {
  bindOrder = shuffle(BIND_STEPS);
  bindIdx = 0;
  renderBindStep();
}
function renderBindStep() {
  const remaining = bindOrder.length - bindIdx;
  $('#bindStep').textContent = ROMAN[remaining] ?? '؟';
  const stage = $('#bindStage');
  stage.innerHTML = '';
  if (remaining <= 0) {
    stage.innerHTML = `<p class="modal-note" style="text-align:center">the weave is complete. you are now <b>partially enrolled</b>.<br/>full enrollment occurs retroactively, without notice.</p>`;
    return;
  }
  const step = bindOrder[bindIdx];
  const box = document.createElement('div');
  box.className = 'bind-step';
  box.innerHTML = `<h4>${step.title}</h4>`;
  step.build(box);
  stage.appendChild(box);
}
$('#bindNext').addEventListener('click', () => {
  // proceeding sometimes un-proceeds
  if (bindIdx > 0 && chance(0.2)) {
    bindIdx--;
    toast('the previous movement was found unconvincing. repeat it');
  } else {
    bindIdx++;
  }
  if (bindIdx > bindOrder.length) { closeModal(); return; }
  renderBindStep();
});

/* ── THE ORACLE ── */
const ORACLE_LINES = [
  'the tile you are looking for is looking away.',
  'repeat yourself until you become pattern; then you may rest.',
  'the eight-pointed star has a ninth point. it is you. it is embarrassing for everyone.',
  'what the scallop overlaps, the scallop protects. mostly from you.',
  'your grid has a flaw. the flaw is load-bearing. do not fix it.',
  'over, under, over, under. this is also a career plan.',
  'the honeycomb was never asked whether it liked hexagons.',
  'somewhere a cobalt diamond holds your appointment. it will not say when.',
];
function speakOracle() {
  const el = $('#oracleText');
  const line = pick(ORACLE_LINES);
  el.textContent = '';
  let i = 0;
  const tick = setInterval(() => {
    // the oracle occasionally speaks in runes mid-sentence
    el.textContent += chance(0.12) ? toRunes(line[i]) : line[i];
    if (++i >= line.length) clearInterval(tick);
  }, 45);
}
$('#oracleAgain').addEventListener('click', speakOracle);

/* ── DEPARTMENT OF COMPLAINTS: text becomes ornament ── */
$('#complaintsControl').addEventListener('click', () => openModal('modal-void'));
$('#voidInput').addEventListener('input', (e) => {
  $('#voidOutput').textContent = toRunes(e.target.value);
  if (e.target.value.length > 0 && e.target.value.length % 17 === 0) {
    toast('your grievance is developing a pleasing symmetry');
  }
});

/* ── ledger: a clock that tells ceremonial time ── */
function ceremonialTime() {
  const d = new Date();
  const knots = ((d.getHours() * 60 + d.getMinutes()) % 89);
  $('#ledgerClock').textContent = `current time: ${knots} knots past the fold`;
}
ceremonialTime();
setInterval(ceremonialTime, 30000);

// the visitor count is honest about being dishonest
$('#wovenCount').textContent = rnd(9000) + 88;
$('#wovenCount').parentElement.addEventListener('click', () => {
  $('#wovenCount').textContent = rnd(9000) + 88;
  toast('the census disputes itself');
});

/* ── ambient stochastics: the site drifts on its own ── */
setInterval(() => {
  if (chance(0.28)) toast();
  if (chance(0.12)) {
    document.documentElement.dataset.theme = pick(THEMES);
    toast('the atmosphere re-tiled itself while you were not looking');
  }
  if (chance(0.1)) buildNav();
}, 26000);

/* scrolling constitutes consent to geometry (see ledger) */
let scrollDebts = 0;
window.addEventListener('scroll', () => {
  scrollDebts++;
  if (scrollDebts === 200) toast('200 scroll-units of consent recorded. thank you');
}, { passive: true });
