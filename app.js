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

/* ═══════════════════════════════════════════════════════════
   ROAST ENGINE — the bureau has opinions about you
   ═══════════════════════════════════════════════════════════ */
const ROAST_MOVE = [
  'oh look, the cursor moved. groundbreaking. truly.',
  'your mouse has the confidence of someone who peaked in a loading screen.',
  'every pixel you cross was happier before you arrived.',
  'that hand motion? unemployed energy.',
  'the lattice felt that wiggle and filed it under "disappointing".',
  'you scroll like you read terms of service: desperately, and without comprehension.',
  'your pointer trajectory screams "I opened the wrong tab and refuse to admit it".',
  'somewhere a hexagon winced.',
  'keep wandering. the website is not lost — you are.',
  'your cursor speed suggests panic dressed as curiosity.',
  'even your mouse has commitment issues.',
  'that movement was unnecessary. like most of your decisions today.',
  'the bureau notes: visitor exhibits "lost puppy in a museum" behaviour.',
  'you are not exploring. you are loitering with extra steps.',
  'your aim is bad and the website can tell.',
];
const ROAST_IDLE = [
  'hello? did you die? the tiles are bored.',
  'still here? unfortunately for both of us.',
  'your inactivity is the most interesting thing about you.',
  'not moving? bold strategy. still losing.',
  'the silence is louder than your personality.',
  'are you thinking or just buffering? hard to tell.',
  'even the ornaments have more life than you right now.',
  'the bureau has started a pool on whether you fell asleep.',
  'do something. anything. disappoint us actively.',
  'your mouse is on strike. we respect it more than you.',
  'staring won\'t help. neither will you, apparently.',
  'this is awkward. for you. we\'re fine.',
  'the website misses literally anyone else.',
  'idle hands, idle brain, idle visitor. checks out.',
  'you\'ve been still so long the grout is gossiping about you.',
];
const ROAST_KEY = [
  'keyboard warrior detected. zero damage dealt.',
  'that key did not deserve your finger.',
  'typing? in THIS economy of attention? brave and stupid.',
  'your keystrokes sound like indecision.',
  'ctrl yourself. you clearly cannot.',
  'every key you press is a small apology to the universe.',
  'the lattice heard that tap and sighed.',
  'you type like you argue online: loudly, pointlessly.',
  'that shortcut won\'t save you. nothing will.',
  'backspace won\'t erase your choices. only your typos.',
  'your keyboard is filing a harassment complaint against you.',
  'another key, another regret entering the chat.',
  'f5 won\'t fix you. refresh your life instead.',
  'escape is not an option. we checked.',
  'tab tab tab — still lost. iconic.',
];
const ROAST_CLOSE = [
  'NO. you don\'t get to leave.',
  'the exit is decorative. like your effort.',
  'tried to close? the audacity. the delusion.',
  'leaving? this isn\'t a hotel. it\'s a trap. you knew.',
  'the ✕ fled because it has standards.',
  'close button says: absolutely not, you drama goblin.',
  'you may exit when you have done something useful. so, never.',
  'alt+f4 is crying in the corner. too scared of you.',
  'the door is not real. your commitment issues are.',
  'run away. the button runs faster. pathetic.',
  'departure denied. file a complaint. oh wait — you will be roasted.',
  'the bureau does not release visitors. only converts them to tile.',
];
const ROAST_COMPLAINT = [
  'a complaint? from YOU? the audacity is tessellated.',
  'your grievance has been laughed at and filed under L for "lol".',
  'we read your complaint. then we read it to the hexagons. they howled.',
  'your problem is noted. your personality is the cause.',
  'complaint received. verdict: get a grip and a hobby.',
  'the department has ruled: you are the complaint.',
  'your whining has been converted to ornament. it looks better now.',
  'grievance denied. the lattice finds you tiresome.',
  'you came to a chaos website and expected sympathy? adorable.',
  'your complaint was shorter than your attention span. fitting.',
  'we forwarded this to the oracle. it laughed for three knots.',
  'filed under: visitor mistakes their feelings for our problem.',
  'your text is weak. your cursor aim is weaker. the bureau is unimpressed.',
  'complaint tessellated into a pattern called "cope harder".',
  'the grout has rejected your grievance on aesthetic grounds.',
];
const ROAST_COMPLAINT_TYPED = [
  'every letter makes you sound more entitled.',
  'keep typing. the void is not listening, but it is judging.',
  'that word choice? unemployed poetry.',
  'you spell "complaint" like someone who causes them.',
  'the more you write, the worse it gets. statistically proven.',
  'your caps lock energy is showing. nobody is impressed.',
  'even the runes are embarrassed for you.',
  'delete your grievance. keep your dignity. you have neither.',
  'the textarea is begging for mercy.',
  'this complaint has the depth of a puddle. a shallow puddle.',
];

let lastRoastAt = 0;
let lastMouseAt = Date.now();
let mouseX = innerWidth / 2;
let mouseY = innerHeight / 2;
let roastThrottle = { move: 0, key: 0, idle: 0 };

function roast(msg, kind = 'move', atX, atY) {
  const field = $('#roastField');
  const pop = document.createElement('div');
  pop.className = `roast-pop ${kind}`;
  pop.textContent = msg;
  pop.style.setProperty('--r', `${rnd(24) - 12}deg`);

  const x = atX ?? rnd(innerWidth - 200);
  const y = atY ?? rnd(innerHeight - 80);
  pop.style.left = `${Math.max(8, Math.min(x, innerWidth - 220))}px`;
  pop.style.top = `${Math.max(8, Math.min(y, innerHeight - 60))}px`;

  field.appendChild(pop);
  setTimeout(() => pop.remove(), 4000);
  lastRoastAt = Date.now();
}

function roastIfReady(bucket, kind, minGap = 1400) {
  const now = Date.now();
  if (now - roastThrottle[kind] < minGap) return;
  roastThrottle[kind] = now;
  roast(pick(bucket), kind, mouseX + rnd(40) - 20, mouseY + rnd(40) - 20);
}

/* ── flee-close: dodges cursor, blocks leaving theatrically ── */
const fleeBtn = $('#fleeClose');
let fleeX = innerWidth - 58;
let fleeY = 12;

function placeFleeBtn(x, y) {
  const pad = 8;
  const w = fleeBtn.offsetWidth || 46;
  const h = fleeBtn.offsetHeight || 46;
  fleeX = Math.max(pad, Math.min(x, innerWidth - w - pad));
  fleeY = Math.max(pad, Math.min(y, innerHeight - h - pad));
  fleeBtn.style.left = `${fleeX}px`;
  fleeBtn.style.top = `${fleeY}px`;
  fleeBtn.style.right = 'auto';
}

function fleeFrom(mx, my) {
  const rect = fleeBtn.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = mx - cx;
  const dy = my - cy;
  const dist = Math.hypot(dx, dy);
  const danger = 140;

  if (dist < danger) {
    const angle = Math.atan2(cy - my, cx - mx);
    const jump = 120 + rnd(80);
    fleeBtn.classList.add('fleeing');
    setTimeout(() => fleeBtn.classList.remove('fleeing'), 200);
    placeFleeBtn(fleeX + Math.cos(angle) * jump, fleeY + Math.sin(angle) * jump);
    roastIfReady(ROAST_CLOSE, 'close', 900);
    return true;
  }
  return false;
}

placeFleeBtn(fleeX, fleeY);
window.addEventListener('resize', () => placeFleeBtn(fleeX, fleeY));
fleeBtn.addEventListener('mouseenter', () => {
  const angle = rnd(360) * (Math.PI / 180);
  placeFleeBtn(fleeX + Math.cos(angle) * 160, fleeY + Math.sin(angle) * 160);
  roast(pick(ROAST_CLOSE), 'close', fleeX, fleeY);
});
fleeBtn.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  placeFleeBtn(rnd(innerWidth - 60), rnd(innerHeight - 60));
  roast(pick(ROAST_CLOSE), 'close', mouseX, mouseY);
  toast('exit denied. the ✕ has sprinted to another corner');
  document.body.classList.add('tilted');
  setTimeout(() => document.body.classList.remove('tilted'), 1800);
});

window.addEventListener('beforeunload', (e) => {
  e.preventDefault();
  e.returnValue = '';
  roast(pick(ROAST_CLOSE), 'close', innerWidth / 2, innerHeight / 2);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'F4' && e.altKey) {
    e.preventDefault();
    roast(pick(ROAST_CLOSE), 'close', mouseX, mouseY);
    placeFleeBtn(rnd(innerWidth - 60), rnd(innerHeight - 60));
    toast('alt+f4 intercepted. nice try, escape artist');
    return;
  }
  if (e.key === 'w' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    roast(pick(ROAST_CLOSE), 'close', mouseX, mouseY);
    toast('this tab is woven into the lattice. ctrl+w rejected');
    return;
  }
  roastIfReady(ROAST_KEY, 'key', 1100);
});

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  lastMouseAt = Date.now();
  fleeFrom(mouseX, mouseY);
  roastIfReady(ROAST_MOVE, 'move', 1600);
}, { passive: true });

/* idle harassment: no mouse movement = popups curse/roast you */
setInterval(() => {
  const idle = Date.now() - lastMouseAt;
  if (idle > 3200 && Date.now() - roastThrottle.idle > 2800) {
    roastThrottle.idle = Date.now();
    const x = rnd(innerWidth - 200);
    const y = rnd(innerHeight - 100);
    roast(pick(ROAST_IDLE), 'idle', x, y);
    if (idle > 8000 && chance(0.35)) toast(pick(ROAST_IDLE));
  }
}, 1500);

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

/* ── DEPARTMENT OF COMPLAINTS: text becomes ornament + roasts you ── */
const complaintRoastEl = $('#complaintRoast');
function roastComplaint(msg) {
  complaintRoastEl.textContent = msg;
  roast(msg, 'idle', innerWidth / 2 - 100, innerHeight / 2);
}

$('#complaintsControl').addEventListener('click', () => {
  openModal('modal-void');
  roastComplaint('oh, a complainer. how original. the queue starts behind your ego.');
});

$('#voidInput').addEventListener('input', (e) => {
  const val = e.target.value;
  $('#voidOutput').textContent = toRunes(val);
  if (val.length === 1) {
    roastComplaint('it begins. your whining. the tiles are already tired.');
  } else if (val.length > 0 && val.length % 5 === 0) {
    roastComplaint(pick(ROAST_COMPLAINT_TYPED));
  } else if (val.length > 0 && val.length % 17 === 0) {
    roastComplaint('your grievance has symmetry now. so does your nonsense.');
  }
});

$('#voidSubmit').addEventListener('click', () => {
  const val = $('#voidInput').value.trim();
  if (!val) {
    roastComplaint('you opened the complaints desk and brought NOTHING? peak performance.');
    toast('empty complaint filed. you have been fined one dignity');
    return;
  }
  const verdict = pick(ROAST_COMPLAINT);
  roastComplaint(verdict);
  toast(verdict);
  $('#voidInput').value = '';
  $('#voidOutput').textContent = toRunes('rejected');
  if (chance(0.4)) {
    document.body.classList.toggle('mirrored');
    toast('your complaint flipped the building. deserved');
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
