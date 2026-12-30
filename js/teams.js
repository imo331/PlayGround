/* Builds all teams, leagues and unique 18-player squads deterministically */
import { NATIONALS } from './nationals.js';
import { CORE_LEAGUES } from './leagues-core.js';
import { EXTRA_LEAGUES } from './leagues-extra.js';
import { getPool } from './names.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const hashStr = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const rngFrom = seed => { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const GK_COLORS = ['#d9ff36', '#ff8a5b', '#58e6ff', '#ffd23f', '#d39bff', '#4dffb8', '#ff6b9e', '#f2f2f2'];
const PATTERNS = ['solid', 'stripes', 'hoops', 'halves', 'sash', 'pinstripes', 'checkers'];

let clubCounter = 0;
export const LEAGUES = [...CORE_LEAGUES, ...EXTRA_LEAGUES].map(raw => {
  const clubs = raw.clubs.map(def => {
    const ci = clubCounter++;
    const [primary, secondary, accentRaw] = def.colors;
    const accent = accentRaw || (secondary === '#ffffff' || secondary === '#f4f4f4' || secondary === '#f7f7f7' ? primary : '#f4f4f4');
    const team = {
      id: 'club-' + raw.id + '-' + slug(def.city), code: raw.country + '-' + def.short, name: def.city + ' ' + def.suffix,
      city: def.city, short: def.short, type: 'club', country: raw.country, rating: def.rating, pattern: PATTERNS.includes(def.pattern) ? def.pattern : 'solid',
      pool: raw.pool, leagueId: raw.id, leagueName: raw.name,
      colors: { primary, secondary, accent, shorts: (secondary === '#ffffff' || secondary === '#f7f7f7') ? '#111111' : secondary, socks: primary, gk: GK_COLORS[ci % GK_COLORS.length] },
      crest: { shape: ci % 6, motif: Math.floor(ci / 3 + raw.id.length) % 6 },
      search: [def.city, def.suffix, raw.name, raw.countryName].join(' ')
    };
    return team;
  });
  return { id: raw.id, name: raw.name, country: raw.country, countryName: raw.countryName, accent: raw.accent, clubs };
});

const CLUBS = LEAGUES.flatMap(l => l.clubs);
export const ALL_TEAMS = [...NATIONALS, ...CLUBS];
export const TEAM_MAP = new Map(ALL_TEAMS.map(t => [t.id, t]));
export const LEAGUE_MAP = new Map(LEAGUES.map(l => [l.id, l]));
export const TEAM_BY_NAME = new Map(ALL_TEAMS.map(t => [t.name, t]));

const FORMATIONS = [
  { name: '4-3-3', slots: [
    ['TW', 'GK', -0.93, 0], ['LV', 'DF', -0.62, -0.66], ['IV', 'DF', -0.66, -0.24], ['IV', 'DF', -0.66, 0.24], ['RV', 'DF', -0.62, 0.66],
    ['ZM', 'MF', -0.22, -0.30], ['DM', 'MF', -0.34, 0], ['ZM', 'MF', -0.08, 0.31], ['LA', 'FW', 0.32, -0.64], ['ST', 'FW', 0.52, 0], ['RA', 'FW', 0.32, 0.64]
  ]},
  { name: '4-2-3-1', slots: [
    ['TW', 'GK', -0.93, 0], ['LV', 'DF', -0.62, -0.66], ['IV', 'DF', -0.66, -0.24], ['IV', 'DF', -0.66, 0.24], ['RV', 'DF', -0.62, 0.66],
    ['DM', 'MF', -0.32, -0.22], ['DM', 'MF', -0.32, 0.22], ['LA', 'FW', 0.16, -0.64], ['OM', 'MF', 0.18, 0], ['RA', 'FW', 0.16, 0.64], ['ST', 'FW', 0.52, 0]
  ]},
  { name: '4-4-2', slots: [
    ['TW', 'GK', -0.93, 0], ['LV', 'DF', -0.62, -0.66], ['IV', 'DF', -0.66, -0.24], ['IV', 'DF', -0.66, 0.24], ['RV', 'DF', -0.62, 0.66],
    ['LM', 'MF', -0.18, -0.68], ['ZM', 'MF', -0.24, -0.22], ['ZM', 'MF', -0.24, 0.22], ['RM', 'MF', -0.18, 0.68], ['ST', 'FW', 0.42, -0.2], ['ST', 'FW', 0.42, 0.2]
  ]},
  { name: '3-5-2', slots: [
    ['TW', 'GK', -0.93, 0], ['IV', 'DF', -0.64, -0.34], ['IV', 'DF', -0.66, 0], ['IV', 'DF', -0.64, 0.34],
    ['LM', 'MF', -0.20, -0.72], ['ZM', 'MF', -0.24, -0.26], ['DM', 'MF', -0.34, 0], ['ZM', 'MF', -0.10, 0.26], ['RM', 'MF', -0.20, 0.72], ['ST', 'FW', 0.44, -0.2], ['ST', 'FW', 0.44, 0.2]
  ]}
];
const ROLE_MODS = {
  GK: { pace: -18, shooting: -45, passing: -8, dribbling: -22, defending: -22, physical: 2, goalkeeping: 8 },
  DF: { pace: -2, shooting: -18, passing: -5, dribbling: -8, defending: 10, physical: 6, goalkeeping: -45 },
  MF: { pace: 0, shooting: -2, passing: 8, dribbling: 5, defending: -2, physical: -1, goalkeeping: -45 },
  FW: { pace: 6, shooting: 9, passing: -2, dribbling: 7, defending: -18, physical: 1, goalkeeping: -45 }
};
const STAT_KEYS = ['pace', 'shooting', 'passing', 'dribbling', 'defending', 'physical', 'goalkeeping'];
function overallFor(role, s) {
  if (role === 'GK') return Math.round(s.goalkeeping * .55 + s.physical * .18 + s.passing * .15 + s.pace * .08 + s.defending * .04);
  if (role === 'DF') return Math.round(s.defending * .34 + s.physical * .18 + s.pace * .16 + s.passing * .14 + s.dribbling * .10 + s.shooting * .08);
  if (role === 'MF') return Math.round(s.passing * .30 + s.dribbling * .22 + s.defending * .15 + s.shooting * .13 + s.pace * .12 + s.physical * .08);
  return Math.round(s.shooting * .32 + s.pace * .25 + s.dribbling * .22 + s.physical * .12 + s.passing * .09);
}
const POS_LABEL = { GK: 'TW', DF: 'Abwehr', MF: 'Mittelfeld', FW: 'Angriff' };

function makeSquad(team) {
  const rng = rngFrom(hashStr(team.id + '::squad-v2'));
  const pool = getPool(team.pool);
  const fi = FORMATIONS[hashStr(team.id + '::formation') % FORMATIONS.length];
  const usedNames = new Set();
  const usedNumbers = new Set();
  const playerName = () => {
    for (let tries = 0; tries < 50; tries++) {
      const first = pool.first[Math.floor(rng() * pool.first.length)], last = pool.last[Math.floor(rng() * pool.last.length)];
      const full = first + ' ' + last;
      if (!usedNames.has(full)) { usedNames.add(full); return { name: full, firstName: first, lastName: last }; }
    }
    const n = `Spieler ${usedNames.size + 1}`; usedNames.add(n); return { name: n, firstName: 'Spieler', lastName: String(usedNames.size) };
  };
  const makePlayer = (role, starter, slot, index) => {
    const nm = playerName();
    const roleBase = clamp(team.rating + (rng() - .5) * 9, 55, 97);
    const mods = ROLE_MODS[role];
    const stats = {};
    for (const key of STAT_KEYS) {
      const spread = key === 'goalkeeping' && role !== 'GK' ? (rng() - .5) * 8 : (rng() - .5) * 13;
      stats[key] = Math.round(clamp(roleBase + mods[key] + spread, role === 'GK' ? 45 : 38, 99));
    }
    const overall = clamp(overallFor(role, stats), 45, 99);
    let number;
    if (starter) number = [1, 2, 4, 5, 3, 6, 8, 10, 11, 9, 7][index] || index + 1;
    else { do { number = 12 + Math.floor(rng() * 20); } while (usedNumbers.has(number)); }
    usedNumbers.add(number);
    const height = clamp(1.69 + rng() * 0.27 + (role === 'GK' ? .04 : role === 'DF' ? .015 : 0), 1.68, 1.99);
    return {
      id: team.id + '-p' + (index + 1), name: nm.name, firstName: nm.firstName, lastName: nm.lastName,
      number, role, pos: starter ? slot[0] : ({ GK: 'TW', DF: 'IV', MF: 'ZM', FW: 'ST' }[role]), posLabel: POS_LABEL[role],
      starter, slot: starter ? { x: slot[2], z: slot[3] } : null, stats, overall,
      height: +height.toFixed(2), build: +(0.9 + rng() * 0.2).toFixed(2), skin: Math.floor(rng() * 6),
      hair: Math.floor(rng() * 6), hairColor: Math.floor(rng() * 5), face: Math.floor(rng() * 4),
      foot: rng() < .24 ? 'L' : 'R', boot: Math.floor(rng() * 5), captain: false
    };
  };
  const starters = fi.slots.map((slot, i) => makePlayer(slot[1], true, slot, i));
  const benchRoles = ['GK', 'DF', 'DF', 'MF', 'MF', 'FW', 'FW'];
  const bench = benchRoles.map((role, i) => makePlayer(role, false, null, 11 + i));
  starters[5].captain = true;
  return { formation: fi.name, players: [...starters, ...bench] };
}

for (const team of ALL_TEAMS) {
  const sq = makeSquad(team);
  team.formation = sq.formation;
  team.squad = sq.players;
  team.starters = sq.players.slice(0, 11);
  team.bench = sq.players.slice(11);
  team.stars = [...team.starters].sort((a, b) => b.overall - a.overall).slice(0, 3);
  team.rating = Math.round(team.starters.reduce((a, p) => a + p.overall, 0) / 11);
}
export function getTeam(id) { return TEAM_MAP.get(id); }
export function getLeague(id) { return LEAGUE_MAP.get(id); }
export function clubTeams() { return CLUBS; }
export function nationalTeams() { return NATIONALS; }
export function teamsOfLeague(id) { return LEAGUE_MAP.get(id)?.clubs || []; }
export const CLUB_COUNT = CLUBS.length;
export const NATIONAL_COUNT = NATIONALS.length;
export { FORMATIONS, POS_LABEL };
