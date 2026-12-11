// ======================================================================
// Der Drache: wächst mit jeder gewonnenen Variante.
// Reine Logik und Zeichnung – keine Abhängigkeit von der Oberfläche.
// ======================================================================

// ---------- Stufen ----------
export const STAGES = [
  { id: 0, from: 1, name: 'Babydrache', hearts: 3, text: 'Klein, rund und ziemlich verfressen. Speit bisher nur Rauchwölkchen.' },
  { id: 1, from: 5, name: 'Jungdrache', hearts: 3, text: 'Die ersten Hörner sind da, und die Flügel tragen schon fast.' },
  { id: 2, from: 10, name: 'Kampfdrache', hearts: 4, text: 'Trägt seine erste Brustplatte und schaut entsprechend grimmig.' },
  { id: 3, from: 18, name: 'Kriegsdrache', hearts: 5, text: 'Stahlpanzer, Stachelhalsband, eine Narbe über dem Auge. Gegner laufen weg.' },
  { id: 4, from: 30, name: 'Legendärer Drache', hearts: 6, text: 'Golden gerüstet und gekrönt. Von ihm erzählt man sich in jeder Eröffnung.' },
];
export const stageOf = (level) => [...STAGES].reverse().find((s) => level >= s.from);

// XP, die für den Schritt von Level l auf l+1 nötig sind
export const xpForLevel = (l) => 20 + 10 * (l - 1);

// ---------- Futter ----------
export const FOODS = {
  berry: { icon: '🍇', name: 'Trauben', xp: 3 },
  apple: { icon: '🍎', name: 'Apfel', xp: 6 },
  drumstick: { icon: '🍗', name: 'Keule', xp: 12 },
  steak: { icon: '🥩', name: 'Steak', xp: 20 },
  chili: { icon: '🌶️', name: 'Feuerschote', xp: 35 },
  cake: { icon: '🍰', name: 'Drachentorte', xp: 50 },
};
export const FOOD_ORDER = ['berry', 'apple', 'drumstick', 'steak', 'chili', 'cake'];
const TIER_FOOD = ['apple', 'drumstick', 'steak', 'chili'];
const TIER_FOOD_SMALL = ['berry', 'apple', 'drumstick', 'steak'];

// ---------- Gegner ----------
// Jedes Repertoire bekommt eine Gegner-Familie (z. B. alle Varianten gegen 1.d4 = Wolfsrudel).
// Jede Variante hat ihren eigenen Wächter aus dieser Familie. Je länger die Variante,
// desto höher sein Level und desto krasser der Rang. Fehler machen ihn stärker.
export const FAMILIES = [
  { id: 'wolves', name: 'Wolfsrudel', color: '#8fb0d9', ranks: [['🦊', 'Fuchs', 'Der'], ['🐺', 'Wolf', 'Der'], ['🐺', 'Leitwolf', 'Der']] },
  { id: 'undead', name: 'Untote', color: '#b9d48a', ranks: [['💀', 'Schädel', 'Der'], ['🧟', 'Zombie', 'Der'], ['🧛', 'Vampirfürst', 'Der']] },
  { id: 'crawlers', name: 'Krabbler', color: '#d98b4a', ranks: [['🐜', 'Ameise', 'Die'], ['🕷️', 'Riesenspinne', 'Die'], ['🦂', 'Skorpionkönig', 'Der']] },
  { id: 'goblins', name: 'Koboldbande', color: '#e0645a', ranks: [['👺', 'Kobold', 'Der'], ['👹', 'Oger', 'Der'], ['👹', 'Ogerhäuptling', 'Der']] },
  { id: 'lizards', name: 'Echsenbrut', color: '#7fcf6a', ranks: [['🦎', 'Eidechse', 'Die'], ['🐊', 'Krokodil', 'Das'], ['🦖', 'Urzeitechse', 'Die']] },
  { id: 'sea', name: 'Tiefseevolk', color: '#4fb3e8', ranks: [['🦀', 'Krabbe', 'Die'], ['🦈', 'Hai', 'Der'], ['🐙', 'Krake', 'Der']] },
  { id: 'spooks', name: 'Spukgestalten', color: '#b48ae6', ranks: [['👻', 'Gespenst', 'Das'], ['🧙', 'Hexenmeister', 'Der'], ['👿', 'Dämon', 'Der']] },
  { id: 'flyers', name: 'Nachtflieger', color: '#9d8ad0', ranks: [['🦇', 'Fledermaus', 'Die'], ['🦉', 'Eule', 'Die'], ['🦅', 'Greif', 'Der']] },
  { id: 'stone', name: 'Steinwesen', color: '#c2b39c', ranks: [['🗿', 'Steinkopf', 'Der'], ['🗿', 'Steingolem', 'Der'], ['🤖', 'Eisenkoloss', 'Der']] },
  { id: 'snakes', name: 'Schlangennest', color: '#d6c34a', ranks: [['🐛', 'Raupe', 'Die'], ['🐍', 'Giftschlange', 'Die'], ['🐉', 'Lindwurm', 'Der']] },
  { id: 'beasts', name: 'Waldbiester', color: '#c48a55', ranks: [['🐗', 'Keiler', 'Der'], ['🐻', 'Höhlenbär', 'Der'], ['🦏', 'Panzernashorn', 'Das']] },
];
const ADJ = ['grimmige', 'hinterlistige', 'verfressene', 'schlecht gelaunte', 'wilde', 'listige', 'uralte', 'stinkende', 'eitle', 'verschlafene', 'freche', 'eingebildete', 'zornige', 'gierige', 'heimtückische', 'brüllende'];
const ACCESSORIES = ['', '🎩', '🎓', '🎀', '⛑️', '🕶️', '', '🧢'];
export const RANK_LEVEL = [0, 8, 11]; // ab diesem Level kommt der nächste Rang
const RANK_SCALE = [0.85, 1, 1.22];

export function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

/** Familie eines Repertoires – einmal vergeben, dann fest. Möglichst keine doppelt. */
export function familyOf(d, repId) {
  d.fam = d.fam || {};
  if (d.fam[repId] == null) {
    const used = new Set(Object.values(d.fam));
    const start = hash(repId) % FAMILIES.length;
    let i = start;
    for (let k = 0; k < FAMILIES.length; k++) { const j = (start + k) % FAMILIES.length; if (!used.has(j)) { i = j; break; } }
    d.fam[repId] = i;
  }
  return FAMILIES[d.fam[repId]] || FAMILIES[0];
}

/** Wächter einer Variante. key = repId|lineKey, ownCount = Anzahl eigener Züge. */
export function guardFor(d, repId, lineKey, ownCount) {
  const key = repId + '|' + lineKey;
  const fam = familyOf(d, repId);
  const rec = (d.foes || {})[key] || {};
  const base = 2 + (ownCount || 1);
  const bonus = rec.lv || 0;
  const level = base + bonus;
  const rank = level >= RANK_LEVEL[2] ? 2 : level >= RANK_LEVEL[1] ? 1 : 0;
  const [icon, name, art] = fam.ranks[rank];
  const hs = hash(key);
  const adj = ADJ[hs % ADJ.length];
  const hue = ((hs >>> 5) % 5 - 2) * 14;
  const acc = level >= 20 ? '👑' : ACCESSORIES[(hs >>> 9) % ACCESSORIES.length];
  return { key, fam, rank, icon, name, art, adj, title: `${art} ${adj} ${name}`, level, base, bonus, hue, acc, scale: RANK_SCALE[rank], wins: rec.w || 0, losses: rec.l || 0 };
}

/** Beute-Stufe 0–3 nach Level des Gegners */
export const lootTier = (level) => (level < 7 ? 0 : level < 11 ? 1 : level < 15 ? 2 : 3);

// ---------- Zustand ----------
export function freshDragon() {
  return { name: 'Funki', named: false, xp: 0, level: 1, food: {}, wins: 0, perfect: 0, losses: 0, beaten: {}, foes: {}, fam: {}, fed: 0, fedAt: 0, born: Date.now() };
}
export function ensure(settings) {
  if (!settings.dragon || typeof settings.dragon !== 'object') settings.dragon = freshDragon();
  const d = settings.dragon;
  const f = freshDragon();
  for (const k of Object.keys(f)) if (d[k] == null) d[k] = f[k];
  return d;
}
export const NAME_IDEAS = ['Funki', 'Glut', 'Brutzel', 'Schuppi', 'Zündi', 'Krümel', 'Rauchwolke', 'Gambit'];
export const heartsOf = (d) => stageOf(d.level).hearts;
export const foodCount = (d) => Object.values(d.food || {}).reduce((a, b) => a + b, 0);

/**
 * Ergebnis eines Kampfs gegen einen Wächter (guardFor). errors = Fehler in der Variante.
 * Gibt { outcome: 'perfect'|'win'|'loss', loot: [foodId], levelUp } zurück und trägt alles ein.
 * Jede Variante mit Fehlern macht den Wächter 1 Level stärker (bei K.o. 2) – dafür gibt er mehr Beute.
 */
export function resolveFight(d, guard, errors, rnd = Math.random) {
  const hearts = heartsOf(d);
  const tier = lootTier(guard.level);
  let outcome; const loot = [];
  if (errors === 0) {
    outcome = 'perfect';
    loot.push(TIER_FOOD[tier]);
    if (guard.level >= 18) loot.push(TIER_FOOD[Math.max(0, tier - 1)]);
    if (rnd() < 0.05 + 0.04 * tier) loot.push('cake');
  } else if (errors < hearts) {
    outcome = 'win';
    loot.push(TIER_FOOD_SMALL[tier]);
  } else outcome = 'loss';
  d.foes = d.foes || {};
  const rec = d.foes[guard.key] || (d.foes[guard.key] = { lv: 0, w: 0, l: 0 });
  let levelUp = 0;
  if (errors > 0) { levelUp = outcome === 'loss' ? 2 : 1; rec.lv += levelUp; }
  if (outcome === 'loss') { d.losses++; rec.l++; } else { d.wins++; rec.w++; if (outcome === 'perfect') d.perfect++; }
  for (const f of loot) d.food[f] = (d.food[f] || 0) + 1;
  return { outcome, loot, levelUp };
}

/** Füttert eine Portion. Gibt { xp, levelUps, evolved } zurück oder null. */
export function feed(d, foodId) {
  if (!d.food[foodId]) return null;
  d.food[foodId]--;
  if (!d.food[foodId]) delete d.food[foodId];
  const gain = FOODS[foodId].xp;
  const before = stageOf(d.level).id;
  d.xp += gain;
  let ups = 0;
  while (d.xp >= xpForLevel(d.level)) { d.xp -= xpForLevel(d.level); d.level++; ups++; }
  d.fed++; d.fedAt = Date.now();
  return { xp: gain, levelUps: ups, evolved: stageOf(d.level).id !== before ? stageOf(d.level) : null };
}

export function mood(d, due) {
  const n = foodCount(d);
  const hungry = n && Date.now() - (d.fedAt || d.born) > 20 * 3600 * 1000;
  if (hungry) return 'Mein Bauch knurrt … da ist doch noch was im Vorrat? 🥺';
  if (n) return 'Ooh, Futter! Gib her! 😋';
  if (due) return `${due} Variante${due === 1 ? '' : 'n'} warten. Ich will kämpfen! 🔥`;
  if (stageOf(d.level).id === 0) return 'Pieps! Ich will groß und stark werden.';
  return 'Alles erledigt. Ich mache ein Nickerchen auf meinem Goldhaufen. 💤';
}

// ======================================================================
// Zeichnung (SVG, schaut nach rechts)
// ======================================================================
const P = [
  { hr: 33, bx: 86, by: 120, brx: 30, bry: 27, hx: 120, hy: 76, snout: 0.45, wing: 26, tail: 30, horn: 5, spikes: 0, tw: 11 },
  { hr: 30, bx: 84, by: 118, brx: 36, bry: 31, hx: 126, hy: 68, snout: 0.7, wing: 46, tail: 44, horn: 12, spikes: 3, tw: 12 },
  { hr: 28, bx: 82, by: 116, brx: 41, bry: 35, hx: 131, hy: 60, snout: 0.88, wing: 62, tail: 54, horn: 19, spikes: 4, tw: 13 },
  { hr: 27, bx: 82, by: 115, brx: 45, bry: 38, hx: 135, hy: 55, snout: 1.0, wing: 74, tail: 60, horn: 25, spikes: 5, tw: 14 },
  { hr: 27, bx: 82, by: 115, brx: 47, bry: 39, hx: 137, hy: 53, snout: 1.0, wing: 82, tail: 64, horn: 29, spikes: 5, tw: 14 },
];
const COL = [
  { body: '#8be0b2', dark: '#5ec08e', belly: '#fcefc4', wing: '#6cc99c', ink: '#24553f', spike: '#f6c76e', horn: '#f6ead0' },
  { body: '#70d29f', dark: '#49ae7e', belly: '#f8e8b4', wing: '#55b887', ink: '#21503b', spike: '#f3b95a', horn: '#f3e4c4' },
  { body: '#50ba86', dark: '#359265', belly: '#efd9a2', wing: '#3c9d6f', ink: '#1b4532', spike: '#eea94a', horn: '#eedcb8' },
  { body: '#3d9f72', dark: '#287756', belly: '#e6cf93', wing: '#2c845e', ink: '#163a2a', spike: '#d99236', horn: '#e6d3ad' },
  { body: '#2f8d68', dark: '#1e664a', belly: '#f2d991', wing: '#23735a', ink: '#123325', spike: '#ffd24a', horn: '#ffd24a' },
];
let svgUid = 0;
const f1 = (n) => Math.round(n * 10) / 10;

/** SVG-Markup des Drachen in Stufe 0–4. */
export function dragonSVG(stage, { mini = false } = {}) {
  const s = Math.max(0, Math.min(4, stage));
  const p = P[s], c = COL[s];
  const id = 'dg' + (++svgUid);
  const { hr, bx, by, brx, bry, hx, hy } = p;
  const out = [];
  const ink = `stroke="${c.ink}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;

  out.push(`<defs>
    <clipPath id="${id}b"><ellipse cx="${bx}" cy="${by}" rx="${brx}" ry="${bry}"/></clipPath>
    <radialGradient id="${id}a"><stop offset="0" stop-color="#ffd24a" stop-opacity=".55"/><stop offset=".55" stop-color="#b678ff" stop-opacity=".22"/><stop offset="1" stop-color="#b678ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}f" cx=".2" cy=".5"><stop offset="0" stop-color="#fff6b0"/><stop offset=".45" stop-color="#ffb43a"/><stop offset="1" stop-color="#ff5a2a"/></radialGradient>
  </defs>`);

  // Aura (Legende)
  if (s === 4) out.push(`<circle class="aura" cx="${bx + 20}" cy="${by - 20}" r="92" fill="url(#${id}a)"/>`);
  // Schatten
  out.push(`<ellipse cx="${bx + 14}" cy="${by + bry + 12}" rx="${brx + 34}" ry="6" fill="rgba(0,0,0,.28)"/>`);

  // Schwanz
  const t0 = [bx - brx * 0.62, by + bry * 0.42];
  const tc = [bx - brx - p.tail * 0.55, by + bry + 6];
  const te = [bx - brx - p.tail * 0.8, by - p.tail * 0.25];
  const tailD = `M${f1(t0[0])} ${f1(t0[1])} Q${f1(tc[0])} ${f1(tc[1])} ${f1(te[0])} ${f1(te[1])}`;
  out.push(`<path d="${tailD}" fill="none" stroke="${c.ink}" stroke-width="${p.tw + 5}" stroke-linecap="round"/>`);
  out.push(`<path d="${tailD}" fill="none" stroke="${c.body}" stroke-width="${p.tw}" stroke-linecap="round"/>`);
  if (s >= 1) {
    const [ex, ey] = te; const k = 5 + s * 1.5;
    out.push(`<path d="M${f1(ex - 2)} ${f1(ey + 3)} L${f1(ex - k * 1.3)} ${f1(ey - k * 0.4)} L${f1(ex - k * 0.2)} ${f1(ey - k * 1.6)} L${f1(ex + k * 0.5)} ${f1(ey - k * 0.2)} Z" fill="${c.spike}" ${ink}/>`);
  }

  // Flügel (hinten)
  const wing = (ax, ay, w, fill) => {
    const P2 = (dx, dy) => `${f1(ax + dx * w)} ${f1(ay + dy * w)}`;
    const d = `M${P2(0, 0)} L${P2(-0.25, -1)} Q${P2(-0.42, -0.6)} ${P2(-0.78, -0.58)} Q${P2(-0.58, -0.26)} ${P2(-0.9, -0.08)} Q${P2(-0.42, -0.02)} ${P2(-0.18, 0.18)} Z`;
    const bones = s >= 1 ? `<path d="M${P2(0, 0)} L${P2(-0.25, -1)} M${P2(-0.04, -0.06)} L${P2(-0.78, -0.58)} M${P2(-0.05, 0)} L${P2(-0.9, -0.08)}" stroke="${c.ink}" stroke-width="2" fill="none" opacity=".55"/>` : '';
    return `<g class="wing"><path d="${d}" fill="${fill}" ${ink}/>${bones}</g>`;
  };
  out.push(wing(bx - 2, by - bry * 0.7, Math.max(30, p.wing) * 0.85, c.dark));

  // Füße hinten
  out.push(`<ellipse cx="${f1(bx - brx * 0.62)}" cy="${f1(by + bry + 2)}" rx="${f1(10 + s)}" ry="7" fill="${c.dark}" ${ink}/>`);

  // Hals
  const nk0 = [bx + brx * 0.4, by - bry * 0.45], nk1 = [hx - hr * 0.25, hy + hr * 0.45];
  out.push(`<path d="M${f1(nk0[0])} ${f1(nk0[1])} L${f1(nk1[0])} ${f1(nk1[1])}" stroke="${c.ink}" stroke-width="${f1(hr * 0.95 + 5)}" stroke-linecap="round"/>`);

  // Körper
  out.push(`<ellipse cx="${bx}" cy="${by}" rx="${brx}" ry="${bry}" fill="${c.body}" ${ink}/>`);
  out.push(`<path d="M${f1(nk0[0])} ${f1(nk0[1])} L${f1(nk1[0])} ${f1(nk1[1])}" stroke="${c.body}" stroke-width="${f1(hr * 0.95)}" stroke-linecap="round"/>`);
  // Bauch
  const bcx = bx + brx * 0.36, bcy = by + bry * 0.12;
  out.push(`<g clip-path="url(#${id}b)"><ellipse cx="${f1(bcx)}" cy="${f1(bcy)}" rx="${f1(brx * 0.55)}" ry="${f1(bry * 0.82)}" fill="${c.belly}"/>`);
  for (let i = -2; i <= 2; i++) {
    const y = bcy + i * bry * 0.24;
    out.push(`<path d="M${f1(bcx - brx * 0.42)} ${f1(y)} Q${f1(bcx)} ${f1(y + 5)} ${f1(bcx + brx * 0.5)} ${f1(y - 1)}" stroke="${c.ink}" stroke-width="1.4" fill="none" opacity=".22"/>`);
  }
  out.push('</g>');

  // Rückenstacheln
  for (let i = 0; i < p.spikes; i++) {
    const t = (-158 + i * (62 / Math.max(1, p.spikes - 1))) * Math.PI / 180;
    const x = bx + brx * Math.cos(t), y = by + bry * Math.sin(t);
    const nx = Math.cos(t) * bry, ny = Math.sin(t) * brx; const nl = Math.hypot(nx, ny);
    const ux = nx / nl, uy = ny / nl; const tx = -uy, ty = ux;
    const L = 7 + s * 2, W = 5 + s;
    out.push(`<path d="M${f1(x + tx * W)} ${f1(y + ty * W)} L${f1(x + ux * L - tx * 2)} ${f1(y + uy * L - ty * 2)} L${f1(x - tx * W)} ${f1(y - ty * W)} Z" fill="${c.spike}" ${ink}/>`);
  }

  // Rüstung
  if (s >= 2) {
    const metal = s === 2 ? ['#c98a45', '#8a5626'] : s === 3 ? ['#b9c3cc', '#6a7680'] : ['#ffd24a', '#b8860b'];
    out.push(`<g clip-path="url(#${id}b)"><path d="M${f1(bcx - brx * 0.5)} ${f1(by - bry * 0.62)} Q${f1(bcx + brx * 0.25)} ${f1(by - bry * 0.8)} ${f1(bcx + brx * 0.62)} ${f1(by - bry * 0.3)} L${f1(bcx + brx * 0.55)} ${f1(by + bry * 0.35)} Q${f1(bcx)} ${f1(by + bry * 0.62)} ${f1(bcx - brx * 0.42)} ${f1(by + bry * 0.25)} Z" fill="${metal[0]}" stroke="${metal[1]}" stroke-width="2.5"/>`);
    out.push(`<path d="M${f1(bcx - brx * 0.3)} ${f1(by - bry * 0.1)} Q${f1(bcx + brx * 0.1)} ${f1(by)} ${f1(bcx + brx * 0.5)} ${f1(by - bry * 0.12)}" stroke="${metal[1]}" stroke-width="2" fill="none"/>`);
    for (const [dx, dy] of [[-0.3, -0.42], [0.35, -0.4], [-0.22, 0.12], [0.38, 0.12]]) out.push(`<circle cx="${f1(bcx + brx * dx)}" cy="${f1(by + bry * dy)}" r="2.2" fill="${metal[1]}"/>`);
    out.push('</g>');
  }

  // Bein (nahe Seite) + Arm
  const thx = bx - brx * 0.3, thy = by + bry * 0.42;
  out.push(`<ellipse cx="${f1(thx)}" cy="${f1(thy)}" rx="${f1(brx * 0.36)}" ry="${f1(bry * 0.5)}" fill="${c.body}" ${ink}/>`);
  out.push(`<path d="M${f1(thx - brx * 0.22)} ${f1(thy - bry * 0.18)} Q${f1(thx)} ${f1(thy - bry * 0.4)} ${f1(thx + brx * 0.24)} ${f1(thy - bry * 0.12)}" stroke="${c.ink}" stroke-width="1.6" fill="none" opacity=".25"/>`);
  const fx = thx + 8, fy = by + bry + 4;
  out.push(`<ellipse cx="${f1(fx)}" cy="${f1(fy)}" rx="${f1(12 + s)}" ry="7.5" fill="${c.body}" ${ink}/>`);
  if (s >= 1) for (let i = 0; i < 3; i++) out.push(`<path d="M${f1(fx + 5 + i * 4)} ${f1(fy + 3)} l3 3 l1 -5 Z" fill="#fff8e6" stroke="${c.ink}" stroke-width="1"/>`);
  const ax = bx + brx * 0.62, ay = by + bry * 0.02;
  out.push(`<path d="M${f1(ax - 4)} ${f1(ay - 8)} Q${f1(ax + 12)} ${f1(ay - 2)} ${f1(ax + 10)} ${f1(ay + 10)}" stroke="${c.ink}" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M${f1(ax - 4)} ${f1(ay - 8)} Q${f1(ax + 12)} ${f1(ay - 2)} ${f1(ax + 10)} ${f1(ay + 10)}" stroke="${c.body}" stroke-width="7" stroke-linecap="round" fill="none"/>`);

  // Kopf: erst die Umrisse, dann die Flächen (so verschmelzen Kopf und Schnauze)
  const sx = hx + hr * 0.72, sy = hy + hr * 0.3, srx = hr * (0.45 + 0.4 * p.snout), sry = hr * 0.44;
  const ox = sx + srx * 0.15;
  out.push(`<g class="head">`);
  out.push(`<circle cx="${hx}" cy="${hy}" r="${hr + 2.6}" fill="${c.ink}"/><ellipse cx="${f1(ox)}" cy="${f1(sy)}" rx="${f1(srx + 2.6)}" ry="${f1(sry + 2.6)}" fill="${c.ink}"/>`);
  // Hörner hinter dem Kopf
  const horn = (x, y, L, fill) => `<path d="M${f1(x - 6)} ${f1(y + 3)} Q${f1(x - L * 0.25)} ${f1(y - L * 0.55)} ${f1(x - L * 0.75)} ${f1(y - L)} Q${f1(x + 2)} ${f1(y - L * 0.55)} ${f1(x + 6)} ${f1(y + 1)} Z" fill="${fill}" ${ink}/>`;
  out.push(horn(hx - hr * 0.05, hy - hr * 0.86, p.horn * 0.85, s === 4 ? '#e0b030' : c.dark));
  out.push(`<circle cx="${hx}" cy="${hy}" r="${hr}" fill="${c.body}"/><ellipse cx="${f1(ox)}" cy="${f1(sy)}" rx="${f1(srx)}" ry="${f1(sry)}" fill="${c.body}"/>`);
  out.push(horn(hx - hr * 0.42, hy - hr * 0.72, p.horn, c.horn));
  if (s === 0) out.push(`<circle cx="${f1(hx + hr * 0.05)}" cy="${f1(hy - hr * 0.98)}" r="3.2" fill="${c.horn}" ${ink}/>`);
  // Wangen
  if (s <= 1) out.push(`<ellipse cx="${f1(hx + hr * 0.22)}" cy="${f1(hy + hr * 0.42)}" rx="${f1(hr * 0.2)}" ry="${f1(hr * 0.12)}" fill="#ff8fa3" opacity=".55"/>`);
  // Nasenloch
  out.push(`<ellipse cx="${f1(ox + srx * 0.62)}" cy="${f1(sy - sry * 0.35)}" rx="2.2" ry="1.6" fill="${c.ink}"/>`);
  // Maul
  if (s <= 1) out.push(`<path d="M${f1(ox - srx * 0.2)} ${f1(sy + sry * 0.35)} Q${f1(ox + srx * 0.25)} ${f1(sy + sry * 0.75)} ${f1(ox + srx * 0.65)} ${f1(sy + sry * 0.3)}" stroke="${c.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`);
  else {
    out.push(`<path d="M${f1(hx + hr * 0.1)} ${f1(sy + sry * 0.4)} L${f1(ox + srx * 0.82)} ${f1(sy + sry * 0.28)}" stroke="${c.ink}" stroke-width="2.4" stroke-linecap="round"/>`);
    out.push(`<path d="M${f1(ox + srx * 0.35)} ${f1(sy + sry * 0.32)} l2.5 ${f1(4 + s)} l2.8 ${f1(-4 - s)} Z" fill="#fffaf0" stroke="${c.ink}" stroke-width="1.2"/>`);
    if (s >= 3) out.push(`<path d="M${f1(ox - srx * 0.05)} ${f1(sy + sry * 0.36)} l2.2 ${f1(3 + s)} l2.4 ${f1(-3 - s)} Z" fill="#fffaf0" stroke="${c.ink}" stroke-width="1.2"/>`);
  }
  // Auge
  const ex = hx + hr * 0.24, ey = hy - hr * 0.1;
  if (s <= 1) {
    const r = s === 0 ? 0.24 : 0.2;
    out.push(`<g class="eye" style="transform-origin:${f1(ex)}px ${f1(ey)}px"><ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="${f1(hr * r * 0.82)}" ry="${f1(hr * r)}" fill="#1b1410"/><circle cx="${f1(ex + hr * 0.06)}" cy="${f1(ey - hr * 0.1)}" r="${f1(hr * 0.08)}" fill="#fff"/><circle cx="${f1(ex - hr * 0.07)}" cy="${f1(ey + hr * 0.08)}" r="${f1(hr * 0.04)}" fill="#fff"/></g>`);
  } else {
    const glow = s === 4;
    out.push(`<g class="eye" style="transform-origin:${f1(ex)}px ${f1(ey)}px"><ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="${f1(hr * 0.17)}" ry="${f1(hr * 0.15)}" fill="${glow ? '#ffe066' : '#fffaf0'}" ${ink}/><ellipse cx="${f1(ex + hr * 0.04)}" cy="${f1(ey + 0.5)}" rx="${f1(glow ? 1.6 : hr * 0.08)}" ry="${f1(hr * 0.12)}" fill="#1b1410"/>${glow ? '' : `<circle cx="${f1(ex + hr * 0.07)}" cy="${f1(ey - hr * 0.05)}" r="1.5" fill="#fff"/>`}</g>`);
    out.push(`<path d="M${f1(ex - hr * 0.28)} ${f1(ey - hr * 0.34)} L${f1(ex + hr * 0.26)} ${f1(ey - hr * 0.16)}" stroke="${c.ink}" stroke-width="${3 + s * 0.4}" stroke-linecap="round"/>`);
  }
  // Narbe (Kriegsdrache)
  if (s === 3) out.push(`<path d="M${f1(ex - hr * 0.12)} ${f1(ey - hr * 0.5)} L${f1(ex + hr * 0.1)} ${f1(ey + hr * 0.38)} M${f1(ex - hr * 0.1)} ${f1(ey - hr * 0.3)} l7 -2 M${f1(ex - hr * 0.02)} ${f1(ey + hr * 0.12)} l7 -2" stroke="#f3d9c8" stroke-width="2" stroke-linecap="round" opacity=".9"/>`);
  // Krone (Legende)
  if (s === 4) {
    const cx = hx - hr * 0.05, cy = hy - hr * 0.88;
    out.push(`<g transform="rotate(-12 ${f1(cx)} ${f1(cy)})"><path d="M${f1(cx - 13)} ${f1(cy + 4)} L${f1(cx - 15)} ${f1(cy - 12)} L${f1(cx - 7)} ${f1(cy - 4)} L${f1(cx)} ${f1(cy - 16)} L${f1(cx + 7)} ${f1(cy - 4)} L${f1(cx + 15)} ${f1(cy - 12)} L${f1(cx + 13)} ${f1(cy + 4)} Z" fill="#ffd24a" stroke="#9c6f00" stroke-width="2" stroke-linejoin="round"/><circle cx="${f1(cx)}" cy="${f1(cy - 1)}" r="3" fill="#e0457b"/></g>`);
  }
  out.push('</g>');

  // Stachelhalsband (Kriegsdrache) / Goldkette (Legende)
  if (s >= 3) {
    const mx = (nk0[0] + nk1[0]) / 2 + 2, my = (nk0[1] + nk1[1]) / 2 + 4;
    const w = hr * 0.62;
    out.push(`<g transform="rotate(42 ${f1(mx)} ${f1(my)})"><rect x="${f1(mx - w)}" y="${f1(my - 4)}" width="${f1(w * 2)}" height="8" rx="4" fill="${s === 3 ? '#4a2f1d' : '#b8860b'}" stroke="${c.ink}" stroke-width="1.6"/>`);
    for (let i = -1; i <= 1; i++) out.push(`<path d="M${f1(mx + i * w * 0.6 - 3.5)} ${f1(my - 3)} L${f1(mx + i * w * 0.6)} ${f1(my - 11)} L${f1(mx + i * w * 0.6 + 3.5)} ${f1(my - 3)} Z" fill="${s === 3 ? '#cfd6dc' : '#ffe58a'}" stroke="${c.ink}" stroke-width="1.2"/>`);
    out.push('</g>');
  }

  // Feuer (nur beim Angriff sichtbar)
  const mx = ox + srx * 0.95, my = sy + sry * 0.25;
  out.push(`<g class="fire" style="transform-origin:${f1(mx)}px ${f1(my)}px"><path d="M${f1(mx)} ${f1(my)} Q${f1(mx + 30)} ${f1(my - 26)} ${f1(mx + 66)} ${f1(my - 8)} Q${f1(mx + 46)} ${f1(my)} ${f1(mx + 70)} ${f1(my + 10)} Q${f1(mx + 30)} ${f1(my + 26)} ${f1(mx)} ${f1(my)} Z" fill="url(#${id}f)"/></g>`);
  // Rauchwölkchen für das Baby
  out.push(`<g class="puff"><circle cx="${f1(mx + 8)}" cy="${f1(my - 4)}" r="5" fill="#d9d4cc"/><circle cx="${f1(mx + 16)}" cy="${f1(my - 9)}" r="6.5" fill="#e8e3da"/><circle cx="${f1(mx + 25)}" cy="${f1(my - 5)}" r="5" fill="#d9d4cc"/></g>`);

  return `<svg class="dragon-svg s${s}${mini ? ' mini' : ''}" viewBox="-30 -20 260 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${out.join('')}</svg>`;
}
