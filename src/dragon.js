import { pickLine, react, ageOf, AGES } from './dragon-voice.js';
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

// ---------- Ausrüstung (nur Optik) ----------
export const ITEMS = {
  vest: { slot: 'armor', icon: '🦺', name: 'Lederweste', price: 150, text: 'Sieht verwegen aus.' },
  bronze: { slot: 'armor', icon: '🛡️', name: 'Bronzeplatte', price: 400, text: 'Glänzt in der Sonne.' },
  steel: { slot: 'armor', icon: '🛡️', name: 'Stahlpanzer', price: 1000, text: 'Schwer, glänzend, unkaputtbar.' },
  goldarmor: { slot: 'armor', icon: '🛡️', name: 'Goldrüstung', price: 2500, text: 'Für Drachen mit Geschmack.' },
  mithril: { slot: 'armor', icon: '💠', name: 'Mithrilpanzer', price: 5000, text: 'Leicht wie eine Feder, hart wie ein Endspiel.' },
  woodsword: { slot: 'weapon', icon: '🗡️', name: 'Holzschwert', price: 100, text: 'Zum Üben.' },
  sword: { slot: 'weapon', icon: '⚔️', name: 'Ritterschwert', price: 500, text: 'Klassisch. Wie das Damengambit.' },
  axe: { slot: 'weapon', icon: '⚒️', name: 'Streitaxt', price: 1200, text: 'Für kompromisslose Eröffnungen.' },
  staff: { slot: 'weapon', icon: '🔮', name: 'Feuerstab', price: 3000, text: 'Speit Funken, wenn er sich freut.' },
  pearls: { slot: 'neck', icon: '📿', name: 'Perlenkette', price: 200, text: 'Ganz schön schick.' },
  spikes: { slot: 'neck', icon: '⛓️', name: 'Stachelhalsband', price: 400, text: 'Ganz schön gefährlich.' },
  goldchain: { slot: 'neck', icon: '🥇', name: 'Goldkette', price: 900, text: 'Mit Springer-Anhänger.' },
  amulet: { slot: 'neck', icon: '💎', name: 'Rubinamulett', price: 2000, text: 'Funkelt geheimnisvoll.' },
  bow: { slot: 'head', icon: '🎀', name: 'Schleife', price: 80, text: 'Niedlich. Sehr niedlich.' },
  party: { slot: 'head', icon: '🥳', name: 'Partyhut', price: 120, text: 'Jeder Sieg ist eine Party.' },
  viking: { slot: 'head', icon: '⛑️', name: 'Wikingerhelm', price: 600, text: 'Für echte Nordmänner der Eröffnung.' },
  wizard: { slot: 'head', icon: '🧙', name: 'Zauberhut', price: 1000, text: 'Kennt alle Varianten auswendig. Angeblich.' },
  crown: { slot: 'head', icon: '👑', name: 'Krone', price: 4000, text: 'Reine Angabe. Lohnt sich trotzdem.' },
  // Nur als Schatz aus Dungeons (erster Sieg)
  mossvest: { slot: 'armor', icon: '🌿', name: 'Moosweste', dungeon: true, text: 'Aus dem Kellergewölbe. Riecht leicht modrig.' },
  silkbow: { slot: 'head', icon: '🕸️', name: 'Spinnenseiden-Schleife', dungeon: true, text: 'Gewebt von der Königin der Spinnenhöhle.' },
  leafcrown: { slot: 'head', icon: '🍃', name: 'Blätterkrone', dungeon: true, text: 'Der verfluchte Wald hat dich akzeptiert.' },
  bonechain: { slot: 'neck', icon: '🦴', name: 'Knochenkette', dungeon: true, text: 'Ein Andenken aus der Krypta.' },
  lavasword: { slot: 'weapon', icon: '🔥', name: 'Lavaklinge', dungeon: true, text: 'Im Lavaschlund geschmiedet. Noch warm.' },
  icecrown: { slot: 'head', icon: '❄️', name: 'Eiskrone', dungeon: true, text: 'Schmilzt nie. Auch nicht im Zeitnot.' },
  shadowarmor: { slot: 'armor', icon: '🌑', name: 'Schattenpanzer', dungeon: true, text: 'Aus dem Schattenturm. Unheimlich schick.' },
  gmcrown: { slot: 'head', icon: '♛', name: 'Großmeisterkrone', dungeon: true, text: 'Nur wer den Hort des Großmeisters bezwingt, darf sie tragen.' },
};
export const SLOTS = [
  { id: 'armor', name: 'Rüstung', icon: '🛡️' },
  { id: 'weapon', name: 'Waffen', icon: '⚔️' },
  { id: 'neck', name: 'Schmuck', icon: '📿' },
  { id: 'head', name: 'Kopf', icon: '🎩' },
];

// ---------- Spielzeug (gegen Langeweile) ----------
// Einmal kaufen, dann beliebig oft spielen – jedes Spielzeug wird aber für 8 Stunden langweilig.
export const MAX_FUN = 48 * H;
export const TOY_COOLDOWN = 8 * H;
export const TOYS = {
  yarn: { icon: '🧶', name: 'Wollknäuel', price: 30, hours: 4 },
  balloon: { icon: '🎈', name: 'Luftballon', price: 40, hours: 4 },
  ball: { icon: '⚽', name: 'Ball', price: 70, hours: 6 },
  teddy: { icon: '🧸', name: 'Teddy', price: 120, hours: 8 },
  puzzle: { icon: '🧩', name: 'Puzzle', price: 150, hours: 8 },
  drum: { icon: '🥁', name: 'Trommel', price: 200, hours: 10 },
  chess: { icon: '♟️', name: 'Mini-Schachbrett', price: 250, hours: 12 },
  dice: { icon: '🎲', name: 'Würfelspiel', price: 300, hours: 12 },
  console: { icon: '🎮', name: 'Spielkonsole', price: 600, hours: 18 },
};
function addFun(d, hours) {
  const now = Date.now();
  d.funUntil = Math.min(now + MAX_FUN, Math.max(d.funUntil || 0, now) + hours * H);
}
export const toyReady = (d, id, now = Date.now()) => now - ((d.toys || {})[id] || 0) >= TOY_COOLDOWN;
export function buyToy(d, id) {
  const t = TOYS[id];
  if (!t || (d.toyInv || []).includes(id) || d.gold < t.price) return false;
  d.gold -= t.price; d.toyInv.push(id);
  return true;
}
export function play(d, id) {
  if (!TOYS[id] || !d.toyInv.includes(id) || !toyReady(d, id)) return null;
  d.toys[id] = Date.now();
  addFun(d, TOYS[id].hours);
  return TOYS[id];
}
export const funHours = (d, now = Date.now()) => ((d.funUntil || now) - now) / H;
export function boredom(d, now = Date.now()) {
  const hrs = funHours(d, now);
  if (hrs > 12) return { id: 'happy', label: 'Gut gelaunt', hrs };
  if (hrs > 0) return { id: 'ok', label: 'Zufrieden', hrs };
  if (hrs > -24) return { id: 'bored', label: 'Gelangweilt', hrs };
  return { id: 'sulky', label: 'Beleidigt vor Langeweile', hrs };
}

// ---------- Werte & Aktivitäten ----------
export const STATS = [
  { id: 'str', name: 'Stärke', icon: '💪', title: 'Kraftprotz' },
  { id: 'iq', name: 'IQ', icon: '🧠', title: 'Schlaukopf' },
  { id: 'cls', name: 'Klasse', icon: '🎩', title: 'Gentleman-Drache' },
  { id: 'wis', name: 'Weisheit', icon: '🦉', title: 'Weiser' },
  { id: 'fun', name: 'Humor', icon: '😂', title: 'Spaßvogel' },
];
export const STAT_MAX = 100;
export const ACTIVITIES = [
  { id: 'gym', name: 'Gym', icon: '🏋️', stat: 'str', price: 40, hunger: 3, doing: 'stemmt Gewichte', done: ['Puh! Guck dir diese Muskeln an! 💪', 'Ich hab die Hantel fast hochbekommen!'] },
  { id: 'school', name: 'Schule', icon: '🏫', stat: 'iq', price: 50, hunger: 1, doing: 'büffelt Eröffnungstheorie', done: ['Ich weiß jetzt, was eine Zugumstellung ist! 🧠', 'Die Lehrerin sagt, ich bin ein Naturtalent.'] },
  { id: 'theater', name: 'Theater', icon: '🎭', stat: 'cls', price: 60, hunger: 1, doing: 'probt Hamlet', done: ['Sein oder nicht sein – das ist hier die Eröffnung. 🎭', 'Standing Ovations, Darling!'] },
  { id: 'temple', name: 'Kloster', icon: '🧘', stat: 'wis', price: 55, hunger: 2, doing: 'meditiert auf einem Berg', done: ['Ich habe den inneren Zugzwang gefunden. 🦉', 'Om … Rochade … om …'] },
  { id: 'comedy', name: 'Comedy-Club', icon: '🎤', stat: 'fun', price: 45, hunger: 1, doing: 'tritt im Comedy-Club auf', done: ['Das Publikum hat gelacht! Also … zwei Leute. 😂', 'Ich hab einen neuen Witz über Läufer!'] },
];
export const activityCost = (d, a) => a.price + 3 * ((d.stats || {})[a.stat] || 0);
export function doActivity(d, aid, rnd = Math.random) {
  const a = ACTIVITIES.find((x) => x.id === aid);
  const cost = activityCost(d, a);
  if (!a || d.gold < cost || (d.stats[a.stat] || 0) >= STAT_MAX) return null;
  d.gold -= cost;
  const gain = 2 + Math.floor(rnd() * 3);
  d.stats[a.stat] = Math.min(STAT_MAX, (d.stats[a.stat] || 0) + gain);
  d.fullUntil = (d.fullUntil || Date.now()) - a.hunger * H; // Sport macht hungrig
  addFun(d, 3); // Ausflüge vertreiben die Langeweile
  return { a, gain, line: a.done[Math.floor(rnd() * a.done.length)] };
}
export function personality(d) {
  const st = d.stats || {};
  const sorted = [...STATS].sort((a, b) => (st[b.id] || 0) - (st[a.id] || 0));
  const top = sorted[0];
  if (!(st[top.id] > 4)) return { title: 'Wildfang', top: null };
  return { title: top.title, top };
}

// ---------- Dungeons ----------
export const DUNGEONS = [
  { id: 'cellar', name: 'Kellergewölbe', icon: '🕯️', size: 5, hearts: 5, gold: 60, item: 'mossvest', text: 'Spinnweben, Ratten, ein tropfender Wasserhahn. Ein guter Anfang.' },
  { id: 'spiders', name: 'Spinnenhöhle', icon: '🕸️', size: 6, hearts: 4, gold: 80, item: 'silkbow', text: 'Irgendwas krabbelt hier. Viele irgendwas.' },
  { id: 'forest', name: 'Verfluchter Wald', icon: '🌲', size: 7, hearts: 4, gold: 100, item: 'leafcrown', text: 'Die Bäume flüstern Varianten.' },
  { id: 'crypt', name: 'Versunkene Krypta', icon: '⚰️', size: 7, hearts: 3, gold: 130, item: 'bonechain', text: 'Hier liegen Eröffnungen, die keiner mehr spielt.' },
  { id: 'lava', name: 'Lavaschlund', icon: '🌋', size: 8, hearts: 3, gold: 170, item: 'lavasword', text: 'Heiß. Sehr heiß. Selbst für einen Drachen.' },
  { id: 'ice', name: 'Eisfestung', icon: '❄️', size: 8, hearts: 2, gold: 210, item: 'icecrown', text: 'Kalt, glatt, gnadenlos. Nur noch zwei Herzen.' },
  { id: 'shadow', name: 'Schattenturm', icon: '🌑', size: 9, hearts: 1, gold: 260, item: 'shadowarmor', text: 'Neun Stockwerke voller Schatten. Ab hier ist kein einziger Fehler erlaubt.' },
  { id: 'gm', name: 'Hort des Großmeisters', icon: '👑', size: 10, hearts: 1, gold: 350, item: 'gmcrown', text: 'Das Endlevel. Zehn Wächter, am Ende der stärkste von allen – und kein einziger Fehler erlaubt.' },
];
export const dungeonState = (d, id) => (d.dg || {})[id] || { stars: 0, clears: 0, tries: 0 };
export const dungeonUnlocked = (d, i) => i === 0 || dungeonState(d, DUNGEONS[i - 1].id).clears > 0;
export const starsFor = (dun, heartsLeft) => (heartsLeft >= dun.hearts ? 3 : heartsLeft >= Math.ceil(dun.hearts / 2) ? 2 : 1);
/**
 * Stellt die Gegner für einen Dungeon zusammen.
 * cands: [{ repId, lineKey, ownCount, kind: 'due'|'new'|'other', due, weak }]
 * Erst fällige, dann neue (im Tageslimit), dann zufällige andere (schwache bevorzugt). Der stärkste kommt als Boss ans Ende.
 */
export function buildDungeon(d, dun, cands, rnd = Math.random) {
  const due = cands.filter((x) => x.kind === 'due').sort((a, b) => a.due - b.due);
  const fresh = cands.filter((x) => x.kind === 'new');
  const late = DUNGEONS.indexOf(dun) >= 4; // späte Dungeons holen sich die stärksten Wächter
  const other = cands.filter((x) => x.kind === 'other').map((x) => ({ x, r: rnd() * (1 + (late ? guardFor(d, x.repId, x.lineKey, x.ownCount).level / 4 : x.weak)) })).sort((a, b) => b.r - a.r).map((o) => o.x);
  const picked = [...due, ...fresh, ...other].slice(0, dun.size);
  const withLv = picked.map((x) => ({ ...x, lv: guardFor(d, x.repId, x.lineKey, x.ownCount).level }));
  for (let i = withLv.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [withLv[i], withLv[j]] = [withLv[j], withLv[i]]; }
  let bi = 0; withLv.forEach((x, i) => { if (x.lv > withLv[bi].lv) bi = i; });
  const [boss] = withLv.splice(bi, 1);
  return boss ? [...withLv, { ...boss, boss: true }] : withLv;
}
/** Dungeon beendet. Gibt den Schatz zurück (nur bei Erfolg). */
export function finishDungeon(d, dun, cleared, heartsLeft) {
  d.dg = d.dg || {};
  const st = d.dg[dun.id] || (d.dg[dun.id] = { stars: 0, clears: 0, tries: 0 });
  st.tries++;
  if (!cleared) return null;
  const stars = starsFor(dun, heartsLeft);
  const first = st.clears === 0;
  st.clears++;
  st.stars = Math.max(st.stars, stars);
  const gold = Math.round(dun.gold * (first ? 1 : 0.5) * (0.6 + 0.2 * stars));
  d.gold += gold;
  let item = null;
  if (first && dun.item && !d.inv.includes(dun.item)) { item = dun.item; d.inv.push(item); d.eq[ITEMS[item].slot] = item; }
  return { stars, gold, item, first };
}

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
    fav: FAVS[Math.floor(Math.random() * FAVS.length)], fullUntil: Date.now() + 24 * H, funUntil: Date.now() + 24 * H, toyInv: [], toys: {}, inv: [], eq: {}, stats: {}, dg: {}, fed: 0, fedAt: 0, born: Date.now(),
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
export const FIGHT_HEARTS = 3; // Einzelkampf (Bestiarium, klassisches Training)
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
export function resolveFight(d, guard, errors, { hearts = FIGHT_HEARTS, practice = false, rnd = Math.random } = {}) {
  const L = guard.level;
  let outcome, xp, gold, treasure = 0;
  if (errors === 0) { outcome = 'perfect'; xp = L; gold = 2 * L; if (rnd() < 0.07) treasure = 20 + Math.round(rnd() * 4) * 10; }
  else if (errors < hearts) { outcome = 'win'; xp = Math.ceil(L / 2); gold = L; }
  else { outcome = 'loss'; xp = 1; gold = 0; }
  if (practice) { xp = Math.ceil(xp / 2); gold = Math.floor(gold / 2); treasure = 0; }
  gold += treasure;
  d.foes = d.foes || {};
  const rec = d.foes[guard.key] || (d.foes[guard.key] = { lv: 0, w: 0, l: 0 });
  let levelUp = 0;
  if (errors > 0 && !practice) { levelUp = outcome === 'loss' ? 2 : 1; rec.lv += levelUp; }
  if (outcome === 'loss') { d.losses++; rec.l++; } else { d.wins++; rec.w++; if (outcome === 'perfect') d.perfect++; }
  d.gold += gold;
  // Erster Sieg überhaupt: kleines Geschenk
  let gift = null;
  if (outcome !== 'loss' && d.wins === 1 && !(d.toyInv || []).includes('yarn')) { d.toyInv = d.toyInv || []; d.toyInv.push('yarn'); gift = 'yarn'; }
  return { outcome, xp, gold, treasure, levelUp, gift, ...addXp(d, xp) };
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

// ---------- Sprüche ----------
export function needOf(d) {
  const hu = hunger(d).id, bo = boredom(d).id;
  if (hu === 'grumpy') return 'starving';
  if (bo === 'sulky') return 'sulky';
  if (hu === 'hungry') return 'hungry';
  if (bo === 'bored') return 'bored';
  return null;
}
export function say(d, { view = 'home', due = 0, reps = 1, dungeons = true } = {}, rnd = Math.random) {
  return pickLine({ age: ageOf(stageOf(d.level).id), stats: d.stats, need: needOf(d), fav: FOODS[d.fav].name, due, view, reps, dungeons }, rnd);
}
export const reaction = (d, kind) => react(kind, ageOf(stageOf(d.level).id), { fav: FOODS[d.fav].name });
export const mood = (d, due, view = 'home') => say(d, { view, due }).text;
export const exprFor = (d) => { const n = needOf(d); return n === 'starving' || n === 'sulky' ? 'angry' : n ? 'sad' : 'neutral'; };
export const ageName = (d) => AGES[ageOf(stageOf(d.level).id)];
export { dragonSVG, setExpr, EXPRESSIONS } from './dragon-art.js';
