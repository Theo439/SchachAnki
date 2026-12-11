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
  axe: { slot: 'weapon', icon: '🪓', name: 'Streitaxt', price: 1200, text: 'Für kompromisslose Eröffnungen.' },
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

// ---------- Werte & Aktivitäten ----------
export const STATS = [
  { id: 'str', name: 'Stärke', icon: '💪', title: 'Kraftprotz' },
  { id: 'iq', name: 'IQ', icon: '🧠', title: 'Schlaukopf' },
  { id: 'spd', name: 'Schnelligkeit', icon: '⚡', title: 'Flitzer' },
  { id: 'cls', name: 'Klasse', icon: '🎩', title: 'Gentleman-Drache' },
  { id: 'wis', name: 'Weisheit', icon: '🦉', title: 'Weiser' },
  { id: 'fun', name: 'Humor', icon: '😂', title: 'Spaßvogel' },
];
export const STAT_MAX = 100;
export const ACTIVITIES = [
  { id: 'gym', name: 'Gym', icon: '🏋️', stat: 'str', price: 40, hunger: 3, doing: 'stemmt Gewichte', done: ['Puh! Guck dir diese Muskeln an! 💪', 'Ich hab die Hantel fast hochbekommen!'] },
  { id: 'school', name: 'Schule', icon: '🏫', stat: 'iq', price: 50, hunger: 1, doing: 'büffelt Eröffnungstheorie', done: ['Ich weiß jetzt, was eine Zugumstellung ist! 🧠', 'Die Lehrerin sagt, ich bin ein Naturtalent.'] },
  { id: 'run', name: 'Laufen', icon: '🏃', stat: 'spd', price: 25, hunger: 4, doing: 'dreht Runden im Park', done: ['Neuer Rekord! ⚡', 'Hechel … hechel … nochmal!'] },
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
  { id: 'spiders', name: 'Spinnenhöhle', icon: '🕸️', size: 6, hearts: 5, gold: 80, item: 'silkbow', text: 'Irgendwas krabbelt hier. Viele irgendwas.' },
  { id: 'forest', name: 'Verfluchter Wald', icon: '🌲', size: 6, hearts: 4, gold: 100, item: 'leafcrown', text: 'Die Bäume flüstern Varianten.' },
  { id: 'crypt', name: 'Versunkene Krypta', icon: '⚰️', size: 7, hearts: 4, gold: 130, item: 'bonechain', text: 'Hier liegen Eröffnungen, die keiner mehr spielt.' },
  { id: 'lava', name: 'Lavaschlund', icon: '🌋', size: 8, hearts: 4, gold: 170, item: 'lavasword', text: 'Heiß. Sehr heiß. Selbst für einen Drachen.' },
  { id: 'ice', name: 'Eisfestung', icon: '❄️', size: 8, hearts: 3, gold: 210, item: 'icecrown', text: 'Kalt, glatt, gnadenlos. Ein Fehler und du rutschst aus.' },
  { id: 'shadow', name: 'Schattenturm', icon: '🌑', size: 9, hearts: 3, gold: 260, item: 'shadowarmor', text: 'Neun Stockwerke voller Schatten deiner Varianten.' },
  { id: 'gm', name: 'Hort des Großmeisters', icon: '👑', size: 10, hearts: 3, gold: 350, item: 'gmcrown', text: 'Das Endlevel. Zehn Wächter, am Ende der stärkste von allen.' },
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
  const other = cands.filter((x) => x.kind === 'other').map((x) => ({ x, r: rnd() * (1 + x.weak) })).sort((a, b) => b.r - a.r).map((o) => o.x);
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
    fav: FAVS[Math.floor(Math.random() * FAVS.length)], fullUntil: Date.now() + 24 * H, inv: [], eq: {}, stats: {}, dg: {}, fed: 0, fedAt: 0, born: Date.now(),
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

// ---------- Sprüche: Hunger > Anlass > Persönlichkeit ----------
const pick = (arr, rnd = Math.random) => arr[Math.floor(rnd() * arr.length)];
export const VOICE = {
  str: ['Ich hab heute 200 Kilo gestemmt. Na gut, 20. 💪', 'Gib mir Gegner, ich will meine Muskeln testen!', 'Varianten sind wie Liegestütze: jeden Tag ein paar!', 'Hast du meinen Bizeps gesehen? Hier. Nein, hier.', 'Wer braucht Theorie, wenn man Muckis hat? … Okay, du. Du brauchst Theorie.'],
  iq: ['Wusstest du, dass es mehr mögliche Schachpartien als Atome im Universum gibt? 🧠', 'Spaced Repetition ist wissenschaftlich belegt. Nur so nebenbei.', 'Ich habe Nimzowitsch gelesen. Zweimal. Im Original.', 'Statistisch gesehen ist jetzt ein optimaler Zeitpunkt zum Wiederholen.', 'Interessant: Die meisten Fehler passieren im 7. Zug. Habe ich gerade erfunden, klingt aber gut.'],
  spd: ['Schnell, schnell, nächste Variante! ⚡', 'Ich bin schon dreimal um den Bildschirm gerannt!', 'Blitzschach? Bin dabei! Jetzt sofort!', 'Los los los! Worauf warten wir?', 'Ich war schneller da als du. Wie immer.'],
  cls: ['Man rochiert nicht mit vollem Mund, Darling. 🎩', 'Ein Gentleman-Drache gewinnt mit Stil.', 'Tee? Nein? Dann eben eine Variante.', 'Wie elegant du heute ziehst, ganz entzückend.', 'Bitte nach Ihnen. Nein, wirklich – Weiß beginnt.'],
  wis: ['Wer die Eröffnung ehrt, ist des Mittelspiels wert. 🦉', 'Auch der längste Zugbaum beginnt mit einem Bauern.', 'Geduld, junger Schachspieler. Die Variante kommt zu dir.', 'Ein Fehler ist nur ein Lehrer in Verkleidung.', 'Der weise Drache wiederholt. Der törichte vergisst.'],
  fun: ['Warum spielt der Läufer nie Fußball? Er läuft immer nur schräg! 😂', 'Was macht ein Bauer im Fitnessstudio? Er will Dame werden!', 'Ich wollte einen Schachwitz machen, aber der war mir zu gambitiös.', 'Der Springer ist mein Lieblingskollege – der schlägt so schöne Haken!', 'Warum ist der König so langsam? Er hat immer nur einen Schritt Zeit. Ba-dum-tss! 🥁'],
  base: ['Pieps! Was machen wir heute?', 'Ich hab dich vermisst!', 'Hihi. Ich bin ein Drache. 🐉', 'Wann gehen wir wieder in einen Dungeon?', 'Ich will groß und stark werden!'],
};
const CONTEXT = {
  home: (d, x) => x.due ? [`${x.due} Variante${x.due === 1 ? '' : 'n'} warten. Ab in den Dungeon? ⚔️`, 'Ich rieche Gold in den Dungeons … 🪙'] : ['Alles erledigt für heute! Stolz auf dich. ✨', 'Nichts fällig – Zeit für ein Nickerchen auf meinem Goldhaufen. 💤'],
  edit: () => ['Ooh, neue Züge? Ich bin gespannt!', 'Baust du mir neue Gegner? 😈', 'Hmm, interessante Variante …'],
  spar: () => ['Zeig es der Engine!', 'Ich drück dir alle Krallen! 🤞', 'Die Engine ist auch nur ein Haufen Zahlen. Du schaffst das.'],
  lines: () => ['So viele Varianten … und alle bewacht von Monstern!', 'Welche sitzt am wackeligsten? Die nehmen wir uns vor!'],
  dragon: (d) => [`Schön hier, oder? Mein Zuhause.`, d.gold > 200 ? 'Wir sind reich! Shopping? 🛍️' : 'Ein bisschen Gold mehr wäre schön …'],
};
export function say(d, { view = 'home', due = 0 } = {}, rnd = Math.random) {
  const hu = hunger(d);
  const fav = FOODS[d.fav];
  if (hu.id === 'grumpy') return { text: pick(['Hmpf. Ich rede nicht mit dir. 😤', 'Kein Essen, kein Feuer. So einfach ist das. 😠', 'Ich streike! Erst was zu futtern.', `Pff. Andere Drachen kriegen ${fav.name}. 😒`, 'Ich bin nicht bockig. Ich bin HUNGRIG. 💢'], rnd), expr: 'angry' };
  if (hu.id === 'hungry') return { text: pick(['Mein Bauch knurrt … 🥺', `Ich hätte sooo Lust auf ${fav.icon} ${fav.name} …`, 'Gibt es heute noch was zu essen?', 'Mir ist ganz flau im Bauch …'], rnd), expr: 'sad' };
  const r = rnd();
  const ctx = CONTEXT[view];
  if (ctx && r < 0.4) return { text: pick(ctx(d, { due }), rnd), expr: 'happy' };
  // Persönlichkeit: Werte gewichtet
  const st = d.stats || {};
  const pool = STATS.map((x) => ({ id: x.id, w: (st[x.id] || 0) })).filter((x) => x.w > 0);
  const total = pool.reduce((n, x) => n + x.w, 0);
  if (!total || rnd() < 0.15) return { text: pick(VOICE.base, rnd), expr: 'happy' };
  let k = rnd() * total;
  for (const x of pool) { k -= x.w; if (k <= 0) return { text: pick(VOICE[x.id], rnd), expr: x.id === 'fun' || x.id === 'spd' ? 'happy' : 'neutral' }; }
  return { text: pick(VOICE.base, rnd), expr: 'happy' };
}
export const mood = (d, due, view = 'home') => say(d, { view, due }).text;
export const exprFor = (d) => { const hu = hunger(d).id; return hu === 'grumpy' ? 'angry' : hu === 'hungry' ? 'sad' : 'neutral'; };
export { dragonSVG, setExpr, EXPRESSIONS } from './dragon-art.js';
