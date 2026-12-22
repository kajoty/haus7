// Haus Nr. 7 – Spiellogik (Three.js r128). Daten stehen in data.js.
'use strict';
const $ = id => document.getElementById(id), view = $('view');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Renderer, Kamera, Licht ----------
const R = new THREE.WebGLRenderer({ antialias: true });
R.setPixelRatio(Math.min(devicePixelRatio, 2));
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
view.prepend(R.domElement);
const S = new THREE.Scene(); S.background = new THREE.Color('#1b1a3a');
const C = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 100);
C.position.set(12, 10, 12); C.lookAt(0, 1.6, 0);
function fit() {
  const w = view.clientWidth, h = view.clientHeight, a = w / h, f = Math.max(10, 12 / a);
  C.left = -f * a / 2; C.right = f * a / 2; C.top = f / 2; C.bottom = -f / 2;
  C.updateProjectionMatrix(); R.setSize(w, h);
}
new ResizeObserver(fit).observe(view);

const hemi = new THREE.HemisphereLight('#8fa0ff', '#4a2a40', .55); S.add(hemi);
const key = new THREE.DirectionalLight('#9fb8ff', .55); key.position.set(4, 8, 3); key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); key.shadow.bias = -.002; S.add(key);
const warm = new THREE.PointLight('#ffb45c', 1.1, 11); warm.position.set(.8, 3.4, .6);
warm.castShadow = true; warm.shadow.bias = -.005; S.add(warm);
const flash = new THREE.PointLight('#bfe8ff', 0, 14); flash.position.set(1.3, 3, -2.6); S.add(flash);
const glow = new THREE.PointLight('#6dffd5', 0, 6); glow.position.set(-3.2, 2, -1); S.add(glow);

// ---------- Bau-Helfer ----------
let root = null;                       // Gruppe des aktuellen Raums
const hot = [];                        // klickbare Gruppen
const M = (c, e) => new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: .8, emissive: e || 0 });
function add(geo, c, x, y, z, p = root, e) {
  const m = new THREE.Mesh(geo, M(c, e)); m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true; p.add(m); return m;
}
const box = (w, h, d, ...a) => add(new THREE.BoxGeometry(w, h, d), ...a);
const cyl = (r1, r2, h, n, ...a) => add(new THREE.CylinderGeometry(r1, r2, h, n), ...a);
const ball = (r, ...a) => add(new THREE.IcosahedronGeometry(r, 0), ...a);
const group = (x, y, z, p = root) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g };
function spot(g, name, fn) { g.userData = { name, fn }; hot.push(g); return g }

// ---------- Zustand ----------
const START_ROOM = { bruno: 'kueche', ottilie: 'stube', w1sch: 'museum' };
let G, sel = null, dest = null, anim = {}, figure = null, walk = null, dust = null;

function newGame() {
  G = JSON.parse(JSON.stringify(START));
  G.arrived = { 1900: [], 2026: [], 2200: [] };   // Aufzugsfach je Epoche
  G.sentTo = { 1900: [], 2026: [], 2200: [] };    // alles, was je dorthin geschickt wurde
  G.seen = {};
  sel = null; dest = null;
  enterRoom(G.room, true);
  say('Nacht in Brunos Küche. Der Supertoaster wartet. Klick dich um.');
  G.seen.bruno = true;
}
const era = () => ROOMS[G.room].era;
const inv = () => G.inventory[G.character];
const say = t => $('say').textContent = t;
const flag = (f, v = true) => { G.flags[f] = v };

// ---------- Inventar & HUD ----------
function drawInv() {
  $('inv').replaceChildren(...inv().map(id => {
    const b = document.createElement('button');
    b.textContent = ITEMS[id].name; b.title = ITEMS[id].desc;
    b.setAttribute('aria-pressed', id === sel);
    b.onclick = () => {
      sel = sel === id ? null : id;
      say(sel ? `${ITEMS[id].name}: ${ITEMS[id].desc} Wohin damit?` : 'Weggesteckt.');
      drawInv();
    };
    return b;
  }));
}
function drawHud() {
  const c = CHARACTERS[G.character];
  $('who').textContent = `${c.name} · ${ERAS[era()].name} · ${ROOMS[G.room].name}`;
}
function unlocked(c) {
  return c === 'bruno' || (c === 'ottilie' && G.flags.kontakt_ottilie) || (c === 'w1sch' && G.flags.kontakt_w1sch);
}
function drawPanel() {
  const p = $('panel'); p.replaceChildren();
  const h1 = document.createElement('h2'); h1.textContent = 'Figur wechseln'; p.append(h1);
  for (const [id, c] of Object.entries(CHARACTERS)) {
    const b = document.createElement('button'), ok = unlocked(id);
    b.innerHTML = `${c.name}<small>${ok ? ERAS[c.era].name + ' · ' + c.desc : 'noch kein Kontakt'}</small>`;
    b.disabled = !ok; b.setAttribute('aria-pressed', id === G.character);
    b.onclick = () => switchTo(id); p.append(b);
  }
  const h2 = document.createElement('h2'); h2.textContent = 'Aufzug-Ziel'; h2.style.marginTop = '8px'; p.append(h2);
  for (const e of Object.keys(ERAS).map(Number).filter(e => e !== era())) {
    const b = document.createElement('button'); b.textContent = 'Jahr ' + e;
    b.setAttribute('aria-pressed', dest === e);
    b.onclick = () => { dest = e; say('Aufzug-Ziel: ' + e + '.'); drawPanel(); };
    p.append(b);
  }
}
$('btnPanel').onclick = () => {
  const o = $('panel').classList.toggle('open'); $('btnPanel').setAttribute('aria-expanded', o); drawPanel();
};
$('btnReset').onclick = () => { if (confirm('Neu starten?')) newGame(); drawAll(); };
function drawAll() { drawInv(); drawHud(); drawPanel(); }

function switchTo(c) {
  if (c === G.character) return;
  G.character = c; sel = null; dest = null;
  $('fade').style.opacity = 1;
  setTimeout(() => {
    enterRoom(START_ROOM[c]);
    $('fade').style.opacity = 0; drawAll();
    const first = !G.seen[c]; G.seen[c] = true;
    const pending = G.arrived[era()].length ? ' Im Aufzugsfach liegt etwas.' : '';
    const hello = {
      bruno: 'Zurück in der Küche.',
      ottilie: first ? 'Ottilie in der Stube, 1900. Aus dem Aufzug knackt es. Ein Hausgeist?' : 'Ottilie in der Stube.',
      w1sch: first ? 'W1SCH im Museum, 2200. Kein Fleck weit und breit. Er langweilt sich sehr.' : 'W1SCH im Museum.'
    }[c];
    say(hello + pending);
  }, 250);
}

// ---------- Gegenstände aufnehmen ----------
function take(id, group, text) {
  G.taken[id] = true; if (group) group.visible = false;
  inv().push(id); say(text || ITEMS[id].desc); drawInv();
}
function pickup(id, group, name) { // Gegenstand im Raum, solange nicht eingesammelt
  if (G.taken[id]) { group.visible = false; return group }
  return spot(group, name || ITEMS[id].name, () => take(id, group));
}

// ---------- Aufzug (in jedem Raum) ----------
function buildLift() {
  const lift = group(-3.95, 1.2, -1);
  box(.15, 1.9, 1.9, '#8a5a3b', 0, .6, 0, lift); box(.17, 1.5, 1.5, '#120f2a', .02, .6, 0, lift);
  const door = box(.1, 1.5, 1.5, '#c98a52', .14, .6, 0, lift);
  [-.3, .3].forEach(z => ball(.09, '#ffc14d', .22, .3, z, door));
  anim.door = door; anim.open = 0;
  spot(lift, 'Speisenaufzug', liftClick);

  // Aufzugsfach: zeigt an, wenn etwas angekommen ist
  const tray = group(-3.4, .95, -1);
  box(.7, .1, 1.3, '#8a5a3b', 0, 0, 0, tray);
  box(.35, .22, .5, '#fff3d6', .05, .17, 0, tray, '#665533');
  spot(tray, 'Aufzugsfach', () => {
    const got = G.arrived[era()].splice(0);
    if (!got.length) return;
    got.forEach(id => { inv().push(id); G.taken[id] = true });
    tray.visible = false; anim.open = 2; drawInv();
    say('Aus dem Aufzug: ' + got.map(id => ITEMS[id].name).join(', ') + '.');
  });
  tray.visible = G.arrived[era()].length > 0;
  anim.tray = tray;
}

function liftClick() {
  anim.open = 2;
  const here = era(), others = Object.keys(ERAS).map(Number).filter(e => e !== here);
  if (!sel) return say('Ein alter Speisenaufzug. Wähle unten einen Gegenstand und klick dann hierher. Das Ziel stellst du im Aufzug-Panel ein.');
  const id = sel, target = dest && dest !== here ? dest : others[others.length - 1];
  inv().splice(inv().indexOf(id), 1); sel = null;
  G.arrived[target].push(id); G.sentTo[target].push(id);
  drawInv();

  const sent = (t, a, b) => G.sentTo[t].includes(a) && G.sentTo[t].includes(b);
  if (target === 2200 && !G.flags.kontakt_w1sch && sent(2200, 'brief', 'babyfon_a')) {
    flag('kontakt_w1sch');
    say('Das Babyfon knackt: „Hier W1SCH. Wer schickt mir Papiermüll? Moment … ist das Staub bei dir?“ (W1SCH ist jetzt im Panel wählbar.)');
  } else if (target === 1900 && !G.flags.kontakt_ottilie && sent(1900, 'abschrift', 'babyfon_b')) {
    flag('kontakt_ottilie');
    say('Aus 1900 flüstert es: „Geist? Hausgeist? Ich habe nichts gegen Geister, solange sie nicht an die Marmelade gehen.“ (Ottilie ist jetzt im Panel wählbar.)');
  } else {
    say(`${ITEMS[id].name} rumpelt ins Jahr ${target}. Ob dort jemand zuhört, wenn Brief und Babyfon beide ankommen?`);
  }
  drawPanel();
}

// ---------- Figur ----------
function buildFigure(x, z) {
  const c = CHARACTERS[G.character];
  figure = group(x, 0, z);
  if (G.character === 'w1sch') {
    box(.55, .7, .45, c.color, 0, .75, 0, figure, '#0a3a30'); box(.5, .35, .4, '#e6eef5', 0, 1.35, 0, figure);
    ball(.07, '#222244', .1, 1.4, .21, figure); ball(.07, '#222244', -.1, 1.4, .21, figure);
    cyl(.05, .05, .45, 5, '#8a8fb0', 0, .25, 0, figure);
  } else {
    cyl(.28, .36, .9, 6, c.color, 0, .6, 0, figure);
    ball(.26, '#f2c9a0', 0, 1.3, 0, figure);
    if (G.character === 'ottilie') cyl(.3, .3, .1, 7, '#5a3b50', 0, 1.5, 0, figure);
    else ball(.2, '#3a2a30', 0, 1.45, -.04, figure);
  }
  walk = null;
}

// ---------- Räume ----------
function buildBase(id) {
  const r = ROOMS[id], e = ERAS[r.era], P = e.palette;
  S.background.set(e.sky);
  hemi.color.set(e.hemi[0]); hemi.groundColor.set(e.hemi[1]); hemi.intensity = e.hemi[2];
  key.color.set(e.key[0]); key.intensity = e.key[1];
  warm.color.set(r.era === 2200 ? '#9ffff0' : '#ffb45c'); warm.intensity = r.era === 2200 ? .8 : 1.1;
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const t = box(.98, .3, .98, (i + j) % 2 ? P.floorA : P.floorB, i - 3.5, -.15, j - 3.5);
    t.userData.floor = true;
  }
  box(8.3, 5, .3, P.wall, -.15, 2.5, -4.15); box(.3, 5, 8, P.wall2, -4.15, 2.5, 0);
  buildLift();
}

const BUILDERS = {
  kueche() {
    cyl(2.2, 2.2, .04, 9, '#7b4b8e', .6, .03, .8);
    // Fenster mit Mond
    box(2.4, 2, .1, '#f2e3c2', 1.6, 3, -3.98); box(2.1, 1.7, .12, '#141b4d', 1.6, 3, -3.96, root, '#141b4d');
    ball(.35, '#fff6c9', 2.1, 3.35, -3.9, root, '#d9d09a');
    box(.08, 1.7, .16, '#f2e3c2', 1.6, 3, -3.94); box(2.1, .08, .16, '#f2e3c2', 1.6, 3, -3.94);
    // Schrankzeile
    box(3.6, 1.3, 1.1, '#e8a33d', 1.6, .65, -3.4); box(3.8, .15, 1.25, '#5a3b50', 1.6, 1.38, -3.38);
    [.4, 1.6, 2.8].forEach(x => { box(1.05, 1, .05, '#f2b950', x, .65, -2.83); ball(.07, '#5a3b50', x + .35, .8, -2.78) });
    box(1.3, .9, .6, '#e8a33d', -.6, 3.4, -3.65).rotation.z = .09;

    // Toaster
    const toaster = group(1.3, 1.46, -3.3);
    box(1.3, .8, .75, '#d8dde8', 0, .4, 0, toaster); box(1.4, .15, .85, '#e2503c', 0, .07, 0, toaster);
    [-.2, .2].forEach(z => box(.9, .05, .14, '#222244', 0, .82, z, toaster));
    anim.lever = box(.25, .12, .3, '#e2503c', .76, .62, 0, toaster);
    [-.45, .45].forEach(x => { cyl(.03, .03, .5, 5, '#8a8fb0', x, 1.05, -.3, toaster); ball(.1, '#ffc14d', x, 1.35, -.3, toaster, '#a86a00') });
    anim.toaster = toaster; anim.shake = 0;
    spot(toaster, 'Supertoaster', () => {
      anim.shake = 1.2; flash.intensity = 4;
      if (G.flags.toaster) return say('Er knistert beleidigt. Einmal Zeitloch pro Abend reicht.');
      flag('toaster'); spawnLetter(); anim.open = 2;
      say('KNALL! Der Aufzug leuchtet, und ein Brief segelt auf den Boden.');
    });
    if (G.flags.toaster) spawnLetter();

    // Tisch mit Babyfonen und Notizblock
    const table = group(.8, 0, .6);
    cyl(1.1, 1, .14, 8, '#9c6644', 0, 1.1, 0, table); cyl(.14, .3, 1.1, 6, '#7a4c33', 0, .55, 0, table);
    [['babyfon_a', .5, .2, '#7fd1ae'], ['babyfon_b', -.1, -.35, '#d1a0e8']].forEach(([id, x, z, col]) => {
      const ph = group(x, 1.17, z, table);
      box(.35, .6, .25, col, 0, .3, 0, ph); cyl(.03, .03, .4, 5, '#33335a', .1, .75, 0, ph); ball(.07, '#e2503c', 0, .42, .15, ph);
      pickup(id, ph);
    });
    const pad = group(-.55, 1.2, .45, table); pad.rotation.y = .3;
    box(.55, .05, .75, '#f2e3c2', 0, 0, 0, pad); box(.5, .01, .06, '#6b6bb0', 0, .03, -.2, pad); box(.5, .01, .06, '#6b6bb0', 0, .03, 0, pad);
    spot(pad, 'Notizblock', () => {
      if (sel === 'brief') {
        if (G.taken.abschrift) return say('Die Abschrift hast du schon. Mehr Kritzeln hilft nicht.');
        take('abschrift', null, 'Du schreibst den Brief ab, mit Smileys am Rand. Abschrift und Babyfon B gehen nach 1900, Brief und Babyfon A nach 2200.');
      } else say('Brunos Notizblock. Hier steht „Toaster fixen?!“ und „Miete!!!“. Mit einem Brief ließe sich etwas abschreiben.');
    });

    // Gummihuhn
    const chick = group(-2.3, 0, 2.2);
    ball(.4, '#ffd23f', 0, .4, 0, chick).scale.set(1.3, 1, 1); cyl(.12, .16, .6, 6, '#ffd23f', .4, .8, 0, chick).rotation.z = -.4;
    ball(.22, '#ffd23f', .56, 1.15, 0, chick); cyl(0, .09, .3, 4, '#f07d2e', .82, 1.12, 0, chick).rotation.z = -1.57;
    ball(.11, '#e2503c', .55, 1.38, 0, chick);
    pickup('gummihuhn', chick);

    // Pizzakartons, Pflanze, Lampe
    const pizza = group(2.9, 0, 1.9);
    [0, 1, 2, 3].forEach(i => box(1.2, .16, 1.2, i % 2 ? '#d9b98a' : '#c9a474', 0, .08 + i * .17, 0, pizza).rotation.y = i * .4);
    spot(pizza, 'Pizzakartons', () => say('Jahrgang 2023. Ein Putzroboter würde weinen vor Glück.'));
    cyl(.4, .28, .6, 7, '#c4573f', -3.3, .3, -3.3); [0, 1, 2].forEach(i => ball(.4 - i * .07, '#5fae6a', -3.3, .85 + i * .4, -3.3));
    const lamp = group(.8, 4.6, .6); cyl(.02, .02, 1, 4, '#222244', 0, 0, 0, lamp); cyl(.15, .55, .45, 7, '#e2503c', 0, -.65, 0, lamp);
    ball(.15, '#fff0b0', 0, -.9, 0, lamp, '#ffcc55'); anim.lamp = lamp;
  },

  stube() {
    // Fenster mit Dämmerlicht
    box(2.2, 2.2, .1, '#4a3022', 1.8, 3, -3.98); box(1.9, 1.9, .12, '#3a2a50', 1.8, 3, -3.96, root, '#2a1c40');
    box(.08, 1.9, .16, '#4a3022', 1.8, 3, -3.94); box(1.9, .08, .16, '#4a3022', 1.8, 3, -3.94);
    // Kommode
    const kom = group(1.2, 0, -3.3);
    box(2.2, 1.2, 1, '#6b4228', 0, .6, 0, kom); [-.6, .6].forEach(x => ball(.07, '#ffc14d', x, .8, .52, kom));
    box(2.3, .1, 1.1, '#8a5a3b', 0, 1.25, 0, kom);
    spot(kom, 'Kommode', () => say('Eine Kommode mit klemmender Schublade. Irgendwo darin liegt ein Kompass. Dafür ist später Akt 2 da.'));
    // Tisch mit Kerze
    const t = group(.6, 0, .8);
    cyl(1, .9, .14, 8, '#7a4c33', 0, 1.05, 0, t); cyl(.14, .3, 1.05, 6, '#5a3b28', 0, .52, 0, t);
    cyl(.07, .07, .4, 6, '#fff3d6', 0, 1.3, 0, t); ball(.07, '#ffd27a', 0, 1.58, 0, t, '#ff9a2a');
    spot(t, 'Esstisch', () => say('Eine Kerze und ein Teller mit Krümeln. Ottilie lebt bescheiden und sehr genau.'));
    // Türklingel
    const bell = group(-3.9, 1.8, 2.5); box(.1, .3, .3, '#4a3022', 0, 0, 0, bell); ball(.09, '#ffc14d', .08, 0, 0, bell);
    spot(bell, 'Türklingel', () => say('Die Türklingel ist kaputt. Das Drahtstück darin ließe sich gut brauchen.'));
    // Hund
    const dog = group(-1.8, 0, 2.4);
    box(1, .5, .45, '#b08560', 0, .5, 0, dog); ball(.3, '#b08560', .6, .75, 0, dog);
    cyl(.07, .07, .4, 5, '#8a6340', -.4, .2, .15, dog); cyl(.07, .07, .4, 5, '#8a6340', .3, .2, -.15, dog);
    spot(dog, 'Hund', () => say('Der Hund hebt nur ein Ohr. Er plant etwas Gartenartiges.'));
    // Kerzenschein
    warm.position.set(.6, 2.6, .8);
  },

  museum() {
    warm.position.set(.5, 3.5, .5);
    // Vitrine mit Skizze
    const v = group(1.4, 0, -3.1);
    box(1.8, .9, 1, '#e6eef5', 0, .45, 0, v); box(1.6, 1.2, .8, '#aaf5ff', 0, 1.5, 0, v, '#0a3a40').material.transparent = true;
    v.children[v.children.length - 1].material.opacity = .35;
    box(.5, .02, .35, '#c9a474', 0, .96, 0, v);
    spot(v, 'Vitrine', () => say('W1SCH: „Die Vitrine öffne ich nur, wenn ich danach bei dir putzen darf.“ (Dafür ist Akt 1 da.)'));
    // Apfel im Sockel
    const ap = group(-1.5, 0, -2.6); box(.8, 1.1, .8, '#e6eef5', 0, .55, 0, ap); ball(.28, '#d63a3a', 0, 1.3, 0, ap);
    cyl(.02, .02, .15, 4, '#3a7a3a', 0, 1.6, 0, ap);
    spot(ap, 'Museumsapfel', () => say('„Letzter echter Apfel der Erde. Bitte nicht anfassen.“ Dahinter steht zierlich die Erlaubnis zum Anfassen.'));
    // Neonröhren
    [-2, 1.2].forEach(x => box(.12, .12, 3, '#f6ffff', x, 4.6, 0, root, '#aaffff'));
    // Plakette
    box(1.6, .6, .06, '#2a3a4a', -2.5, 3, -3.95, root, '#103040');
  }
};

function spawnLetter() {
  if (G.taken.brief) return;
  const letter = group(.2, .05, 2.4);
  box(.8, .05, .55, '#fff3d6', 0, 0, 0, letter, '#665533'); ball(.1, '#e2503c', 0, .06, 0, letter);
  spot(letter, 'Brief', () => take('brief', letter, ITEMS.brief.desc));
}

function enterRoom(id, immediate) {
  if (root) S.remove(root);
  root = new THREE.Group(); S.add(root); hot.length = 0; anim = {}; G.room = id;
  warm.position.set(.8, 3.4, .6);
  buildBase(id);
  (BUILDERS[id] || (() => {}))();
  // Staub
  const pts = []; for (let i = 0; i < 90; i++) pts.push(Math.random() * 7 - 3.5, Math.random() * 4, Math.random() * 7 - 3.5);
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: '#ffe2a8', size: 2, transparent: true, opacity: .5 })); root.add(dust);
  buildFigure(-1.5, 1.5);
  if (immediate) drawAll();
}

// ---------- Eingabe ----------
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
function pick(e) {
  const r = R.domElement.getBoundingClientRect();
  ptr.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
  ray.setFromCamera(ptr, C);
  for (const h of ray.intersectObjects(root.children, true)) {
    if (h.object.isPoints) continue;
    let vis = true; for (let q = h.object; q; q = q.parent) vis = vis && q.visible;
    if (!vis) continue;
    let o = h.object; while (o && !(o.userData && o.userData.fn)) o = o.parent;
    if (o) return { spot: o, point: h.point };
    if (h.object.userData.floor) return { floor: h.point };
  }
  return null;
}
R.domElement.onpointermove = e => {
  const hit = pick(e), t = $('tip'), o = hit && hit.spot;
  t.style.display = o ? 'block' : 'none'; R.domElement.style.cursor = o ? 'pointer' : 'default';
  if (o) {
    t.textContent = o.userData.name;
    t.style.left = Math.min(e.offsetX + 14, view.clientWidth - 150) + 'px'; t.style.top = e.offsetY + 14 + 'px';
  }
};
R.domElement.onclick = e => {
  const hit = pick(e); if (!hit) return;
  if (hit.spot) { walk = { x: hit.point.x, z: hit.point.z, stop: 1.1 }; hit.spot.userData.fn(); }
  else if (hit.floor) walk = { x: Math.max(-3.5, Math.min(3.5, hit.floor.x)), z: Math.max(-3.5, Math.min(3.5, hit.floor.z)), stop: 0 };
};

// ---------- Schleife ----------
newGame();
drawAll();
const clock = new THREE.Clock();
(function loop() {
  requestAnimationFrame(loop);
  const d = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
  anim.shake = Math.max(0, (anim.shake || 0) - d); anim.open = Math.max(0, (anim.open || 0) - d);
  flash.intensity *= .9;
  if (anim.toaster) { anim.toaster.rotation.z = calm ? 0 : Math.sin(t * 50) * anim.shake * .08; anim.lever.position.y = anim.shake > 0 ? .3 : .62 }
  if (anim.door) anim.door.position.y += ((anim.open > 0 ? 2 : .6) - anim.door.position.y) * .1;
  const waiting = G.arrived[era()].length > 0;
  glow.intensity = anim.open > 0 ? 2.5 : (waiting || G.flags.toaster && G.room === 'kueche' && !G.taken.brief) ? .5 : 0;
  if (anim.tray) anim.tray.visible = waiting;
  if (!calm) {
    if (anim.lamp) anim.lamp.rotation.z = Math.sin(t * .8) * .03;
    if (dust) { dust.position.y = Math.sin(t * .3) * .2; dust.rotation.y = Math.sin(t * .1) * .05 }
  }
  if (walk && figure) {
    const dx = walk.x - figure.position.x, dz = walk.z - figure.position.z, dist = Math.hypot(dx, dz);
    if (dist > walk.stop + .05) {
      const step = Math.min(dist - walk.stop, 4 * d);
      figure.position.x += dx / dist * step; figure.position.z += dz / dist * step;
      figure.rotation.y = Math.atan2(dx, dz); figure.position.y = calm ? 0 : Math.abs(Math.sin(t * 12)) * .06;
    } else { walk = null; figure.position.y = 0 }
  }
  R.render(S, C);
})();
