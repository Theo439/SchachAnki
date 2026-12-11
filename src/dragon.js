// ======================================================================
// Der Drache: wächst mit jeder gewonnenen Variante.
// Reine Logik und Zeichnung – keine Abhängigkeit von der Oberfläche.
// ======================================================================

// ---------- Stufen ----------
// Das Level kommt automatisch aus gewonnenen Kämpfen. Die Stufe bestimmt Körper, Hörner und Flügel;
// Rüstung, Waffen und Schmuck kauft man im Laden.
export const STAGES = [
  { id: 0, from: 1, name: 'Babydrache', hearts: 3, text: 'Klein, rund und ziemlich verfressen. Speit bisher nur Rauchwölkchen.' },
  { id: 1, from: 5, name: 'Jungdrache', hearts: 3, text: 'Die ersten Hörner sind da, und die Flügel tragen schon fast.' },
  { id: 2, from: 10, name: 'Kampfdrache', hearts: 4, text: 'Breite Brust, grimmiger Blick, echtes Feuer.' },
  { id: 3, from: 18, name: 'Kriegsdrache', hearts: 5, text: 'Riesige Hörner, eine Narbe über dem Auge. Gegner laufen weg.' },
  { id: 4, from: 30, name: 'Legendärer Drache', hearts: 6, text: 'Goldene Hörner, glühende Augen, eine Aura aus Licht. Von ihm erzählt man sich in jeder Eröffnung.' },
];
export const stageOf = (level) => [...STAGES].reverse().find((s) => level >= s.from);

// XP, die für den Schritt von Level l auf l+1 nötig sind
export const xpForLevel = (l) => 20 + 10 * (l - 1);

// ---------- Essen (gegen Hunger) ----------
const H = 3600 * 1000;
export const MAX_FULL = 72 * H; // satter als 3 Tage geht nicht
export const FOODS = {
  apple: { icon: '🍎', name: 'Apfel', price: 15, hours: 8 },
  drumstick: { icon: '🍗', name: 'Keule', price: 30, hours: 16 },
  steak: { icon: '🥩', name: 'Steak', price: 50, hours: 24 },
  // Lieblingsessen – jeder Drache hat eins davon (teurer, macht viel länger satt)
  cake: { icon: '🍰', name: 'Drachentorte', price: 90, hours: 48, fav: true },
  pizza: { icon: '🍕', name: 'Lavapizza', price: 90, hours: 48, fav: true },
  sushi: { icon: '🍣', name: 'Feuersushi', price: 90, hours: 48, fav: true },
  donut: { icon: '🍩', name: 'Schwefeldonut', price: 90, hours: 48, fav: true },
  // nur noch aus altem Vorrat
  berry: { icon: '🍇', name: 'Trauben', price: 0, hours: 4, old: true },
  chili: { icon: '🌶️', name: 'Feuerschote', price: 0, hours: 20, old: true },
};
export const FAVS = ['cake', 'pizza', 'sushi', 'donut'];
export const shopFoods = (d) => ['apple', 'drumstick', 'steak', d.fav];

// ---------- Ausrüstung ----------
// slot: armor | weapon | neck | head. Wirkung: hearts (+Herzen), gold (+% Gold), xp (+% XP)
export const ITEMS = {
  vest: { slot: 'armor', icon: '🦺', name: 'Lederweste', price: 150, text: 'Sieht verwegen aus.' },
  bronze: { slot: 'armor', icon: '🛡️', name: 'Bronzeplatte', price: 400, hearts: 1 },
  steel: { slot: 'armor', icon: '🛡️', name: 'Stahlpanzer', price: 1000, hearts: 1, text: 'Schwer, glänzend, unkaputtbar.' },
  goldarmor: { slot: 'armor', icon: '🛡️', name: 'Goldrüstung', price: 2500, hearts: 2 },
  mithril: { slot: 'armor', icon: '💠', name: 'Mithrilpanzer', price: 5000, hearts: 2, xp: 10, text: 'Leicht wie eine Feder, hart wie ein Endspiel.' },
  woodsword: { slot: 'weapon', icon: '🗡️', name: 'Holzschwert', price: 100, gold: 10 },
  sword: { slot: 'weapon', icon: '⚔️', name: 'Ritterschwert', price: 500, gold: 25 },
  axe: { slot: 'weapon', icon: '🪓', name: 'Streitaxt', price: 1200, gold: 40 },
  staff: { slot: 'weapon', icon: '🔮', name: 'Feuerstab', price: 3000, gold: 60, text: 'Speit Funken, wenn er sich freut.' },
  pearls: { slot: 'neck', icon: '📿', name: 'Perlenkette', price: 200, xp: 10 },
  spikes: { slot: 'neck', icon: '⛓️', name: 'Stachelhalsband', price: 400, xp: 15 },
  goldchain: { slot: 'neck', icon: '🥇', name: 'Goldkette', price: 900, xp: 25 },
  amulet: { slot: 'neck', icon: '❤️‍🔥', name: 'Rubinamulett', price: 2000, xp: 40 },
  bow: { slot: 'head', icon: '🎀', name: 'Schleife', price: 80, text: 'Niedlich. Sehr niedlich.' },
  party: { slot: 'head', icon: '🥳', name: 'Partyhut', price: 120, text: 'Jeder Sieg ist eine Party.' },
  viking: { slot: 'head', icon: '⛑️', name: 'Wikingerhelm', price: 600, text: 'Für echte Nordmänner der Eröffnung.' },
  wizard: { slot: 'head', icon: '🧙', name: 'Zauberhut', price: 1000, text: 'Kennt alle Varianten auswendig. Angeblich.' },
  crown: { slot: 'head', icon: '👑', name: 'Krone', price: 4000, text: 'Reine Angabe. Lohnt sich trotzdem.' },
};
export const SLOTS = [
  { id: 'armor', name: 'Rüstung', icon: '🛡️' },
  { id: 'weapon', name: 'Waffen', icon: '⚔️' },
  { id: 'neck', name: 'Schmuck', icon: '📿' },
  { id: 'head', name: 'Kopf', icon: '🎩' },
];
export const itemEffect = (it) => [it.hearts ? `+${it.hearts} ❤ im Kampf` : '', it.gold ? `+${it.gold} % Gold` : '', it.xp ? `+${it.xp} % XP` : ''].filter(Boolean).join(' · ') || 'nur für die Optik';
const eqBonus = (d, key) => Object.values(d.eq || {}).reduce((n, id) => n + ((ITEMS[id] || {})[key] || 0), 0);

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
  return {
    name: 'Funki', named: false, xp: 0, level: 1, gold: 50, food: {}, wins: 0, perfect: 0, losses: 0, foes: {}, fam: {},
    fav: FAVS[Math.floor(Math.random() * FAVS.length)], fullUntil: Date.now() + 24 * H, inv: [], eq: {}, fed: 0, fedAt: 0, born: Date.now(),
  };
}
export function ensure(settings) {
  if (!settings.dragon || typeof settings.dragon !== 'object') settings.dragon = freshDragon();
  const d = settings.dragon;
  const f = freshDragon();
  for (const k of Object.keys(f)) if (d[k] == null) d[k] = f[k];
  return d;
}
export const NAME_IDEAS = ['Funki', 'Glut', 'Brutzel', 'Schuppi', 'Zündi', 'Krümel', 'Rauchwolke', 'Gambit'];
export const heartsOf = (d) => stageOf(d.level).hearts + eqBonus(d, 'hearts');
export const goldBonus = (d) => eqBonus(d, 'gold');
export const xpBonus = (d) => eqBonus(d, 'xp');
export const foodCount = (d) => Object.values(d.food || {}).reduce((a, b) => a + b, 0);

function addXp(d, xp) {
  const before = stageOf(d.level).id;
  d.xp += xp;
  let ups = 0;
  while (d.xp >= xpForLevel(d.level)) { d.xp -= xpForLevel(d.level); d.level++; ups++; }
  return { levelUps: ups, evolved: stageOf(d.level).id !== before ? stageOf(d.level) : null };
}

/**
 * Ergebnis eines Kampfs gegen einen Wächter (guardFor). errors = Fehler in der Variante.
 * Beute: XP (Level steigt automatisch) und Gold – beides nach Level des Gegners.
 * Jede Variante mit Fehlern macht den Wächter 1 Level stärker (bei K.o. 2).
 */
export function resolveFight(d, guard, errors, rnd = Math.random) {
  const hearts = heartsOf(d);
  const L = guard.level;
  let outcome, xp, gold, treasure = 0;
  if (errors === 0) { outcome = 'perfect'; xp = L; gold = 2 * L; if (rnd() < 0.07) treasure = 20 + Math.round(rnd() * 4) * 10; }
  else if (errors < hearts) { outcome = 'win'; xp = Math.ceil(L / 2); gold = L; }
  else { outcome = 'loss'; xp = 1; gold = 0; }
  xp = Math.round(xp * (1 + xpBonus(d) / 100));
  gold = Math.round(gold * (1 + goldBonus(d) / 100)) + treasure;
  d.foes = d.foes || {};
  const rec = d.foes[guard.key] || (d.foes[guard.key] = { lv: 0, w: 0, l: 0 });
  let levelUp = 0;
  if (errors > 0) { levelUp = outcome === 'loss' ? 2 : 1; rec.lv += levelUp; }
  if (outcome === 'loss') { d.losses++; rec.l++; } else { d.wins++; rec.w++; if (outcome === 'perfect') d.perfect++; }
  d.gold += gold;
  return { outcome, xp, gold, treasure, levelUp, ...addXp(d, xp) };
}

// ---------- Hunger ----------
/** Stunden, die der Drache noch satt ist (negativ = so lange schon hungrig) */
export const fullHours = (d, now = Date.now()) => ((d.fullUntil || now) - now) / H;
export function hunger(d, now = Date.now()) {
  const hrs = fullHours(d, now);
  if (hrs > 24) return { id: 'stuffed', label: 'Pappsatt', hrs };
  if (hrs > 0) return { id: 'ok', label: 'Satt', hrs };
  if (hrs > -24) return { id: 'hungry', label: 'Hungrig', hrs };
  return { id: 'grumpy', label: 'Bockig vor Hunger', hrs };
}
/** Füttert: gekauft (fromStock=false) oder aus altem Vorrat. Gibt { ok, msg } zurück. */
export function feed(d, foodId, fromStock = false) {
  const f = FOODS[foodId];
  if (!f) return { ok: false };
  const now = Date.now();
  if ((d.fullUntil || 0) - now >= MAX_FULL - 2 * H) return { ok: false, msg: 'full' };
  if (fromStock) {
    if (!d.food[foodId]) return { ok: false };
    d.food[foodId]--; if (!d.food[foodId]) delete d.food[foodId];
  } else {
    if (d.gold < f.price) return { ok: false, msg: 'gold' };
    d.gold -= f.price;
  }
  d.fullUntil = Math.min(now + MAX_FULL, Math.max(d.fullUntil || 0, now) + f.hours * H);
  d.fed++; d.fedAt = now;
  return { ok: true, fav: foodId === d.fav };
}

// ---------- Laden ----------
export function buy(d, id) {
  const it = ITEMS[id];
  if (!it || d.inv.includes(id) || d.gold < it.price) return false;
  d.gold -= it.price; d.inv.push(id); d.eq[it.slot] = id;
  return true;
}
export function toggleEquip(d, id) {
  const it = ITEMS[id];
  if (!it || !d.inv.includes(id)) return;
  if (d.eq[it.slot] === id) delete d.eq[it.slot]; else d.eq[it.slot] = id;
}

// ---------- Laune ----------
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export function mood(d, due) {
  const hu = hunger(d);
  const fav = FOODS[d.fav];
  if (hu.id === 'grumpy') return pick(['Hmpf. Ich rede nicht mit dir. 😤', 'Kein Essen, kein Feuer. So einfach ist das. 😠', 'Ich streike! Erst was zu futtern.', `Pff. Andere Drachen kriegen ${fav.name}. 😒`, 'Ich bin nicht bockig. Ich bin HUNGRIG. 💢']);
  if (hu.id === 'hungry') return pick(['Mein Bauch knurrt … 🥺', `Ich hätte sooo Lust auf ${fav.icon} ${fav.name} …`, 'Gibt es heute noch was zu essen?', 'Mir ist ganz flau im Bauch …']);
  if (due) return pick([`${due} Variante${due === 1 ? '' : 'n'} warten. Ich will kämpfen! 🔥`, 'Los, lass uns ein paar Gegner verhauen!', 'Ich spüre Gold in der Luft … 🪙']);
  if (hu.id === 'stuffed') return pick(['Pappsatt und kampfbereit! 💪', '*rülps* Pardon. 💨', `${fav.name}! Bestes Essen der Welt. 😋`]);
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
export function dragonSVG(stage, { mini = false, eq = {} } = {}) {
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

  // Rüstung (aus dem Laden)
  const ARMOR = { vest: ['#8a5a32', '#4f321a'], bronze: ['#c98a45', '#8a5626'], steel: ['#b9c3cc', '#6a7680'], goldarmor: ['#ffd24a', '#b8860b'], mithril: ['#a8e8ff', '#3f8fb5'] };
  if (ARMOR[eq.armor]) {
    const metal = ARMOR[eq.armor];
    out.push(`<g clip-path="url(#${id}b)"><path d="M${f1(bcx - brx * 0.5)} ${f1(by - bry * 0.62)} Q${f1(bcx + brx * 0.25)} ${f1(by - bry * 0.8)} ${f1(bcx + brx * 0.62)} ${f1(by - bry * 0.3)} L${f1(bcx + brx * 0.55)} ${f1(by + bry * 0.35)} Q${f1(bcx)} ${f1(by + bry * 0.62)} ${f1(bcx - brx * 0.42)} ${f1(by + bry * 0.25)} Z" fill="${metal[0]}" stroke="${metal[1]}" stroke-width="2.5"/>`);
    if (eq.armor === 'vest') {
      out.push(`<path d="M${f1(bcx - brx * 0.38)} ${f1(by - bry * 0.45)} Q${f1(bcx + brx * 0.2)} ${f1(by - bry * 0.62)} ${f1(bcx + brx * 0.5)} ${f1(by - bry * 0.2)} M${f1(bcx - brx * 0.3)} ${f1(by + bry * 0.18)} Q${f1(bcx)} ${f1(by + bry * 0.45)} ${f1(bcx + brx * 0.45)} ${f1(by + bry * 0.22)}" stroke="#e8c79a" stroke-width="1.4" stroke-dasharray="3 3" fill="none"/>`);
      out.push(`<circle cx="${f1(bcx + brx * 0.1)}" cy="${f1(by - bry * 0.15)}" r="2.6" fill="#e8c79a"/><circle cx="${f1(bcx + brx * 0.12)}" cy="${f1(by + bry * 0.12)}" r="2.6" fill="#e8c79a"/>`);
    } else {
      out.push(`<path d="M${f1(bcx - brx * 0.3)} ${f1(by - bry * 0.1)} Q${f1(bcx + brx * 0.1)} ${f1(by)} ${f1(bcx + brx * 0.5)} ${f1(by - bry * 0.12)}" stroke="${metal[1]}" stroke-width="2" fill="none"/>`);
      for (const [dx, dy] of [[-0.3, -0.42], [0.35, -0.4], [-0.22, 0.12], [0.38, 0.12]]) out.push(`<circle cx="${f1(bcx + brx * dx)}" cy="${f1(by + bry * dy)}" r="2.2" fill="${metal[1]}"/>`);
      out.push(`<path d="M${f1(bcx - brx * 0.2)} ${f1(by - bry * 0.55)} Q${f1(bcx + brx * 0.15)} ${f1(by - bry * 0.62)} ${f1(bcx + brx * 0.35)} ${f1(by - bry * 0.42)}" stroke="#fff" stroke-width="2.4" fill="none" opacity=".45" stroke-linecap="round"/>`);
      if (eq.armor === 'mithril') for (const [dx, dy] of [[0.05, -0.3], [0.3, 0.2], [-0.25, -0.05]]) out.push(`<path d="M${f1(bcx + brx * dx)} ${f1(by + bry * dy - 4)} l1.2 2.8 l2.8 1.2 l-2.8 1.2 l-1.2 2.8 l-1.2 -2.8 l-2.8 -1.2 l2.8 -1.2 Z" fill="#fff"/>`);
    }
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
  if (eq.weapon) {
    const k = 0.8 + s * 0.08;
    const W = {
      woodsword: `<rect x="-3" y="-38" width="6" height="32" rx="1" fill="#c99a62" stroke="#6b4423" stroke-width="1.6"/><path d="M-3 -38 L0 -45 L3 -38 Z" fill="#c99a62" stroke="#6b4423" stroke-width="1.6"/><rect x="-8" y="-7" width="16" height="4" rx="1.5" fill="#8a5a32" stroke="#4f321a" stroke-width="1.2"/><rect x="-2" y="-3" width="4" height="11" fill="#6b4423"/>`,
      sword: `<path d="M-3.2 -7 L-3.2 -46 L0 -54 L3.2 -46 L3.2 -7 Z" fill="#e6ecf1" stroke="#6a7680" stroke-width="1.6"/><path d="M0 -48 L0 -9" stroke="#aab5bf" stroke-width="1"/><rect x="-10" y="-8" width="20" height="4.5" rx="2" fill="#e0b030" stroke="#8a6a10" stroke-width="1.2"/><rect x="-2" y="-3.5" width="4" height="11" fill="#5a3a1e"/><circle cx="0" cy="9" r="3" fill="#e0b030" stroke="#8a6a10" stroke-width="1"/>`,
      axe: `<rect x="-2.2" y="-50" width="4.4" height="60" rx="2" fill="#7a4a24" stroke="#4f321a" stroke-width="1.2"/><path d="M2 -48 Q24 -54 25 -32 Q15 -36 2 -30 Z" fill="#d7dde2" stroke="#6a7680" stroke-width="1.6"/><path d="M-2 -46 Q-14 -48 -14 -36 Q-8 -38 -2 -34 Z" fill="#d7dde2" stroke="#6a7680" stroke-width="1.6"/>`,
      staff: `<rect x="-2.2" y="-54" width="4.4" height="66" rx="2" fill="#6b4423" stroke="#3d2612" stroke-width="1.2"/><circle cx="0" cy="-60" r="11" fill="#ff7a2a" opacity=".3"/><circle cx="0" cy="-60" r="7" fill="#ffb347" stroke="#c4501a" stroke-width="1.6"/><circle cx="-2" cy="-62" r="2.2" fill="#fff6c8"/><path d="M-4 -54 Q0 -50 4 -54" stroke="#e0b030" stroke-width="2" fill="none"/>`,
    }[eq.weapon];
    if (W) out.push(`<g class="weapon" transform="translate(${f1(ax + 13)} ${f1(ay + 10)}) rotate(40) scale(${f1(k)})">${W}</g>`);
  }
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
  // Kopfschmuck (aus dem Laden)
  const tx = hx - hr * 0.08, ty = hy - hr * 0.9;
  const HEAD = {
    crown: `<g transform="rotate(-12 ${f1(tx)} ${f1(ty)})"><path d="M${f1(tx - 13)} ${f1(ty + 4)} L${f1(tx - 15)} ${f1(ty - 12)} L${f1(tx - 7)} ${f1(ty - 4)} L${f1(tx)} ${f1(ty - 16)} L${f1(tx + 7)} ${f1(ty - 4)} L${f1(tx + 15)} ${f1(ty - 12)} L${f1(tx + 13)} ${f1(ty + 4)} Z" fill="#ffd24a" stroke="#9c6f00" stroke-width="2" stroke-linejoin="round"/><circle cx="${f1(tx)}" cy="${f1(ty - 1)}" r="3" fill="#e0457b"/><circle cx="${f1(tx - 8)}" cy="${f1(ty + 0.5)}" r="1.8" fill="#4fb3e8"/><circle cx="${f1(tx + 8)}" cy="${f1(ty + 0.5)}" r="1.8" fill="#4fb3e8"/></g>`,
    bow: `<g transform="translate(${f1(hx + hr * 0.18)} ${f1(hy - hr * 0.92)}) rotate(-15)"><path d="M0 0 L-11 -7 L-11 7 Z M0 0 L11 -7 L11 7 Z" fill="#ff7aa8" stroke="#b83b6a" stroke-width="1.6" stroke-linejoin="round"/><circle r="3.4" fill="#ff9ec0" stroke="#b83b6a" stroke-width="1.4"/></g>`,
    party: `<g transform="translate(${f1(tx + 2)} ${f1(ty + 2)}) rotate(-14)"><path d="M-11 0 L0 -28 L11 0 Z" fill="#6aa8ff" stroke="#2c4f8a" stroke-width="1.6" stroke-linejoin="round"/><path d="M-7 -9 L7 -9 M-4 -18 L4 -18" stroke="#ff7aa8" stroke-width="3"/><circle cy="-29" r="4" fill="#ffd24a" stroke="#9c6f00" stroke-width="1.2"/></g>`,
    viking: `<g transform="translate(${f1(tx + 1)} ${f1(ty + 5)}) rotate(-10)"><path d="M-17 0 Q-16 -19 0 -20 Q16 -19 17 0 Z" fill="#9aa4ad" stroke="#4d565e" stroke-width="1.8"/><rect x="-18" y="-3" width="36" height="5" rx="2" fill="#c98a45" stroke="#6b4423" stroke-width="1.2"/><path d="M-15 -8 Q-27 -12 -25 -28 Q-19 -17 -12 -14 Z M15 -8 Q27 -12 25 -28 Q19 -17 12 -14 Z" fill="#f6ead0" stroke="#4d565e" stroke-width="1.5"/><circle cx="0" cy="-10" r="2" fill="#6a7680"/></g>`,
    wizard: `<g transform="translate(${f1(tx + 1)} ${f1(ty + 4)}) rotate(-12)"><ellipse rx="20" ry="5" fill="#5b3c9e" stroke="#2c1b52" stroke-width="1.6"/><path d="M-12 -2 Q-6 -20 2 -34 Q8 -40 14 -36 Q6 -30 9 -2 Z" fill="#6c4bb8" stroke="#2c1b52" stroke-width="1.6" stroke-linejoin="round"/><path d="M-3 -14 l1 2.4 l2.4 1 l-2.4 1 l-1 2.4 l-1 -2.4 l-2.4 -1 l2.4 -1 Z M5 -24 l.8 1.8 l1.8 .8 l-1.8 .8 l-.8 1.8 l-.8 -1.8 l-1.8 -.8 l1.8 -.8 Z" fill="#ffd24a"/></g>`,
  };
  if (HEAD[eq.head]) out.push(HEAD[eq.head]);
  out.push('</g>');

  // Halsschmuck (aus dem Laden)
  if (eq.neck) {
    const mx = (nk0[0] + nk1[0]) / 2 + 2, my = (nk0[1] + nk1[1]) / 2 + 4;
    const w = hr * 0.62;
    const band = [];
    if (eq.neck === 'spikes') {
      band.push(`<rect x="${f1(mx - w)}" y="${f1(my - 4)}" width="${f1(w * 2)}" height="8" rx="4" fill="#4a2f1d" stroke="${c.ink}" stroke-width="1.6"/>`);
      for (let i = -1; i <= 1; i++) band.push(`<path d="M${f1(mx + i * w * 0.6 - 3.5)} ${f1(my - 3)} L${f1(mx + i * w * 0.6)} ${f1(my - 11)} L${f1(mx + i * w * 0.6 + 3.5)} ${f1(my - 3)} Z" fill="#cfd6dc" stroke="${c.ink}" stroke-width="1.2"/>`);
    } else if (eq.neck === 'pearls') {
      for (let i = 0; i < 6; i++) band.push(`<circle cx="${f1(mx - w + (i + 0.5) * (w * 2 / 6))}" cy="${f1(my)}" r="3.4" fill="#fffaf2" stroke="#b9a98c" stroke-width="1"/>`);
    } else {
      for (let i = 0; i < 7; i++) band.push(`<ellipse cx="${f1(mx - w + (i + 0.5) * (w * 2 / 7))}" cy="${f1(my)}" rx="3" ry="2.2" fill="none" stroke="#e0b030" stroke-width="1.8"/>`);
    }
    out.push(`<g transform="rotate(42 ${f1(mx)} ${f1(my)})">${band.join('')}</g>`);
    const px = mx + 4, py = my + w * 0.75;
    if (eq.neck === 'goldchain') out.push(`<circle cx="${f1(px)}" cy="${f1(py)}" r="5" fill="#ffd24a" stroke="#9c6f00" stroke-width="1.5"/><text x="${f1(px)}" y="${f1(py + 2.5)}" font-size="7" text-anchor="middle" fill="#9c6f00" font-weight="700">♞</text>`);
    if (eq.neck === 'amulet') out.push(`<path d="M${f1(mx - 4)} ${f1(my + 2)} L${f1(px)} ${f1(py - 5)} L${f1(mx + 7)} ${f1(my - 2)}" stroke="#e0b030" stroke-width="1.4" fill="none"/><path d="M${f1(px)} ${f1(py - 7)} L${f1(px + 6)} ${f1(py)} L${f1(px)} ${f1(py + 8)} L${f1(px - 6)} ${f1(py)} Z" fill="#e0457b" stroke="#9c6f00" stroke-width="1.6"/><circle cx="${f1(px - 1.5)}" cy="${f1(py - 2)}" r="1.5" fill="#ffd0de"/>`);
  }

  // Feuer (nur beim Angriff sichtbar)
  const mx = ox + srx * 0.95, my = sy + sry * 0.25;
  out.push(`<g class="fire" style="transform-origin:${f1(mx)}px ${f1(my)}px"><path d="M${f1(mx)} ${f1(my)} Q${f1(mx + 30)} ${f1(my - 26)} ${f1(mx + 66)} ${f1(my - 8)} Q${f1(mx + 46)} ${f1(my)} ${f1(mx + 70)} ${f1(my + 10)} Q${f1(mx + 30)} ${f1(my + 26)} ${f1(mx)} ${f1(my)} Z" fill="url(#${id}f)"/></g>`);
  // Rauchwölkchen für das Baby
  out.push(`<g class="puff"><circle cx="${f1(mx + 8)}" cy="${f1(my - 4)}" r="5" fill="#d9d4cc"/><circle cx="${f1(mx + 16)}" cy="${f1(my - 9)}" r="6.5" fill="#e8e3da"/><circle cx="${f1(mx + 25)}" cy="${f1(my - 5)}" r="5" fill="#d9d4cc"/></g>`);

  return `<svg class="dragon-svg s${s}${mini ? ' mini' : ''}" viewBox="-30 -20 260 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${out.join('')}</svg>`;
}
