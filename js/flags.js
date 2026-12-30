/* Vector flags and club crests, generated locally as crisp SVG (no external assets) */
const rect = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const circle = (cx, cy, r, c) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>`;
const starPts = (cx, cy, R, r, n = 5, rot = -90) => Array.from({ length: n * 2 }, (_, i) => {
  const a = (rot + i * 180 / n) * Math.PI / 180, rad = i % 2 ? r : R;
  return `${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`;
}).join(' ');
const star = (cx, cy, R, c, rot = -90) => `<polygon points="${starPts(cx, cy, R, R * .42, 5, rot)}" fill="${c}"/>`;
const bandsH = cs => cs.map((c, i) => rect(0, i * 40 / cs.length, 60, 40 / cs.length + .3, c)).join('');
const bandsV = cs => cs.map((c, i) => rect(i * 60 / cs.length, 0, 60 / cs.length + .3, 40, c)).join('');
const cross = (bg, c, w = 6, x = 30, y = 20) => rect(0, 0, 60, 40, bg) + rect(x - w / 2, 0, w, 40, c) + rect(0, y - w / 2, 60, w, c);
const saltire = (bg, c, w = 6) => rect(0, 0, 60, 40, bg) + `<path d="M0 0L60 40M60 0L0 40" stroke="${c}" stroke-width="${w}"/>`;

const FLAGS = {
  DE: { type: 'h', c: ['#111111', '#dd0000', '#ffce00'] },
  AT: { type: 'h', c: ['#ed2939', '#ffffff', '#ed2939'] },
  EN: { type: 'cross', bg: '#ffffff', c: '#ce1124', w: 7 },
  WL: { type: 'h', c: ['#ffffff', '#00ab39'], extra: `<path d="M19 20 Q26 10 34 17 L45 22 L33 25 L39 33 L27 27 L22 30 Z" fill="#d30731"/>` },
  SCO: { type: 'saltire', bg: '#005eb8', c: '#ffffff', w: 9 },
  IE: { type: 'v', c: ['#169b62', '#ffffff', '#ff883e'] },
  FR: { type: 'v', c: ['#0055a4', '#ffffff', '#ef4135'] },
  ES: { type: 'h', c: ['#aa151b', '#f1bf00', '#aa151b'] },
  PT: { type: 'split', a: '#006600', b: '#ff0000', x: 24, extra: circle(24, 20, 6, '#ffd700') + circle(24, 20, 3.5, '#ffffff') + circle(24, 20, 2, '#d71920') },
  MA: { type: 'solid', bg: '#c1272d', extra: `<polygon points="${starPts(30, 20, 8, 3.5, 5, -90)}" fill="none" stroke="#006233" stroke-width="1.5"/>` },
  DZ: { type: 'split', a: '#006233', b: '#ffffff', x: 30, extra: circle(30, 20, 6, '#d21034') + circle(32, 20, 5, '#ffffff') + star(32, 20, 3, '#d21034') },
  TN: { type: 'solid', bg: '#e70013', extra: circle(30, 20, 10, '#ffffff') + circle(30, 20, 7, '#e70013') + circle(30, 20, 5, '#ffffff') + circle(32, 20, 4, '#e70013') + star(33, 20, 2.6, '#e70013') },
  LY: { type: 'h', c: ['#e70013', '#111111', '#239e46'], extra: circle(30, 20, 4.4, '#ffffff') + circle(31.5, 20, 3.4, '#111111') + star(32, 20, 1.8, '#ffffff') },
  BR: { type: 'solid', bg: '#009c3b', extra: `<polygon points="30,5 53,20 30,35 7,20" fill="#ffdf00"/>` + circle(30, 20, 7, '#002776') + `<path d="M23 18 Q30 23 37 18" fill="none" stroke="#ffffff" stroke-width="1.2"/>` + star(27, 17, 1.2, '#fff') + star(34, 23, 1.2, '#fff') },
  ZA: { type: 'solid', bg: '#007a4d', extra: `<polygon points="0,0 26,20 0,40" fill="#000"/>` + `<polygon points="0,7 18,20 0,33" fill="#ffb612"/>` + `<path d="M0 20 L60 20" stroke="#007a4d" stroke-width="8"/>` + `<path d="M22 0 L34 20 L22 40" fill="none" stroke="#ffffff" stroke-width="5"/>` + `<path d="M32 0 L44 20 L32 40" fill="none" stroke="#de3831" stroke-width="5"/>` },
  AR: { type: 'h', c: ['#74acdf', '#ffffff', '#74acdf'], extra: circle(30, 20, 4.2, '#f6b40e') + `<g stroke="#85340a" stroke-width=".6">${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<line x1="30" y1="20" x2="${30 + Math.cos(a) * 5.5}" y2="${20 + Math.sin(a) * 5.5}"/>`; }).join('')}</g>` },
  US: { type: 'us' },
  CA: { type: 'v', c: ['#ff0000', '#ffffff', '#ff0000'], extra: `<path d="M30 8 L33 15 L39 13 L36 20 L41 23 L34 25 L33 32 L30 28 L27 32 L26 25 L19 23 L24 20 L21 13 L27 15 Z" fill="#ff0000"/>` },
  TR: { type: 'solid', bg: '#e30a17', extra: circle(25, 20, 8, '#ffffff') + circle(27, 20, 6.4, '#e30a17') + star(35, 20, 3.6, '#ffffff', -90) },
  GR: { type: 'gr' },
  AL: { type: 'solid', bg: '#e41e20', extra: `<path d="M30 12 L35 18 L41 16 L37 23 L40 29 L33 27 L30 31 L27 27 L20 29 L23 23 L19 16 L25 18 Z" fill="#111"/>` + circle(30, 21, 2.2, '#e41e20') },
  RS: { type: 'h', c: ['#c6363c', '#0c4076', '#ffffff'], extra: `<path d="M23 14 H29 V22 C29 27 26 29 26 29 C26 29 23 27 23 22 Z" fill="#d71920" stroke="#f7c600" stroke-width="1"/>` + circle(26, 13, 2.2, '#f7c600') },
  BA: { type: 'solid', bg: '#002f6c', extra: `<polygon points="17,5 46,20 17,35" fill="#fecb00"/>` + Array.from({ length: 5 }, (_, i) => star(25 + i * 4, 12 + i * 4, 1.5, '#fff')).join('') },
  HR: { type: 'h', c: ['#ff0000', '#ffffff', '#171796'], extra: `<g transform="translate(25 14)">${Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, c) => rect(c * 2.2 + (r % 2) * 1.1, r * 2.2, 2.2, 2.2, (r + c) % 2 ? '#d71920' : '#ffffff')).join('')).join('')}</g>` },
  RU: { type: 'h', c: ['#ffffff', '#0039a6', '#d52b1e'] },
  UA: { type: 'h', c: ['#0057b7', '#ffd700'] },
  PL: { type: 'h', c: ['#ffffff', '#dc143c'] },
  CZ: { type: 'h', c: ['#ffffff', '#d7141a'], extra: `<polygon points="0,0 28,20 0,40" fill="#11457e"/>` },
  IR: { type: 'h', c: ['#239f40', '#ffffff', '#da0000'], extra: `<path d="M27 17 L30 21 L33 17 L32 23 L35 24 L30 25 L25 24 L28 23 Z" fill="#da0000"/>` },
  KZ: { type: 'solid', bg: '#00afca', extra: circle(30, 20, 6, '#fec50c') + `<g stroke="#fec50c" stroke-width="1.5" fill="none"><path d="M21 16 Q23 20 21 24 M24 15 Q26 20 24 25 M36 15 Q34 20 36 25 M39 16 Q37 20 39 24"/></g>` },
  IN: { type: 'h', c: ['#ff9933', '#ffffff', '#138808'], extra: circle(30, 20, 4.6, 'none').replace('<circle', '<circle stroke="#000080" stroke-width="1.2"') + circle(30, 20, 1.2, '#000080') },
  SA: { type: 'solid', bg: '#006c35', extra: `<path d="M19 24 H41" stroke="#fff" stroke-width="2"/>` + `<path d="M22 14 Q30 11 38 14 M25 17 Q30 15 35 17" stroke="#fff" stroke-width="1.3" fill="none"/>` },
  KURD: { type: 'h', c: ['#ed2024', '#ffffff', '#009e49'], extra: circle(30, 20, 5.5, '#ffd700') + `<g stroke="#ffd700" stroke-width="1.4">${Array.from({ length: 21 }, (_, i) => { const a = i * Math.PI * 2 / 21; return `<line x1="${30 + Math.cos(a) * 5.5}" y1="${20 + Math.sin(a) * 5.5}" x2="${30 + Math.cos(a) * 9.5}" y2="${20 + Math.sin(a) * 9.5}"/>`; }).join('')}</g>` },
  SY: { type: 'h', c: ['#ce1126', '#ffffff', '#000000'], extra: star(21, 20, 2.5, '#007a3d') + star(30, 20, 2.5, '#007a3d') + star(39, 20, 2.5, '#007a3d') },
  IQ: { type: 'h', c: ['#ce1126', '#ffffff', '#000000'], extra: `<path d="M23 18 H37 M28 21 H33" stroke="#007a3d" stroke-width="2"/>` },
  EG: { type: 'h', c: ['#ce1126', '#ffffff', '#000000'], extra: `<path d="M25 15 L30 18 L35 15 L34 23 L30 27 L26 23 Z" fill="#c09300"/>` },
  CH: { type: 'solid', bg: '#d52b1e', extra: rect(26, 9, 8, 22, '#fff') + rect(19, 16, 22, 8, '#fff') },
  IT: { type: 'v', c: ['#009246', '#ffffff', '#ce2b37'] },
  NO: { type: 'nordic', bg: '#ba0c2f', c: '#ffffff', inner: '#00205b' },
  SE: { type: 'nordic', bg: '#006aa7', c: '#fecc00', inner: '#fecc00' },
  FI: { type: 'nordic', bg: '#ffffff', c: '#003580', inner: '#003580' },
  AU: { type: 'solid', bg: '#00008b', extra: `<g>${rect(0, 0, 26, 20, '#012169')}<path d="M0 0L26 20M26 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L26 20M26 0L0 20" stroke="#c8102e" stroke-width="2"/><path d="M13 0V20M0 10H26" stroke="#fff" stroke-width="5"/><path d="M13 0V20M0 10H26" stroke="#c8102e" stroke-width="3"/></g>` + star(42, 12, 4, '#fff') + star(46, 30, 3, '#fff') + star(36, 32, 2.4, '#fff') + star(51, 22, 2.2, '#fff') + star(36, 22, 1.6, '#fff') },
  UY: { type: 'uy' }
};
function extraFor(code) {
  const f = FLAGS[code] || { type: 'solid', bg: '#555' };
  if (f.type === 'h') return bandsH(f.c);
  if (f.type === 'v') return bandsV(f.c);
  if (f.type === 'solid') return rect(0, 0, 60, 40, f.bg);
  if (f.type === 'split') return rect(0, 0, f.x, 40, f.a) + rect(f.x, 0, 60 - f.x, 40, f.b);
  if (f.type === 'cross') return cross(f.bg, f.c, f.w);
  if (f.type === 'saltire') return saltire(f.bg, f.c, f.w);
  if (f.type === 'nordic') return rect(0, 0, 60, 40, f.bg) + rect(21, 0, 9, 40, f.c) + rect(0, 15.5, 60, 9, f.c) + rect(23.5, 0, 4, 40, f.inner) + rect(0, 18, 60, 4, f.inner);
  if (f.type === 'us') return Array.from({ length: 13 }, (_, i) => rect(0, i * 40 / 13, 60, 40 / 13 + .2, i % 2 ? '#ffffff' : '#b22234')).join('') + rect(0, 0, 26, 40 * 7 / 13, '#3c3b6e') + Array.from({ length: 12 }, (_, i) => star(3 + (i % 4) * 6, 2.6 + Math.floor(i / 4) * 5, 1.5, '#fff')).join('');
  if (f.type === 'gr') return Array.from({ length: 9 }, (_, i) => rect(0, i * 40 / 9, 60, 40 / 9 + .2, i % 2 ? '#ffffff' : '#0d5eaf')).join('') + rect(0, 0, 24, 40 * 5 / 9, '#0d5eaf') + rect(9.5, 0, 5, 40 * 5 / 9, '#fff') + rect(0, 8.5, 24, 5, '#fff');
  if (f.type === 'uy') return Array.from({ length: 9 }, (_, i) => rect(0, i * 40 / 9, 60, 40 / 9 + .2, i % 2 ? '#ffffff' : '#0038a8')).join('') + rect(0, 0, 27, 17.8, '#ffffff') + circle(13.5, 9, 4.5, '#fcd116') + circle(13.5, 9, 2.2, '#ffffff');
  return '';
}
export function flagSvg(code) {
  const f = FLAGS[code] || { type: 'solid', bg: '#444' };
  return `<svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${extraFor(code)}${f.extra || ''}</svg>`;
}

const SHAPES = [
  'M8 6 H56 V31 C56 44 43 53 32 58 C21 53 8 44 8 31 Z',
  'M32 4 a28 28 0 1 0 .01 0 Z',
  'M32 3 L60 32 L32 61 L4 32 Z',
  'M18 6 H46 L60 32 L46 58 H18 L4 32 Z',
  'M32 3 C46 9 58 8 58 8 C58 32 48 51 32 61 C16 51 6 32 6 8 C6 8 18 9 32 3 Z',
  'M32 2 L40 19 L59 21 L45 34 L49 54 L32 45 L15 54 L19 34 L5 21 L24 19 Z'
];
export function clubCrestSvg(team) {
  const id = 'c-' + team.id.replace(/[^a-z0-9]/g, '');
  const shape = SHAPES[team.crest.shape % SHAPES.length];
  const { primary, secondary, accent } = team.colors;
  const motif = team.crest.motif % 6;
  let pattern = '';
  if (motif === 0) pattern = `<rect x="8" y="4" width="12" height="58" fill="${secondary}" opacity=".85"/><rect x="44" y="4" width="12" height="58" fill="${secondary}" opacity=".85"/>`;
  else if (motif === 1) pattern = `<polygon points="0,40 64,10 64,25 0,55" fill="${secondary}" opacity=".9"/>`;
  else if (motif === 2) pattern = `<polygon points="0,64 32,34 64,64" fill="${secondary}" opacity=".9"/>`;
  else if (motif === 3) pattern = `<rect x="0" y="20" width="64" height="9" fill="${secondary}" opacity=".9"/><rect x="0" y="38" width="64" height="9" fill="${secondary}" opacity=".9"/>`;
  else if (motif === 4) pattern = `<rect x="32" y="0" width="32" height="64" fill="${secondary}" opacity=".9"/>`;
  else pattern = `<polygon points="0,48 64,48 32,64" fill="${secondary}" opacity=".9"/><circle cx="32" cy="24" r="13" fill="none" stroke="${secondary}" stroke-width="3" opacity=".9"/>`;
  const dark = (parseInt(primary.slice(1, 3), 16) * .299 + parseInt(primary.slice(3, 5), 16) * .587 + parseInt(primary.slice(5, 7), 16) * .114) < 110;
  return `<svg class="crest-svg" viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs><path d="${shape}" fill="${primary}" stroke="rgba(255,255,255,.75)" stroke-width="2"/><g clip-path="url(#${id})">${pattern}</g><path d="${shape}" fill="none" stroke="${accent}" stroke-width="1.6"/><circle cx="32" cy="29" r="12" fill="${dark ? 'rgba(255,255,255,.16)' : 'rgba(0,0,0,.18)'}"/><text x="32" y="33.5" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="12" fill="${dark ? '#fff' : '#111'}" stroke="${dark ? 'rgba(0,0,0,.35)' : 'rgba(255,255,255,.35)'}" stroke-width=".4">${team.short}</text>${star(32, 9.5, 4.2, accent)}</svg>`;
}
export function nationalCrestSvg(team) {
  const id = 'n-' + team.code;
  return `<svg class="crest-svg" viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="${id}"><circle cx="32" cy="32" r="27"/></clipPath></defs><circle cx="32" cy="32" r="30" fill="#101a20" stroke="rgba(255,255,255,.75)" stroke-width="2"/><g clip-path="url(#${id})"><g transform="translate(1 10) scale(1.04)">${flagSvg(team.code).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g></g><circle cx="32" cy="32" r="27" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.5"/></svg>`;
}
export function crestMarkup(team) { return team.type === 'national' ? nationalCrestSvg(team) : clubCrestSvg(team); }
