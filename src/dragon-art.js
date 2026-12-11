// ======================================================================
// Zeichnung des Drachen – frontal, mit Gesichtsausdrücken und Ausrüstung.
// dragonSVG(stage 0–4, { mini, eq: { armor, weapon, neck, head }, expr })
// Alle Ausdrücke stecken im SVG; sichtbar ist der aus data-expr am <svg>
// (setExpr() ändert ihn, ohne neu zu zeichnen).
// ======================================================================

const P = [
  { hr: 47, hy: 84, brx: 38, bry: 34, by: 150, horn: 7, wing: 30, tail: 26, crest: 0, eye: 1.0 },
  { hr: 45, hy: 80, brx: 42, bry: 37, by: 149, horn: 15, wing: 42, tail: 34, crest: 3, eye: 0.93 },
  { hr: 43, hy: 77, brx: 46, bry: 40, by: 147, horn: 21, wing: 54, tail: 40, crest: 3, eye: 0.86 },
  { hr: 42, hy: 75, brx: 50, bry: 42, by: 146, horn: 27, wing: 62, tail: 46, crest: 5, eye: 0.8 },
  { hr: 42, hy: 75, brx: 52, bry: 43, by: 146, horn: 31, wing: 68, tail: 50, crest: 5, eye: 0.8 },
];
const COL = [
  { body: '#8be0b2', dark: '#5ec08e', belly: '#fcefc4', wing: '#6cc99c', ink: '#24553f', spike: '#f6c76e', horn: '#f6ead0' },
  { body: '#70d29f', dark: '#49ae7e', belly: '#f8e8b4', wing: '#55b887', ink: '#21503b', spike: '#f3b95a', horn: '#f3e4c4' },
  { body: '#56bd8a', dark: '#38956a', belly: '#f1dca6', wing: '#3f9f72', ink: '#1b4532', spike: '#eea94a', horn: '#eedcb8' },
  { body: '#41a377', dark: '#2b7b59', belly: '#e9d39a', wing: '#2e8761', ink: '#163a2a', spike: '#e0973a', horn: '#e9d7b2' },
  { body: '#349470', dark: '#226a4e', belly: '#f2d991', wing: '#25775a', ink: '#123325', spike: '#ffd24a', horn: '#ffd24a' },
];

// Aussehen der Ausrüstung: Form + Farben. Mehrere Items teilen sich eine Form.
export const LOOKS = {
  vest: { shape: 'vest', col: ['#8a5a32', '#4f321a', '#e8c79a'] },
  mossvest: { shape: 'vest', col: ['#5f8f3a', '#2f4f1a', '#c9e69a'] },
  bronze: { shape: 'plate', col: ['#c98a45', '#8a5626'] },
  steel: { shape: 'plate', col: ['#b9c3cc', '#6a7680'] },
  goldarmor: { shape: 'plate', col: ['#ffd24a', '#b8860b'] },
  mithril: { shape: 'plate', col: ['#a8e8ff', '#3f8fb5'], sparkle: '#fff' },
  shadowarmor: { shape: 'plate', col: ['#4b3a6e', '#231834'], sparkle: '#c9a8ff' },
  woodsword: { shape: 'woodsword' },
  sword: { shape: 'sword', col: ['#e6ecf1', '#6a7680'] },
  lavasword: { shape: 'sword', col: ['#ff8a3a', '#a8300f'] },
  axe: { shape: 'axe' },
  staff: { shape: 'staff' },
  pearls: { shape: 'beads', col: ['#fffaf2', '#b9a98c'] },
  bonechain: { shape: 'beads', col: ['#efe6cf', '#8c7d5f'], bones: true },
  spikes: { shape: 'spikes' },
  goldchain: { shape: 'chain' },
  amulet: { shape: 'amulet' },
  bow: { shape: 'bow', col: ['#ff7aa8', '#b83b6a'] },
  silkbow: { shape: 'bow', col: ['#f4f1ff', '#8d86b0'] },
  party: { shape: 'party' },
  viking: { shape: 'viking' },
  wizard: { shape: 'wizard' },
  crown: { shape: 'crown', col: ['#ffd24a', '#9c6f00', '#e0457b'] },
  leafcrown: { shape: 'crown', col: ['#7fcf6a', '#2f6b26', '#ff9ec0'] },
  icecrown: { shape: 'crown', col: ['#bfeeff', '#3f8fb5', '#ffffff'] },
  gmcrown: { shape: 'crown', col: ['#ffd24a', '#9c6f00', '#b678ff'], big: true },
};

export const EXPRESSIONS = ['neutral', 'happy', 'sad', 'angry', 'hurt', 'ko', 'eat', 'sleep', 'wow'];

let uid = 0;
const f = (n) => Math.round(n * 10) / 10;

export function setExpr(el, expr) {
  const svg = el && (el.tagName === 'svg' ? el : el.querySelector('svg.dragon-svg'));
  if (svg) svg.dataset.expr = expr;
}

export function dragonSVG(stage, { mini = false, eq = {}, expr = 'neutral' } = {}) {
  const s = Math.max(0, Math.min(4, stage | 0));
  const p = P[s], c = COL[s];
  const id = 'dg' + (++uid);
  const cx = 100;
  const { hr, hy, brx, bry, by } = p;
  const ink = `stroke="${c.ink}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
  const o = [];

  o.push(`<defs><clipPath id="${id}b"><ellipse cx="${cx}" cy="${by}" rx="${brx}" ry="${bry}"/></clipPath>
    <radialGradient id="${id}a"><stop offset="0" stop-color="#ffd24a" stop-opacity=".5"/><stop offset=".55" stop-color="#b678ff" stop-opacity=".2"/><stop offset="1" stop-color="#b678ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}f" cx=".15" cy=".5"><stop offset="0" stop-color="#fff6b0"/><stop offset=".45" stop-color="#ffb43a"/><stop offset="1" stop-color="#ff5a2a"/></radialGradient></defs>`);

  if (s === 4) o.push(`<circle class="aura" cx="${cx}" cy="${by - 30}" r="100" fill="url(#${id}a)"/>`);
  o.push(`<ellipse cx="${cx}" cy="${f(by + bry + 13)}" rx="${f(brx + 26)}" ry="7" fill="rgba(0,0,0,.28)"/>`);

  // Schwanz (wedelt)
  const t0 = [cx + brx * 0.55, by + bry * 0.55];
  const tc = [cx + brx + p.tail * 0.7, by + bry * 0.95];
  const te = [cx + brx + p.tail * 0.55, by - p.tail * 0.35];
  const tD = `M${f(t0[0])} ${f(t0[1])} Q${f(tc[0])} ${f(tc[1])} ${f(te[0])} ${f(te[1])}`;
  o.push(`<g class="tail" style="transform-origin:${f(t0[0])}px ${f(t0[1])}px"><path d="${tD}" fill="none" stroke="${c.ink}" stroke-width="${16 + s}" stroke-linecap="round"/><path d="${tD}" fill="none" stroke="${c.body}" stroke-width="${11 + s}" stroke-linecap="round"/>`);
  if (s >= 1) { const [x, y] = te, k = 6 + s * 1.4; o.push(`<path d="M${f(x - 4)} ${f(y + 3)} L${f(x - k * 0.6)} ${f(y - k * 1.2)} L${f(x + k * 0.3)} ${f(y - k * 1.7)} L${f(x + k * 0.9)} ${f(y - k * 0.4)} Z" fill="${c.spike}" ${ink}/>`); }
  o.push('</g>');

  // Flügel (links, rechts gespiegelt)
  const A = [cx - brx * 0.5, by - bry * 0.55], w = p.wing;
  const pt = (dx, dy) => `${f(A[0] + dx * w)} ${f(A[1] + dy * w)}`;
  const wingD = `M${pt(0, 0)} L${pt(-0.75, -0.95)} Q${pt(-0.72, -0.55)} ${pt(-1.05, -0.35)} Q${pt(-0.65, -0.18)} ${pt(-0.7, 0.12)} Q${pt(-0.35, 0.05)} ${pt(-0.1, 0.25)} Z`;
  const bones = s >= 1 ? `<path d="M${pt(0, 0)} L${pt(-0.75, -0.95)} M${pt(-0.02, -0.04)} L${pt(-1.05, -0.35)} M${pt(-0.03, 0)} L${pt(-0.7, 0.12)}" stroke="${c.ink}" stroke-width="2" fill="none" opacity=".5"/>` : '';
  const wingG = `<path d="${wingD}" fill="${c.wing}" ${ink}/>${bones}`;
  o.push(`<g class="wing wl" style="transform-origin:${f(A[0])}px ${f(A[1])}px">${wingG}</g>`);
  o.push(`<g transform="translate(200 0) scale(-1 1)"><g class="wing wr" style="transform-origin:${f(A[0])}px ${f(A[1])}px">${wingG}</g></g>`);

  // Körper + Bauch
  o.push(`<ellipse cx="${cx}" cy="${by}" rx="${brx}" ry="${bry}" fill="${c.body}" ${ink}/>`);
  const bcy = by + bry * 0.1;
  o.push(`<g clip-path="url(#${id}b)"><ellipse cx="${cx}" cy="${f(bcy)}" rx="${f(brx * 0.62)}" ry="${f(bry * 0.82)}" fill="${c.belly}"/>`);
  for (let i = -2; i <= 2; i++) { const y = bcy + i * bry * 0.24; o.push(`<path d="M${f(cx - brx * 0.5)} ${f(y)} Q${cx} ${f(y + 5)} ${f(cx + brx * 0.5)} ${f(y)}" stroke="${c.ink}" stroke-width="1.4" fill="none" opacity=".2"/>`); }
  o.push('</g>');

  // Rüstung
  const lk = (k) => LOOKS[eq[k]] || null;
  const ar = lk('armor');
  if (ar) {
    const [fill, edge, acc] = ar.col;
    o.push(`<g clip-path="url(#${id}b)">`);
    if (ar.shape === 'vest') {
      for (const m of [1, -1]) {
        const X = (d) => f(cx + m * d);
        o.push(`<path d="M${X(-brx * 1.05)} ${f(by - bry * 0.8)} L${X(-brx * 0.28)} ${f(by - bry * 0.85)} L${X(-brx * 0.22)} ${f(by + bry * 0.5)} Q${X(-brx * 0.6)} ${f(by + bry * 0.75)} ${X(-brx * 1.05)} ${f(by + bry * 0.2)} Z" fill="${fill}" stroke="${edge}" stroke-width="2.4"/>`);
        o.push(`<path d="M${X(-brx * 0.36)} ${f(by - bry * 0.7)} L${X(-brx * 0.31)} ${f(by + bry * 0.42)}" stroke="${acc}" stroke-width="1.4" stroke-dasharray="3 3"/>`);
      }
      o.push(`<circle cx="${f(cx - brx * 0.3)}" cy="${f(by - bry * 0.2)}" r="2.6" fill="${acc}"/><circle cx="${f(cx - brx * 0.28)}" cy="${f(by + bry * 0.12)}" r="2.6" fill="${acc}"/>`);
    } else {
      o.push(`<path d="M${f(cx - brx * 0.64)} ${f(by - bry * 0.62)} Q${cx} ${f(by - bry * 0.88)} ${f(cx + brx * 0.64)} ${f(by - bry * 0.62)} L${f(cx + brx * 0.56)} ${f(by + bry * 0.3)} Q${cx} ${f(by + bry * 0.82)} ${f(cx - brx * 0.56)} ${f(by + bry * 0.3)} Z" fill="${fill}" stroke="${edge}" stroke-width="2.6"/>`);
      o.push(`<path d="M${f(cx - brx * 0.5)} ${f(by - bry * 0.05)} Q${cx} ${f(by + bry * 0.08)} ${f(cx + brx * 0.5)} ${f(by - bry * 0.05)} M${cx} ${f(by - bry * 0.72)} L${cx} ${f(by + bry * 0.62)}" stroke="${edge}" stroke-width="1.8" fill="none" opacity=".7"/>`);
      for (const [dx, dy] of [[-0.42, -0.5], [0.42, -0.5], [-0.38, 0.18], [0.38, 0.18]]) o.push(`<circle cx="${f(cx + brx * dx)}" cy="${f(by + bry * dy)}" r="2.3" fill="${edge}"/>`);
      o.push(`<path d="M${f(cx - brx * 0.42)} ${f(by - bry * 0.62)} Q${f(cx - brx * 0.2)} ${f(by - bry * 0.72)} ${f(cx - brx * 0.05)} ${f(by - bry * 0.7)}" stroke="#fff" stroke-width="2.6" fill="none" opacity=".45" stroke-linecap="round"/>`);
      if (ar.sparkle) for (const [dx, dy] of [[0.25, -0.35], [-0.25, 0.25], [0.3, 0.35]]) o.push(`<path d="M${f(cx + brx * dx)} ${f(by + bry * dy - 4)} l1.2 2.8 l2.8 1.2 l-2.8 1.2 l-1.2 2.8 l-1.2 -2.8 l-2.8 -1.2 l2.8 -1.2 Z" fill="${ar.sparkle}"/>`);
    }
    o.push('</g>');
  }

  // Füße
  for (const m of [-1, 1]) {
    const fx = cx + m * brx * 0.5, fy = by + bry * 0.9;
    o.push(`<ellipse cx="${f(fx)}" cy="${f(fy)}" rx="${15 + s}" ry="9.5" fill="${c.body}" ${ink}/>`);
    if (s >= 1) for (const dx of [-7, 0, 7]) o.push(`<path d="M${f(fx + dx - 2.5)} ${f(fy + 6)} l2.5 4 l2.5 -4 Z" fill="#fff8e6" stroke="${c.ink}" stroke-width="1"/>`);
    else for (const dx of [-5, 5]) o.push(`<path d="M${f(fx + dx)} ${f(fy + 2)} l0 5" stroke="${c.ink}" stroke-width="1.4" opacity=".4"/>`);
  }

  // Waffe (rechte Hand, vor dem Arm)
  const wp = lk('weapon');
  const handX = cx + brx * 0.9, handY = by + bry * 0.1;
  if (wp) {
    const col = wp.col || [];
    const W = {
      woodsword: `<rect x="-3" y="-38" width="6" height="32" rx="1" fill="#c99a62" stroke="#6b4423" stroke-width="1.6"/><path d="M-3 -38 L0 -45 L3 -38 Z" fill="#c99a62" stroke="#6b4423" stroke-width="1.6"/><rect x="-8" y="-7" width="16" height="4" rx="1.5" fill="#8a5a32" stroke="#4f321a" stroke-width="1.2"/><rect x="-2" y="-3" width="4" height="11" fill="#6b4423"/>`,
      sword: `<path d="M-3.2 -7 L-3.2 -46 L0 -54 L3.2 -46 L3.2 -7 Z" fill="${col[0]}" stroke="${col[1]}" stroke-width="1.6"/><path d="M0 -48 L0 -9" stroke="${col[1]}" stroke-width="1" opacity=".5"/><rect x="-10" y="-8" width="20" height="4.5" rx="2" fill="#e0b030" stroke="#8a6a10" stroke-width="1.2"/><rect x="-2" y="-3.5" width="4" height="11" fill="#5a3a1e"/><circle cx="0" cy="9" r="3" fill="#e0b030" stroke="#8a6a10" stroke-width="1"/>`,
      axe: `<rect x="-2.2" y="-50" width="4.4" height="60" rx="2" fill="#7a4a24" stroke="#4f321a" stroke-width="1.2"/><path d="M2 -48 Q24 -54 25 -32 Q15 -36 2 -30 Z" fill="#d7dde2" stroke="#6a7680" stroke-width="1.6"/><path d="M-2 -46 Q-14 -48 -14 -36 Q-8 -38 -2 -34 Z" fill="#d7dde2" stroke="#6a7680" stroke-width="1.6"/>`,
      staff: `<rect x="-2.2" y="-54" width="4.4" height="66" rx="2" fill="#6b4423" stroke="#3d2612" stroke-width="1.2"/><circle class="orb-glow" cx="0" cy="-60" r="11" fill="#ff7a2a" opacity=".3"/><circle cx="0" cy="-60" r="7" fill="#ffb347" stroke="#c4501a" stroke-width="1.6"/><circle cx="-2" cy="-62" r="2.2" fill="#fff6c8"/>`,
    }[wp.shape];
    if (W) o.push(`<g class="weapon" transform="translate(${f(handX + 2)} ${f(handY + 6)}) rotate(16) scale(${f(0.85 + s * 0.08)})">${W}</g>`);
  }
  // Ärmchen
  for (const m of [-1, 1]) o.push(`<ellipse class="arm ${m < 0 ? 'al' : 'ar'}" cx="${f(cx + m * brx * 0.86)}" cy="${f(by + bry * 0.02)}" rx="8.5" ry="14" transform="rotate(${m * -28} ${f(cx + m * brx * 0.86)} ${f(by + bry * 0.02)})" fill="${c.body}" ${ink}/>`);

  // Kopf: Hörner, Kamm, Ohrflossen, Kopf
  const hrx = hr * 1.1, hry = hr * 0.95;
  for (const m of [-1, 1]) {
    const bx = cx + m * hr * 0.5, byy = hy - hr * 0.74, L = p.horn * 1.55;
    if (s === 0) o.push(`<ellipse cx="${f(bx)}" cy="${f(byy - 3)}" rx="5" ry="6.5" fill="${c.horn}" ${ink}/>`);
    else o.push(`<path d="M${f(bx - m * 7)} ${f(byy + 4)} Q${f(bx + m * L * 0.45)} ${f(byy - L * 0.35)} ${f(bx + m * L * 0.5)} ${f(byy - L)} Q${f(bx + m * L * 0.05)} ${f(byy - L * 0.45)} ${f(bx + m * 6)} ${f(byy - 2)} Z" fill="${s === 4 ? '#ffd24a' : c.horn}" ${ink}/>`);
  }
  for (let i = 0; i < p.crest; i++) {
    const x = cx + (i - (p.crest - 1) / 2) * 9, y = hy - hry + 4, k = 12 + s * 2 - Math.abs(i - (p.crest - 1) / 2) * 2.5;
    o.push(`<path d="M${f(x - 5)} ${f(y + 2)} L${f(x)} ${f(y - k)} L${f(x + 5)} ${f(y + 2)} Z" fill="${c.spike}" ${ink}/>`);
  }
  for (const m of [-1, 1]) {
    const x0 = cx + m * hrx * 0.92, y0 = hy - hr * 0.08;
    o.push(`<g class="ear ${m < 0 ? 'el' : 'er'}" style="transform-origin:${f(x0)}px ${f(y0)}px"><path d="M${f(x0)} ${f(y0 - 11)} Q${f(x0 + m * 20)} ${f(y0 - 18)} ${f(x0 + m * 24)} ${f(y0 - 2)} Q${f(x0 + m * 13)} ${f(y0 + 1)} ${f(x0)} ${f(y0 + 9)} Z" fill="${c.wing}" ${ink}/></g>`);
  }
  o.push(`<g class="headg" style="transform-origin:${cx}px ${f(hy + hry)}px">`);
  o.push(`<ellipse cx="${cx}" cy="${hy}" rx="${f(hrx)}" ry="${f(hry)}" fill="${c.body}" ${ink}/>`);
  // Schnauze, Wangen
  const my = hy + hr * 0.52;
  o.push(`<ellipse cx="${cx}" cy="${f(hy + hr * 0.4)}" rx="${f(hr * 0.44)}" ry="${f(hr * 0.28)}" fill="${c.belly}" opacity=".85"/>`);
  for (const m of [-1, 1]) o.push(`<ellipse cx="${f(cx + m * 6.5)}" cy="${f(hy + hr * 0.3)}" rx="2" ry="1.5" fill="${c.ink}" opacity=".75"/>`);
  for (const m of [-1, 1]) o.push(`<ellipse class="cheek" cx="${f(cx + m * hr * 0.7)}" cy="${f(hy + hr * 0.3)}" rx="${f(hr * 0.16)}" ry="${f(hr * 0.09)}" fill="#ff8fa3" opacity="${s <= 1 ? 0.55 : 0.35}"/>`);

  // Gesichter
  const er = hr * 0.17 * p.eye, eh = hr * 0.21 * p.eye;
  const eyes = [cx - hr * 0.43, cx + hr * 0.43], ey = hy - hr * 0.06;
  const dark = '#1b1410';
  const oval = (x, scale = 1) => `<ellipse cx="${f(x)}" cy="${f(ey)}" rx="${f(er * scale)}" ry="${f(eh * scale)}" fill="${dark}"/><circle cx="${f(x + er * 0.35)}" cy="${f(ey - eh * 0.4)}" r="${f(er * 0.38 * scale)}" fill="${s === 4 ? '#ffe9a0' : '#fff'}"/><circle cx="${f(x - er * 0.35)}" cy="${f(ey + eh * 0.35)}" r="${f(er * 0.18 * scale)}" fill="#fff"/>`;
  const arcUp = (x) => `<path d="M${f(x - er)} ${f(ey + 3)} Q${f(x)} ${f(ey - eh * 1.3)} ${f(x + er)} ${f(ey + 3)}" stroke="${dark}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  const arcDown = (x) => `<path d="M${f(x - er)} ${f(ey)} Q${f(x)} ${f(ey + eh)} ${f(x + er)} ${f(ey)}" stroke="${dark}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const brow = (x, m, inner, outer) => `<path d="M${f(x - m * er * 1.1)} ${f(ey - eh - outer)} L${f(x + m * er * 1.1)} ${f(ey - eh - inner)}" stroke="${c.ink}" stroke-width="${3 + s * 0.3}" stroke-linecap="round"/>`;
  const mouth = (d, extra = '') => `<path d="${d}" stroke="${dark}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${extra}`;
  const catMouth = `M${f(cx - 10)} ${f(my)} Q${f(cx - 5)} ${f(my + 6)} ${cx} ${f(my)} Q${f(cx + 5)} ${f(my + 6)} ${f(cx + 10)} ${f(my)}`;
  const fang = s >= 2 ? `<path d="M${f(cx + 3)} ${f(my + 2)} l2 ${f(3 + s * 0.6)} l2 ${f(-3 - s * 0.6)} Z" fill="#fffaf0" stroke="${dark}" stroke-width="1"/>` : '';
  const X = {};
  X.neutral = `<g class="blink" style="transform-origin:${cx}px ${f(ey)}px">${oval(eyes[0])}${oval(eyes[1])}</g>${s >= 2 ? brow(eyes[0], 1, 2, 5) + brow(eyes[1], -1, 2, 5) : ''}${mouth(catMouth, fang)}`;
  X.happy = `${arcUp(eyes[0])}${arcUp(eyes[1])}<path d="M${f(cx - 12)} ${f(my - 2)} Q${cx} ${f(my + 17)} ${f(cx + 12)} ${f(my - 2)} Z" fill="#6b2a2a" stroke="${dark}" stroke-width="2" stroke-linejoin="round"/><ellipse cx="${cx}" cy="${f(my + 8)}" rx="5.5" ry="3.5" fill="#ff8a9a"/>`;
  X.sad = `${oval(eyes[0], 0.92)}${oval(eyes[1], 0.92)}${brow(eyes[0], 1, 9, 2)}${brow(eyes[1], -1, 9, 2)}${mouth(`M${f(cx - 9)} ${f(my + 5)} Q${cx} ${f(my - 3)} ${f(cx + 9)} ${f(my + 5)}`)}<path class="tear" d="M${f(eyes[1] + er * 0.4)} ${f(ey + eh + 2)} q-4 7 0 10 q4 -3 0 -10 Z" fill="#7cc4ff" stroke="#3a7fc0" stroke-width="1"/>`;
  const lid = (x) => `<path d="M${f(x - er)} ${f(ey - eh * 0.05)} A${f(er)} ${f(eh)} 0 0 0 ${f(x + er)} ${f(ey - eh * 0.05)} Z" fill="${dark}"/><circle cx="${f(x + er * 0.3)}" cy="${f(ey + eh * 0.3)}" r="${f(er * 0.25)}" fill="#fff"/>`;
  X.angry = `${lid(eyes[0])}${lid(eyes[1])}${brow(eyes[0], 1, -1, 7)}${brow(eyes[1], -1, -1, 7)}${mouth(`M${f(cx - 9)} ${f(my + 3)} Q${f(cx - 4.5)} ${f(my - 2)} ${cx} ${f(my + 3)} Q${f(cx + 4.5)} ${f(my - 2)} ${f(cx + 9)} ${f(my + 3)}`)}<g transform="translate(${f(cx + hr * 0.75)} ${f(hy - hr * 0.62)})"><g class="vein"><path d="M-6 -2 Q-2 -2 -2 -6 M2 -6 Q2 -2 6 -2 M6 2 Q2 2 2 6 M-2 6 Q-2 2 -6 2" stroke="#e8433a" stroke-width="2.4" fill="none" stroke-linecap="round"/></g></g>`;
  const chev = (x, m) => `<path d="M${f(x - m * er)} ${f(ey - eh * 0.8)} L${f(x + m * er * 0.7)} ${f(ey)} L${f(x - m * er)} ${f(ey + eh * 0.8)}" stroke="${dark}" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  X.hurt = `${chev(eyes[0], 1)}${chev(eyes[1], -1)}<ellipse cx="${cx}" cy="${f(my + 3)}" rx="5" ry="4" fill="#6b2a2a" stroke="${dark}" stroke-width="2"/><path d="M${f(cx + hr * 0.9)} ${f(hy - hr * 0.5)} q-4 7 0 10 q4 -3 0 -10 Z" fill="#9fd8ff" stroke="#3a7fc0" stroke-width="1"/>`;
  const xEye = (x) => `<path d="M${f(x - er)} ${f(ey - er)} L${f(x + er)} ${f(ey + er)} M${f(x + er)} ${f(ey - er)} L${f(x - er)} ${f(ey + er)}" stroke="${dark}" stroke-width="3.2" stroke-linecap="round"/>`;
  X.ko = `${xEye(eyes[0])}${xEye(eyes[1])}${mouth(`M${f(cx - 10)} ${f(my + 2)} q3 -4 6 0 q3 4 6 0 q3 -4 6 0`)}<path d="M${f(cx + 2)} ${f(my + 2)} q2 8 6 4 l-1 -5 Z" fill="#ff8a9a" stroke="${dark}" stroke-width="1.2"/>`;
  X.eat = `${arcUp(eyes[0])}${arcUp(eyes[1])}<g class="chew" style="transform-origin:${cx}px ${f(my)}px"><ellipse cx="${cx}" cy="${f(my + 2)}" rx="7" ry="4" fill="#6b2a2a" stroke="${dark}" stroke-width="2"/></g>${[-1, 1].map((m) => `<ellipse cx="${f(cx + m * hr * 0.62)}" cy="${f(hy + hr * 0.36)}" rx="${f(hr * 0.2)}" ry="${f(hr * 0.13)}" fill="#ff8fa3" opacity=".6"/>`).join('')}`;
  X.sleep = `${arcDown(eyes[0])}${arcDown(eyes[1])}<ellipse cx="${cx}" cy="${f(my + 2)}" rx="3" ry="2.6" fill="#6b2a2a"/><g class="zzz"><text x="${f(cx + hr * 0.8)}" y="${f(hy - hr * 0.7)}" font-size="13" font-weight="700" fill="#cfe7ff">z</text><text x="${f(cx + hr * 1.05)}" y="${f(hy - hr * 1.0)}" font-size="17" font-weight="700" fill="#cfe7ff">Z</text></g>`;
  X.wow = `<circle cx="${f(eyes[0])}" cy="${f(ey)}" r="${f(er * 0.95)}" fill="${dark}"/><circle cx="${f(eyes[1])}" cy="${f(ey)}" r="${f(er * 0.95)}" fill="${dark}"/><circle cx="${f(eyes[0] + 3)}" cy="${f(ey - 3)}" r="${f(er * 0.4)}" fill="#fff"/><circle cx="${f(eyes[1] + 3)}" cy="${f(ey - 3)}" r="${f(er * 0.4)}" fill="#fff"/>${brow(eyes[0], 1, 10, 8)}${brow(eyes[1], -1, 10, 8)}<ellipse cx="${cx}" cy="${f(my + 4)}" rx="5.5" ry="7" fill="#6b2a2a" stroke="${dark}" stroke-width="2"/>`;
  for (const e of EXPRESSIONS) o.push(`<g class="x x-${e}">${X[e]}</g>`);
  // Narbe (Kriegsdrache)
  if (s === 3) o.push(`<path d="M${f(eyes[0] - er * 0.6)} ${f(ey - eh * 2.1)} L${f(eyes[0] + er * 0.5)} ${f(ey - eh * 1.1)} M${f(eyes[0] - er * 0.4)} ${f(ey - eh * 1.5)} l6 -3 M${f(eyes[0] + er * 0.05)} ${f(ey - eh * 1.25)} l6 -3" stroke="#f3d9c8" stroke-width="2" stroke-linecap="round" opacity=".85"/>`);
  o.push('</g>');

  // Halsschmuck
  const nk = lk('neck');
  if (nk) {
    const ny = hy + hry * 0.92, half = hr * 0.62;
    const P0 = [cx - half, ny - 7], P1 = [cx, ny + 13], P2 = [cx + half, ny - 7];
    const q = (t) => [(1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0], (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1]];
    const path = `M${f(P0[0])} ${f(P0[1])} Q${f(P1[0])} ${f(P1[1])} ${f(P2[0])} ${f(P2[1])}`;
    if (nk.shape === 'beads') for (let i = 0; i <= 8; i++) { const [x, y] = q(i / 8); o.push(nk.bones && i % 2 ? `<rect x="${f(x - 4.5)}" y="${f(y - 2)}" width="9" height="4" rx="2" fill="${nk.col[0]}" stroke="${nk.col[1]}" stroke-width="1"/>` : `<circle cx="${f(x)}" cy="${f(y)}" r="3.6" fill="${nk.col[0]}" stroke="${nk.col[1]}" stroke-width="1"/>`); }
    if (nk.shape === 'spikes') {
      o.push(`<path d="${path}" stroke="${c.ink}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="${path}" stroke="#4a2f1d" stroke-width="7" fill="none" stroke-linecap="round"/>`);
      for (const t of [0.15, 0.38, 0.62, 0.85]) { const [x, y] = q(t); o.push(`<path d="M${f(x - 3.5)} ${f(y + 2)} L${f(x)} ${f(y + 11)} L${f(x + 3.5)} ${f(y + 2)} Z" fill="#cfd6dc" stroke="${c.ink}" stroke-width="1.1"/>`); }
    }
    if (nk.shape === 'chain' || nk.shape === 'amulet') {
      for (let i = 0; i <= 10; i++) { const [x, y] = q(i / 10); o.push(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="2.8" ry="2" fill="none" stroke="#e0b030" stroke-width="1.7"/>`); }
      const [x, y] = q(0.5);
      if (nk.shape === 'chain') o.push(`<circle cx="${f(x)}" cy="${f(y + 8)}" r="6" fill="#ffd24a" stroke="#9c6f00" stroke-width="1.6"/><text x="${f(x)}" y="${f(y + 11)}" font-size="8" text-anchor="middle" fill="#9c6f00" font-weight="700">♞</text>`);
      else o.push(`<path d="M${f(x)} ${f(y + 1)} L${f(x + 7)} ${f(y + 9)} L${f(x)} ${f(y + 19)} L${f(x - 7)} ${f(y + 9)} Z" fill="#e0457b" stroke="#9c6f00" stroke-width="1.6"/><circle cx="${f(x - 2)}" cy="${f(y + 7)}" r="1.8" fill="#ffd0de"/>`);
    }
  }

  // Kopfbedeckung
  const hd = lk('head');
  if (hd) {
    const ty = hy - hry;
    const col = hd.col || [];
    const H = {
      crown: () => { const k = hd.big ? 1.25 : 1; return `<g transform="translate(${cx} ${f(ty + 4)}) scale(${k})"><path d="M-16 4 L-18 -13 L-8 -4 L0 -18 L8 -4 L18 -13 L16 4 Z" fill="${col[0]}" stroke="${col[1]}" stroke-width="2" stroke-linejoin="round"/><circle cx="0" cy="-1" r="3.2" fill="${col[2]}"/><circle cx="-9" cy="0.5" r="1.9" fill="${col[2]}" opacity=".8"/><circle cx="9" cy="0.5" r="1.9" fill="${col[2]}" opacity=".8"/></g>`; },
      bow: () => `<g transform="translate(${f(cx + hr * 0.62)} ${f(ty + hr * 0.28)}) rotate(20)"><path d="M0 0 L-12 -8 L-12 8 Z M0 0 L12 -8 L12 8 Z" fill="${col[0]}" stroke="${col[1]}" stroke-width="1.6" stroke-linejoin="round"/><circle r="3.6" fill="${col[0]}" stroke="${col[1]}" stroke-width="1.4"/></g>`,
      party: () => `<g transform="translate(${f(cx + 8)} ${f(ty + 5)}) rotate(12)"><path d="M-12 0 L0 -30 L12 0 Z" fill="#6aa8ff" stroke="#2c4f8a" stroke-width="1.6" stroke-linejoin="round"/><path d="M-8 -9 L8 -9 M-4.5 -19 L4.5 -19" stroke="#ff7aa8" stroke-width="3"/><circle cy="-31" r="4.2" fill="#ffd24a" stroke="#9c6f00" stroke-width="1.2"/></g>`,
      viking: () => `<g transform="translate(${cx} ${f(ty + 16)})"><path d="M-${f(hr * 0.72)} 0 Q-${f(hr * 0.7)} -26 0 -27 Q${f(hr * 0.7)} -26 ${f(hr * 0.72)} 0 Z" fill="#9aa4ad" stroke="#4d565e" stroke-width="1.8"/><rect x="-${f(hr * 0.75)}" y="-3" width="${f(hr * 1.5)}" height="6" rx="3" fill="#c98a45" stroke="#6b4423" stroke-width="1.2"/><path d="M-${f(hr * 0.66)} -10 Q-${f(hr * 0.66 + 16)} -14 -${f(hr * 0.66 + 12)} -32 Q-${f(hr * 0.66 + 4)} -20 -${f(hr * 0.5)} -18 Z M${f(hr * 0.66)} -10 Q${f(hr * 0.66 + 16)} -14 ${f(hr * 0.66 + 12)} -32 Q${f(hr * 0.66 + 4)} -20 ${f(hr * 0.5)} -18 Z" fill="#f6ead0" stroke="#4d565e" stroke-width="1.5"/><circle cy="-14" r="2.2" fill="#6a7680"/></g>`,
      wizard: () => `<g transform="translate(${cx} ${f(ty + 8)})"><ellipse rx="34" ry="7" fill="#5b3c9e" stroke="#2c1b52" stroke-width="1.6"/><path d="M-17 -3 Q-8 -24 2 -40 Q10 -48 18 -43 Q8 -36 15 -3 Z" fill="#6c4bb8" stroke="#2c1b52" stroke-width="1.6" stroke-linejoin="round"/><path d="M-4 -16 l1.2 2.8 l2.8 1.2 l-2.8 1.2 l-1.2 2.8 l-1.2 -2.8 l-2.8 -1.2 l2.8 -1.2 Z M6 -28 l1 2.2 l2.2 1 l-2.2 1 l-1 2.2 l-1 -2.2 l-2.2 -1 l2.2 -1 Z" fill="#ffd24a"/></g>`,
    }[hd.shape];
    if (H) o.push(H());
  }

  // Feuer (Angriff) und Rauch (Baby)
  const fx0 = cx + 14, fy0 = my + 2;
  o.push(`<g class="fire" style="transform-origin:${f(fx0)}px ${f(fy0)}px"><path d="M${f(fx0)} ${f(fy0)} Q${f(fx0 + 30)} ${f(fy0 - 26)} ${f(fx0 + 70)} ${f(fy0 - 10)} Q${f(fx0 + 50)} ${f(fy0)} ${f(fx0 + 74)} ${f(fy0 + 10)} Q${f(fx0 + 30)} ${f(fy0 + 26)} ${f(fx0)} ${f(fy0)} Z" fill="url(#${id}f)"/></g>`);
  o.push(`<g class="puff"><circle cx="${f(fx0 + 8)}" cy="${f(fy0 - 4)}" r="5" fill="#d9d4cc"/><circle cx="${f(fx0 + 17)}" cy="${f(fy0 - 9)}" r="6.5" fill="#e8e3da"/><circle cx="${f(fx0 + 26)}" cy="${f(fy0 - 5)}" r="5" fill="#d9d4cc"/></g>`);

  return `<svg class="dragon-svg s${s}${mini ? ' mini' : ''}" data-expr="${expr}" viewBox="-20 -6 240 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${o.join('')}</svg>`;
}
