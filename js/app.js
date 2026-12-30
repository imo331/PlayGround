/* NOCTURNE FC 27 – application shell, menus, persistence and game UI */
import { MatchEngine } from './match.js';
import { ALL_TEAMS, LEAGUES, LEAGUE_MAP, TEAM_MAP, getTeam, nationalTeams, clubTeams } from './teams.js';
import { crestMarkup } from './flags.js';
import { AudioFX } from './audio.js';
import { TIME_OPTIONS, WEATHER_OPTIONS, SEASON_OPTIONS, TIME_MAP, WEATHER_MAP, SEASON_MAP, DEFAULT_CONDITIONS, normalizeConditions } from './conditions.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const KEY_PROFILE = 'nfc27_profile_v2', KEY_SETTINGS = 'nfc27_settings_v2', KEY_KICKOFF = 'nfc27_kickoff_v2', KEY_CONDITIONS = 'nfc27_conditions_v1';
const DEFAULT_SETTINGS = { quality: 'Hoch', camera: 'Dynamisch', difficulty: 'Profi', halfLength: 4, sound: 80, music: 55, fps: 60, resolution: 'Automatisch' };
const QUALITY_OPTIONS = ['Niedrig', 'Mittel', 'Hoch', 'Ultra'];
const CAMERA_OPTIONS = ['Broadcast', 'Dynamisch', 'Nah'];
const DIFFICULTY_OPTIONS = ['Anfänger', 'Amateur', 'Profi', 'Weltklasse', 'Legende'];
const RESOLUTION_OPTIONS = ['Automatisch', '1280×720', '1920×1080'];
const HALF_OPTIONS = [{ v: 4, l: '4 MIN' }, { v: 6, l: '6 MIN' }, { v: 8, l: '8 MIN' }, { v: 10, l: '10 MIN' }, { v: 45, l: '45 MIN' }];
const FPS_OPTIONS = [30, 60, 120];
const NATIONALS = nationalTeams(), CLUBS = clubTeams();

const state = {
  profile: null, settings: { ...DEFAULT_SETTINGS }, conditions: { ...DEFAULT_CONDITIONS }, kickoff: null, screen: 'home', inMatch: false, paused: false, match: null,
  onboard: { step: 1, name: '', filter: 'all', search: '', favId: null },
  favModal: { filter: 'all', search: '' },
  keys: Object.create(null), touchSprint: false, stickPointer: null
};
let engine = null;
const audio = new AudioFX();
const kitCache = new Map();

/* ------------------------------------------------------------------ */
/* Storage                                                             */
/* ------------------------------------------------------------------ */
function readJSON(key) { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; } }
function writeJSON(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ } }
function loadProfile() {
  const p = readJSON(KEY_PROFILE);
  if (p && typeof p.name === 'string' && p.name.trim().length >= 2 && TEAM_MAP.has(p.favoriteId)) return { name: p.name.trim().slice(0, 16), favoriteId: p.favoriteId };
  return null;
}
function saveProfile() { if (state.profile) writeJSON(KEY_PROFILE, state.profile); }
function defaultSettings() {
  // phones/tablets start on a balanced profile so the first match stays responsive
  return state.touchPreferred ? { ...DEFAULT_SETTINGS, quality: 'Mittel', resolution: '1280×720' } : { ...DEFAULT_SETTINGS };
}
function loadSettings() {
  const s = readJSON(KEY_SETTINGS) || {}; const out = defaultSettings();
  if (QUALITY_OPTIONS.includes(s.quality)) out.quality = s.quality;
  if (CAMERA_OPTIONS.includes(s.camera)) out.camera = s.camera;
  if (DIFFICULTY_OPTIONS.includes(s.difficulty)) out.difficulty = s.difficulty;
  if (HALF_OPTIONS.some(o => o.v === Number(s.halfLength))) out.halfLength = Number(s.halfLength);
  if (RESOLUTION_OPTIONS.includes(s.resolution)) out.resolution = s.resolution;
  if (FPS_OPTIONS.includes(Number(s.fps))) out.fps = Number(s.fps);
  if (Number.isFinite(Number(s.sound))) out.sound = clamp(Number(s.sound), 0, 100);
  if (Number.isFinite(Number(s.music))) out.music = clamp(Number(s.music), 0, 100);
  return out;
}
function saveSettings() { writeJSON(KEY_SETTINGS, state.settings); }
function saveKickoff() { if (state.kickoff) writeJSON(KEY_KICKOFF, state.kickoff); }
function loadConditions() { return normalizeConditions(readJSON(KEY_CONDITIONS)); }
function saveConditions() { writeJSON(KEY_CONDITIONS, state.conditions); }

/* ------------------------------------------------------------------ */
/* Team helpers                                                        */
/* ------------------------------------------------------------------ */
function teamCardSub(t) { return t.type === 'national' ? `Nationalmannschaft · ${t.code}` : (t.leagueName || 'Verein'); }
function teamLine(t) { return t.type === 'national' ? `Nationalmannschaft · ${t.code}` : `${t.leagueName || 'Verein'} · ${LEAGUE_MAP.get(t.leagueId)?.countryName || t.country}`; }
function sortTeams(list, favoriteId) {
  return [...list].sort((a, b) => (b.id === favoriteId) - (a.id === favoriteId) || b.rating - a.rating || a.name.localeCompare(b.name, 'de'));
}
function teamSearchBlob(t) {
  const league = LEAGUE_MAP.get(t.leagueId);
  return `${t.name} ${t.short || ''} ${t.code || ''} ${t.city || ''} ${t.search || ''} ${t.leagueName || ''} ${league?.name || ''} ${league?.countryName || ''}`.toLowerCase();
}
function filterTeams(list, filter, query) {
  const q = String(query || '').trim().toLowerCase();
  return list.filter(t => (filter === 'all' || t.type === filter) && (!q || teamSearchBlob(t).includes(q)));
}
function hexToRgba(hex, a = 1) {
  const h = String(hex || '#d9ff36').replace('#', ''); const n = h.length === 3 ? h.split('').map(c => c + c).join('') : h.padEnd(6, '0');
  const r = parseInt(n.slice(0, 2), 16) || 0, g = parseInt(n.slice(2, 4), 16) || 0, b = parseInt(n.slice(4, 6), 16) || 0;
  return `rgba(${r},${g},${b},${a})`;
}

function kitSvg(team) {
  if (kitCache.has(team.id)) return kitCache.get(team.id);
  const c = team.colors, p = c.primary, s = c.secondary, a = c.accent || '#ffffff';
  const cid = 'kit-' + team.id.replace(/[^a-z0-9]/g, '');
  const clip = 'M20 10 L8 18 L3 32 L14 37 L18 29 L18 58 L46 58 L46 29 L50 37 L61 32 L56 18 L44 10 Q38 17 32 17 Q26 17 20 10 Z';
  let pat = '';
  if (team.pattern === 'stripes') { for (let x = 13; x < 56; x += 11) pat += `<rect x="${x}" y="4" width="5" height="58" fill="${s}"/>`; }
  else if (team.pattern === 'hoops') { for (let y = 22; y < 60; y += 12) pat += `<rect x="0" y="${y}" width="64" height="5.5" fill="${s}"/>`; }
  else if (team.pattern === 'halves') pat = `<rect x="32" y="0" width="34" height="64" fill="${s}"/>`;
  else if (team.pattern === 'sash') pat = `<polygon points="4,27 16,17 60,39 60,52 48,61 4,39" fill="${s}"/>`;
  else if (team.pattern === 'pinstripes') { for (let x = 12; x < 58; x += 5) pat += `<rect x="${x}" y="4" width="1.3" height="58" fill="${s}"/>`; }
  else if (team.pattern === 'checkers') { for (let y = 0; y < 8; y++) for (let x = 0; x < 6; x++) if ((x + y) % 2) pat += `<rect x="${x * 11}" y="${12 + y * 6}" width="11" height="6" fill="${s}"/>`; }
  const accent = `M20 10 Q26 17 32 17 Q38 17 44 10`;
  const svg = `<svg class="kit-svg kit-shirt" viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="${cid}"><path d="${clip}"/></clipPath></defs><path d="${clip}" fill="${p}"/><g clip-path="url(#${cid})">${pat}<rect x="0" y="49" width="64" height="3" fill="${a}" opacity=".7"/></g><path d="${clip}" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1.2"/><path d="${accent}" fill="none" stroke="${a}" stroke-width="2.2"/><path d="M15 34 L21 31" stroke="${a}" stroke-width="1.4" opacity=".8"/><path d="M43 31 L49 34" stroke="${a}" stroke-width="1.4" opacity=".8"/><text x="32" y="43" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="11" fill="${isLight(p) ? '#111' : '#fff'}" opacity=".9">27</text></svg>`;
  kitCache.set(team.id, svg); return svg;
}
function isLight(hex) {
  const h = String(hex || '#000').replace('#', ''); const n = h.length === 3 ? h.split('').map(c => c + c).join('') : h.padEnd(6, '0');
  const r = parseInt(n.slice(0, 2), 16), g = parseInt(n.slice(2, 4), 16), b = parseInt(n.slice(4, 6), 16);
  return (r * .299 + g * .587 + b * .114) > 150;
}
function crestBox(t, cls = '') { return `<span class="pick-crest ${cls}">${crestMarkup(t)}</span>`; }

/* ------------------------------------------------------------------ */
/* Default match setup                                                 */
/* ------------------------------------------------------------------ */
function defaultKickoff(favId) {
  const fav = getTeam(favId) || NATIONALS[0];
  if (fav.type === 'national') {
    const pool = sortTeams(NATIONALS.filter(t => t.id !== fav.id), fav.id);
    return { mode: 'national', leagueId: LEAGUES[0].id, homeId: fav.id, awayId: pool[0].id, userSide: 0, activeSlot: 0 };
  }
  const league = LEAGUE_MAP.get(fav.leagueId) || LEAGUES[0];
  const same = sortTeams(league.clubs.filter(t => t.id !== fav.id), fav.id);
  return { mode: 'league', leagueId: league.id, homeId: fav.id, awayId: same[0].id, userSide: 0, activeSlot: 0 };
}
function normalizeKickoff(raw) {
  const fallback = defaultKickoff(state.profile ? state.profile.favoriteId : NATIONALS[0].id);
  if (!raw || typeof raw !== 'object') return fallback;
  if (!TEAM_MAP.has(raw.homeId) || !TEAM_MAP.has(raw.awayId) || raw.homeId === raw.awayId) return fallback;
  const home = getTeam(raw.homeId), away = getTeam(raw.awayId);
  if (home.type !== away.type) return fallback;
  const mode = home.type === 'national' ? 'national' : 'league';
  let leagueId = raw.leagueId && LEAGUE_MAP.has(raw.leagueId) ? raw.leagueId : (home.leagueId || LEAGUES[0].id);
  if (mode === 'league' && (home.leagueId !== leagueId || away.leagueId !== leagueId)) {
    // keep selections only if both clubs share one league, otherwise reset to favorite fixture
    if (home.leagueId && home.leagueId === away.leagueId) leagueId = home.leagueId; else return fallback;
  }
  return { mode, leagueId, homeId: raw.homeId, awayId: raw.awayId, userSide: raw.userSide === 1 ? 1 : 0, activeSlot: raw.activeSlot === 1 ? 1 : 0 };
}

/* ------------------------------------------------------------------ */
/* Screen switching                                                    */
/* ------------------------------------------------------------------ */
function setScreen(name) {
  state.screen = name;
  $$('.screen').forEach(s => s.classList.toggle('active', s.id === 'screen-' + name));
  document.body.classList.toggle('conditions-open', name === 'conditions');
  if (engine) {
    engine.setPreviewFocus(name === 'conditions');
    if (name === 'conditions') engine.setConditions(state.conditions);
  }
  const brand = $('#top-brand');
  brand.hidden = name !== 'home';
  $('#profile-pill').hidden = !(state.profile && name === 'home');
  const active = $('#screen-' + name); if (active) active.scrollTop = 0;
  if (name === 'home') renderHome();
  if (name === 'conditions') renderConditions();
}
function showOnboarding() {
  state.onboard.step = 1; state.onboard.filter = 'all'; state.onboard.search = '';
  state.onboard.favId = state.onboard.favId || sortTeams(NATIONALS, null)[0].id;
  $('#onboard-name').value = state.onboard.name || '';
  $('#onboard-search').value = '';
  $('#onboard-name-error').hidden = true;
  updateOnboardCount(); renderOnboardStep(); setScreen('onboarding');
}
function renderOnboardStep() {
  const step = state.onboard.step;
  $('#onboard-step-1').hidden = step !== 1; $('#onboard-step-2').hidden = step !== 2;
  $$('.onboard-step').forEach(el => el.classList.toggle('active', Number(el.dataset.step) === step));
  if (step === 2) { renderOnboardTeams(); renderOnboardPick(); setTimeout(() => $('#onboard-search')?.focus({ preventScroll: true }), 80); }
  else setTimeout(() => $('#onboard-name')?.focus({ preventScroll: true }), 80);
}
function updateOnboardCount() { const v = $('#onboard-name').value; $('#onboard-count').textContent = `${v.length}/16`; }
function onboardItem(t) {
  const sel = state.onboard.favId === t.id;
  return `<button type="button" class="fav-item${sel ? ' selected' : ''}" data-onboard-team="${t.id}">
    ${crestBox(t)}<span class="fav-item-info"><strong>${esc(t.name)}</strong><small>${esc(teamCardSub(t))} · ${t.rating} OVR</small></span>
    ${sel ? '<span class="fav-check">✓</span>' : ''}</button>`;
}
function renderOnboardTeams() {
  const grid = $('#onboard-fav-grid');
  const list = sortTeams(filterTeams(ALL_TEAMS, state.onboard.filter, state.onboard.search), state.onboard.favId);
  grid.innerHTML = list.length ? list.map(onboardItem).join('') : '<div class="fav-empty">Kein Team gefunden. Versuche einen anderen Suchbegriff.</div>';
}
function renderOnboardPick() {
  const t = getTeam(state.onboard.favId), el = $('#onboard-pick');
  if (t) el.innerHTML = `${crestBox(t)}<div><b>${esc(t.name)}</b><small>${esc(teamLine(t))} · ${t.rating} OVR</small></div>`;
  else el.innerHTML = '<span class="onboard-pick-empty">Noch kein Team gewählt</span>';
  $('#onboard-finish').disabled = !t;
}

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */
function renderHome() {
  const p = state.profile; if (!p) return;
  $('#home-greeting').textContent = p.name.toUpperCase() + '.';
  $('#profile-name').textContent = p.name;
  const fav = getTeam(p.favoriteId);
  $('#profile-fav').textContent = fav ? fav.short : '';
  renderHomeFav();
}
function renderHomeFav() {
  const t = getTeam(state.profile.favoriteId), wrap = $('#home-fav-card'); if (!t) return;
  const starCount = clamp(Math.round(t.rating / 18), 3, 5);
  const stars = '★'.repeat(starCount) + '<span style="opacity:.25">' + '★'.repeat(5 - starCount) + '</span>';
  wrap.style.setProperty('--team-glow', hexToRgba(t.colors.primary, .24));
  wrap.innerHTML = `
    <div class="fav-top">
      <div>
        <span class="eyebrow">DEIN FAVORITENTEAM</span>
        <h3 class="fav-name">${esc(t.name)}</h3>
        <div class="fav-tags"><span class="tag lime">★ FAVORIT</span><span class="tag">${t.type === 'national' ? 'NATIONALTEAM' : 'STADTVEREIN'}</span><span class="tag">${esc(t.formation)}</span></div>
      </div>
      <div class="fav-kit">${kitSvg(t)}</div>
    </div>
    <div class="fav-main">
      ${crestBox(t)}
      <div class="fav-numbers">
        <div><b>${t.rating}</b><span>TEAMSTÄRKE</span></div>
        <div><b>${t.formation}</b><span>FORMATION</span></div>
        <div><b>18</b><span>KADER</span></div>
      </div>
      <div class="fav-stars fav-stars-strip">${stars}<small>${esc(t.stars[0]?.name || 'TOP-STAR')}</small></div>
    </div>
    <div class="fav-actions">
      <button type="button" class="btn-primary" data-home-action="quick">SCHNELLSPIEL ▶</button>
      <button type="button" class="btn-ghost" data-home-action="change">TEAM ÄNDERN</button>
      <button type="button" class="btn-ghost" data-home-action="squad">KADER</button>
    </div>`;
}
function quickMatch() {
  const fav = getTeam(state.profile.favoriteId), fx = defaultKickoff(fav.id);
  state.kickoff = normalizeKickoff(fx); saveKickoff(); audio.select(); startMatch();
}

/* ------------------------------------------------------------------ */
/* Favourite selection modal                                           */
/* ------------------------------------------------------------------ */
function openFavModal() {
  state.favModal = { filter: 'all', search: '' };
  $('#fav-modal-search').value = '';
  $$('#fav-modal-filter button').forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
  renderFavModal(); $('#team-modal').hidden = false;
}
function closeFavModal() { $('#team-modal').hidden = true; }
function renderFavModal() {
  const favId = state.profile ? state.profile.favoriteId : state.onboard.favId;
  const list = sortTeams(filterTeams(ALL_TEAMS, state.favModal.filter, state.favModal.search), favId);
  $('#fav-modal-grid').innerHTML = list.length ? list.map(t => {
    const sel = favId === t.id;
    return `<button type="button" class="fav-item${sel ? ' selected' : ''}" data-fav-team="${t.id}">
      ${crestBox(t)}<span class="fav-item-info"><strong>${esc(t.name)}</strong><small>${esc(teamCardSub(t))} · ${t.rating} OVR</small></span>
      ${sel ? '<span class="fav-check">✓</span>' : ''}</button>`;
  }).join('') : '<div class="fav-empty">Kein Team gefunden. Versuche einen anderen Suchbegriff.</div>';
}
function chooseFavorite(id) {
  const t = getTeam(id); if (!t || !state.profile || state.profile.favoriteId === id) { if (t) closeFavModal(); return; }
  state.profile.favoriteId = id; saveProfile();
  const k = state.kickoff;
  if (k) {
    const home = getTeam(k.homeId);
    const fixtureSameType = home && home.type === t.type && k.homeId !== k.awayId;
    if (!fixtureSameType) Object.assign(k, defaultKickoff(id));
    saveKickoff();
  }
  closeFavModal(); audio.select(); renderHome();
  showToast(`${t.name} ist jetzt dein Favoritenteam`);
}

/* ------------------------------------------------------------------ */
/* Kickoff screen                                                      */
/* ------------------------------------------------------------------ */
function initKickoffInputs() { const k = state.kickoff; if (!k) return; $('#kickoff-search').value = k.search || ''; }
function renderKickoff() {
  const k = state.kickoff; if (!k) return;
  if (!KICKOFF_SAFE(k)) { state.kickoff = defaultKickoff(state.profile.favoriteId); saveKickoff(); return renderKickoff(); }
  const input = $('#kickoff-search'); if (input.value !== (k.search || '')) input.value = k.search || '';
  renderKickoffSide(); renderKickoffBrowser();
}
function KICKOFF_SAFE(k) { return !!(k && TEAM_MAP.has(k.homeId) && TEAM_MAP.has(k.awayId) && k.homeId !== k.awayId); }
function sideTeamMarkup(t, side) {
  return `<div class="side-team">
    ${crestBox(t)}
    <div class="side-team-info"><strong>${esc(t.name)}</strong><small>${esc(teamLine(t))}</small></div>
    <div class="side-team-rating"><b>${t.rating}</b><span>OVR</span></div>
  </div>
  <div class="side-team-actions"><button type="button" class="mini-link" data-side-squad="${t.id}">KADER ANSEHEN</button></div>`;
}
function renderKickoffSide() {
  const k = state.kickoff, home = getTeam(k.homeId), away = getTeam(k.awayId);
  for (const [slot, t] of [[0, home], [1, away]]) {
    const pick = $(`#side-pick-${slot === 0 ? 'home' : 'away'}`);
    pick.classList.toggle('active', k.activeSlot === slot);
    pick.dataset.slot = String(slot);
    const label = (slot === 0 ? 'HEIM' : 'AUSWÄRTS') + (k.userSide === slot ? ' · DEIN TEAM' : '');
    pick.innerHTML = `<div class="side-slot-label"><span>${label}</span><i class="side-dot"></i></div>${sideTeamMarkup(t, slot)}`;
  }
  $$('#user-side-toggle button').forEach(b => b.classList.toggle('active', Number(b.dataset.userside) === k.userSide));
  $$('.slot-toggle').forEach(b => b.classList.toggle('active', (b.id === 'slot-toggle-home' ? 0 : 1) === k.activeSlot));
  const league = LEAGUE_MAP.get(k.leagueId);
  $('#match-summary').innerHTML = `
    <div><span>Wettbewerb</span><b>${k.mode === 'national' ? 'Nationalmannschaften' : esc(league?.name || 'Liga')}</b></div>
    <div><span>Schwierigkeit</span><b>${esc(state.settings.difficulty)}</b></div>
    <div><span>Spielzeit</span><b>${state.settings.halfLength} Minuten</b></div>
    <div><span>Kamera</span><b>${esc(state.settings.camera)}</b></div>`;
  renderKickoffConditions();
  $('#start-match').disabled = !(home && away && home.id !== away.id);
}
function renderKickoffConditions() {
  const el = $('#kickoff-cond-body'); if (!el) return;
  const c = state.conditions, t = TIME_MAP.get(c.time), w = WEATHER_MAP.get(c.weather), s = SEASON_MAP.get(c.season);
  el.innerHTML = `<div class="kc-item"><span>Tageszeit</span><b>${esc(t.label)} · ${t.clock}</b></div>
    <div class="kc-item"><span>Wetter</span><b>${esc(w.label)}</b></div>
    <div class="kc-item"><span>Jahreszeit</span><b>${esc(s.label)}</b></div>`;
}
function renderKickoffBrowser() {
  const k = state.kickoff; if (!k) return;
  $$('#kickoff-mode button').forEach(b => b.classList.toggle('active', b.dataset.mode === k.mode));
  const rail = $('#league-rail');
  if (k.mode === 'league') {
    rail.hidden = false;
    const fav = getTeam(state.profile.favoriteId); const favLeague = fav?.leagueId || null;
    const leagues = [...LEAGUES].sort((a, b) => (b.id === favLeague) - (a.id === favLeague));
    rail.innerHTML = leagues.map(l => `<button type="button" class="league-chip${l.id === k.leagueId ? ' active' : ''}${l.id === favLeague ? ' fav-league' : ''}" data-league="${l.id}">${esc(l.name)} <small>${l.clubs.length}</small></button>`).join('');
  } else { rail.hidden = true; rail.innerHTML = ''; }
  let source, title;
  if (k.mode === 'league') {
    const league = LEAGUE_MAP.get(k.leagueId) || LEAGUES[0];
    source = league.clubs;
    title = `<b>${esc(league.name)}</b> · ${league.clubs.length} Vereine · ${league.countryName || league.country}`;
  } else { source = NATIONALS; title = `<b>${NATIONALS.length} Nationalmannschaften</b> · Von Argentinien bis Uruguay`; }
  const list = sortTeams(filterTeams(source, 'all', k.search), state.profile.favoriteId);
  const target = k.activeSlot === 0 ? 'HEIM' : 'AUSWÄRTS';
  $('#kickoff-browser-title').innerHTML = `${title} · <span style="color:var(--lime)">Auswahl für ${target}</span>`;
  const grid = $('#kickoff-grid');
  if (!list.length) { grid.innerHTML = '<div class="fav-empty">Kein Team gefunden. Setze die Suche zurück oder wähle eine andere Liga.</div>'; return; }
  const favId = state.profile.favoriteId;
  grid.innerHTML = list.map(t => {
    const homeSel = t.id === k.homeId, awaySel = t.id === k.awayId;
    const cls = `${homeSel ? ' selected-home' : ''}${awaySel ? ' selected-away' : ''}`;
    return `<button type="button" class="team-card${cls}" data-kick-team="${t.id}" style="--team-color:${t.colors.primary}">
      ${crestBox(t)}
      <span class="team-card-info"><strong>${esc(t.name)}</strong><small>${esc(teamCardSub(t))}</small></span>
      <span class="team-card-rating"><b>${t.rating}</b><span>OVR</span></span>
      ${t.id === favId ? '<span class="card-star" title="Favoritenteam" aria-label="Favoritenteam">★</span>' : ''}
      ${homeSel ? '<span class="card-check home">HEIM</span>' : awaySel ? '<span class="card-check away">AUSWÄRTS</span>' : ''}
      <span class="card-kit">${kitSvg(t)}</span>
    </button>`;
  }).join('');
}
function setKickoffMode(mode) {
  const k = state.kickoff; if (!k || k.mode === mode) return;
  k.mode = mode; k.search = ''; state.kickoff.search = ''; $('#kickoff-search').value = '';
  let pool;
  if (mode === 'national') pool = sortTeams(NATIONALS, state.profile.favoriteId);
  else {
    let league = LEAGUE_MAP.get(k.leagueId);
    if (!league || mode === 'league') league = LEAGUE_MAP.get(k.leagueId) || LEAGUE_MAP.get(getTeam(state.profile.favoriteId)?.leagueId) || LEAGUES[0];
    k.leagueId = league.id; pool = sortTeams(league.clubs, state.profile.favoriteId);
  }
  k.homeId = pool[0].id; k.awayId = pool[1].id; k.activeSlot = 0; k.userSide = 0;
  saveKickoff(); audio.select(); renderKickoff();
}
function setLeague(id) {
  const k = state.kickoff, league = LEAGUE_MAP.get(id); if (!k || !league || k.leagueId === id) return;
  k.leagueId = id; const pool = sortTeams(league.clubs, state.profile.favoriteId);
  k.homeId = pool[0].id; k.awayId = pool[1].id; k.activeSlot = 0; k.userSide = 0; k.search = '';
  $('#kickoff-search').value = ''; saveKickoff(); audio.select(); renderKickoff();
}
function assignKickoffTeam(id) {
  const k = state.kickoff, t = getTeam(id); if (!k || !t) return;
  if (k.homeId === id && k.awayId === id) return;
  const slot = k.activeSlot;
  if (slot === 0) {
    if (k.awayId === id) k.awayId = k.homeId;
    k.homeId = id;
  } else {
    if (k.homeId === id) k.homeId = k.awayId;
    k.awayId = id;
  }
  if (k.homeId === k.awayId) { const other = k.mode === 'national' ? NATIONALS : (LEAGUE_MAP.get(k.leagueId)?.clubs || CLUBS); const alt = sortTeams(other, state.profile.favoriteId).find(q => q.id !== id); if (slot === 0) k.awayId = alt.id; else k.homeId = alt.id; }
  k.activeSlot = slot === 0 ? 1 : 0;
  saveKickoff(); audio.select(); renderKickoffSide(); renderKickoffBrowser();
}
function swapTeams() {
  const k = state.kickoff; if (!k) return;
  [k.homeId, k.awayId] = [k.awayId, k.homeId]; k.userSide = 1 - k.userSide;
  saveKickoff(); audio.click(); renderKickoffSide();
}
function setActiveSlot(slot) { const k = state.kickoff; if (!k) return; k.activeSlot = slot === 1 ? 1 : 0; saveKickoff(); audio.click(); renderKickoffSide(); renderKickoffBrowser(); }
function setUserSide(side) { const k = state.kickoff; if (!k) return; k.userSide = side === 1 ? 1 : 0; saveKickoff(); audio.select(); renderKickoffSide(); }

/* ------------------------------------------------------------------ */
/* Match conditions (time, weather, season)                            */
/* ------------------------------------------------------------------ */
function timeThumbSvg(t) {
  const pos = { morning: [32, 55], forenoon: [46, 29], noon: [80, 17], afternoon: [120, 28], sunset: [131, 55], evening: [123, 21], night: [129, 17] }[t.id] || [80, 25];
  const [sx, sy] = pos, night = t.moon > .3, flood = t.flood > .18, glow = t.sunColor;
  const beams = flood ? `<polygon points="0,10 26,20 16,78 0,66" fill="rgba(214,236,255,.16)"/><polygon points="160,10 134,20 144,78 160,66" fill="rgba(214,236,255,.16)"/>` : '';
  const lamps = flood ? `<circle cx="8" cy="11" r="3.5" fill="#f2f9ff"/><circle cx="152" cy="11" r="3.5" fill="#f2f9ff"/><circle cx="8" cy="11" r="7" fill="rgba(200,230,255,.35)"/><circle cx="152" cy="11" r="7" fill="rgba(200,230,255,.35)"/>` : '';
  return `<svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="ct-${t.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.skyTop}"/><stop offset=".68" stop-color="${t.skyHorizon}"/><stop offset="1" stop-color="${t.skyHorizon}"/></linearGradient>
      <radialGradient id="cg-${t.id}" cx="${sx / 160}" cy="${sy / 90}" r=".48"><stop offset="0" stop-color="${glow}" stop-opacity=".85"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="160" height="90" fill="url(#ct-${t.id})"/>
    <rect width="160" height="90" fill="url(#cg-${t.id})" opacity="${night ? .32 : .85}"/>
    <circle cx="${sx}" cy="${sy}" r="${night ? 6 : 7.5}" fill="${night ? '#dfe9ff' : glow}"/>
    <ellipse cx="${54 + (sx > 90 ? 52 : 0)}" cy="28" rx="26" ry="5" fill="rgba(255,255,255,.12)"/>
    <ellipse cx="${104 - (sx > 90 ? 60 : 0)}" cy="38" rx="20" ry="4" fill="rgba(255,255,255,.09)"/>
    ${beams}${lamps}
    <path d="M0 66 L22 55 L138 55 L160 66 L160 90 L0 90Z" fill="#0b141b"/>
    <path d="M20 56 L140 56 L146 62 L14 62Z" fill="#172733"/>
    <g opacity=".55" fill="#2c4758"><rect x="34" y="58" width="7" height="2"/><rect x="52" y="59" width="11" height="2"/><rect x="78" y="58" width="9" height="2"/><rect x="101" y="60" width="14" height="2"/></g>
    <path d="M22 70 L138 70 L151 89 L9 89Z" fill="#1c7c49"/>
    <path d="M30 70 L44 70 L34 89 L16 89Z" fill="#238a53"/><path d="M58 70 L72 70 L68 89 L50 89Z" fill="#238a53"/><path d="M86 70 L100 70 L102 89 L84 89Z" fill="#238a53"/><path d="M114 70 L128 70 L136 89 L118 89Z" fill="#238a53"/>
    <path d="M22 70 L138 70 L151 89 L9 89Z" fill="none" stroke="rgba(255,255,255,.35)" stroke-width=".8"/>
    <line x1="80" y1="70" x2="80" y2="89" stroke="rgba(255,255,255,.3)" stroke-width=".8"/>
    <ellipse cx="80" cy="79.5" rx="11" ry="3.6" fill="none" stroke="rgba(255,255,255,.28)" stroke-width=".8"/>
  </svg>`;
}
const WEATHER_ICONS = {
  sunny: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6"/>',
  partly: '<circle cx="8.6" cy="8.2" r="3.2"/><path d="M8.6 2.4v1.4M3.4 8.2H2M5 4.6L4 3.6M12.2 4.6l1-1"/><path d="M8.5 18.6h9.1a3 3 0 0 0 .3-6 4.6 4.6 0 0 0-8.8-.9 3.5 3.5 0 0 0-.6 6.9z"/>',
  cloudy: '<path d="M6.2 13.2h9.6a2.8 2.8 0 0 0 .2-5.6 4.3 4.3 0 0 0-8.2-.8 3.3 3.3 0 0 0-1.6 6.4z"/><path d="M8.4 19.2h9.4a2.6 2.6 0 0 0 .2-5.2 4 4 0 0 0-7.6-.8 3.1 3.1 0 0 0-2 6z"/>',
  rain: '<path d="M6.6 12.6h10a2.8 2.8 0 0 0 .2-5.6 4.4 4.4 0 0 0-8.4-.8 3.4 3.4 0 0 0-1.8 6.4z"/><path d="M8.4 15.6l-1 3.2M12.4 15.6l-1 3.2M16.4 15.6l-1 3.2"/>',
  heavyRain: '<path d="M6.6 11.4h10a2.8 2.8 0 0 0 .2-5.6 4.4 4.4 0 0 0-8.4-.8 3.4 3.4 0 0 0-1.8 6.4z"/><path d="M7 14.4l-1.6 4.2M10.3 14.4l-1.6 4.2M13.6 14.4l-1.6 4.2M16.9 14.4l-1.6 4.2"/>',
  storm: '<path d="M6.6 11.4h10a2.8 2.8 0 0 0 .2-5.6 4.4 4.4 0 0 0-8.4-.8 3.4 3.4 0 0 0-1.8 6.4z"/><path d="M12.6 12.6L9.8 17h3l-1.2 4.2 4-5.4h-3l1.2-3.2z" fill="currentColor" stroke="none"/>',
  fog: '<path d="M6.8 10.4h10a2.8 2.8 0 0 0 .2-5.6 4.4 4.4 0 0 0-8.4-.8 3.4 3.4 0 0 0-1.8 6.4z"/><path d="M4.4 13.8h13.2M6.4 16.6h12M4.8 19.4h11"/>',
  snow: '<path d="M6.6 11.4h10a2.8 2.8 0 0 0 .2-5.6 4.4 4.4 0 0 0-8.4-.8 3.4 3.4 0 0 0-1.8 6.4z"/><path d="M8.2 15.4v3.6M6.6 16.6l3.2 1.2M9.8 16.6l-3.2 1.2M15.8 15.4v3.6M14.2 16.6l3.2 1.2M17.4 16.6l-3.2 1.2"/>'
};
const SEASON_ICONS = {
  spring: '<circle cx="12" cy="6.6" r="2.6"/><circle cx="17.1" cy="10.3" r="2.6"/><circle cx="15.2" cy="16.3" r="2.6"/><circle cx="8.8" cy="16.3" r="2.6"/><circle cx="6.9" cy="10.3" r="2.6"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/>',
  summer: '<circle cx="12" cy="12" r="4.4"/><path d="M12 2.4v2.4M12 19.2v2.4M2.4 12h2.4M19.2 12h2.4M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M18.8 5.2l-1.7 1.7M6.9 17.1l-1.7 1.7"/>',
  autumn: '<path d="M19.5 4.5c-6 .2-11.2 3.4-12.4 8.6-.5 2.4.5 4.3 1.8 5.8M4.5 20.5c2.4-2.2 5-4.2 8.2-6.4"/><path d="M14.2 7.2c-2.8.4-5.4 2-6.8 4.6 2.6.5 5.4-.4 7.4-2.2.6-.8.4-1.8-.6-2.4z" fill="currentColor" stroke="none"/>',
  winter: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.4 4.8L12 7.2l2.6-2.4M9.4 19.2L12 16.8l2.6 2.4M4.2 11.2l3.3 .4-.9-3.1M19.8 12.8l-3.3-.4.9 3.1M19.8 11.2l-3.3.4.9-3.1M4.2 12.8l3.3-.4-.9 3.1"/>'
};
function conditionCardsHtml() {
  const time = TIME_OPTIONS.map(t => `<button type="button" class="cond-card time-card" data-cond-key="time" data-cond-value="${t.id}" aria-pressed="false" title="${esc(t.label)} – ${t.clock}">
      <span class="cond-thumb">${timeThumbSvg(t)}</span>
      <span class="cond-label">${esc(t.label)}<small>${t.clock} UHR</small></span>
      <span class="cond-check">✓</span>
    </button>`).join('');
  const weather = WEATHER_OPTIONS.map(w => `<button type="button" class="cond-card weather-card" data-cond-key="weather" data-cond-value="${w.id}" aria-pressed="false" title="${esc(w.desc)}" style="--w-accent:${w.accent};--w-glow:${w.glow}">
      <span class="cond-visual"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${WEATHER_ICONS[w.id]}</svg></span>
      <span class="cond-label">${esc(w.label)}</span>
      <span class="cond-check">✓</span>
    </button>`).join('');
  const season = SEASON_OPTIONS.map(s => `<button type="button" class="cond-card season-card" data-cond-key="season" data-cond-value="${s.id}" aria-pressed="false" title="${esc(s.label)}" style="--s-accent:${s.accent};--s-glow:${s.glow}">
      <span class="cond-visual"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SEASON_ICONS[s.id]}</svg></span>
      <span class="cond-label">${esc(s.label)}</span>
      <span class="cond-check">✓</span>
    </button>`).join('');
  const set = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };
  set('#cond-time-grid', time); set('#cond-weather-grid', weather); set('#cond-season-grid', season);
}
function renderConditions() {
  conditionCardsHtml();
  syncConditionsUI();
  if (engine) engine.setConditions(state.conditions);
}
function renderCondMatchbar() {
  const el = $('#cond-matchbar'); if (!el) return;
  const k = state.kickoff; if (!k) { el.innerHTML = ''; return; }
  const home = getTeam(k.homeId), away = getTeam(k.awayId); if (!home || !away) { el.innerHTML = ''; return; }
  el.innerHTML = `<span class="cm-vs">
      <span class="pick-crest">${crestMarkup(home)}</span><b>${esc(home.short || home.code || home.name)}</b>
      <i>VS</i>
      <b>${esc(away.short || away.code || away.name)}</b><span class="pick-crest">${crestMarkup(away)}</span>
    </span>
    <span class="cm-meta">${esc(state.settings.difficulty)} · ${state.settings.halfLength} Min · ${esc(state.settings.camera)}</span>`;
}
function syncConditionsUI() {
  if (!$('#screen-conditions')) return;
  const c = state.conditions, t = TIME_MAP.get(c.time), w = WEATHER_MAP.get(c.weather), s = SEASON_MAP.get(c.season);
  $$('#screen-conditions [data-cond-key]').forEach(b => {
    const on = c[b.dataset.condKey] === b.dataset.condValue;
    b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  const set = (sel, val) => { const el = $(sel); if (el && el.textContent !== val) el.textContent = val; };
  set('#pv-clock', t.clock); set('#pv-weather', w.label.toUpperCase()); set('#pv-title', t.label.toUpperCase()); set('#pv-desc', w.desc);
  const tags = $('#pv-tags');
  if (tags) tags.innerHTML = `<span class="pv-tag time">${esc(t.label)}</span><span class="pv-tag weather">${esc(w.label)}</span><span class="pv-tag season">${esc(s.label)}</span>`;
  const frame = $('#pv-frame'); if (frame) { frame.dataset.time = c.time; frame.dataset.weather = c.weather; frame.dataset.season = c.season; }
  renderCondMatchbar();
}
function applyConditionsState() {
  saveConditions();
  if (engine) engine.setConditions(state.conditions);
  syncConditionsUI();
  renderKickoffConditions();
}
function setCondition(key, value) {
  const map = key === 'time' ? TIME_MAP : key === 'weather' ? WEATHER_MAP : key === 'season' ? SEASON_MAP : null;
  if (!map || !map.has(value) || state.conditions[key] === value) { audio.click(); return; }
  state.conditions = normalizeConditions({ ...state.conditions, [key]: value });
  applyConditionsState(); audio.select();
}
function randomConditions() {
  const pick = list => list[Math.floor(Math.random() * list.length)].id;
  state.conditions = normalizeConditions({ time: pick(TIME_OPTIONS), weather: pick(WEATHER_OPTIONS), season: pick(SEASON_OPTIONS) });
  applyConditionsState(); audio.select();
  showToast(`ZUFÄLLIG: ${TIME_MAP.get(state.conditions.time).label} · ${WEATHER_MAP.get(state.conditions.weather).label} · ${SEASON_MAP.get(state.conditions.season).label}`, 1900);
}
function defaultConditions() {
  state.conditions = normalizeConditions(DEFAULT_CONDITIONS);
  applyConditionsState(); audio.select(); showToast('Standard-Spielbedingungen wiederhergestellt', 1500);
}
function backToKickoff() {
  renderKickoffSide(); audio.back(); setScreen('kickoff');
}

/* ------------------------------------------------------------------ */
/* Squad modal                                                         */
/* ------------------------------------------------------------------ */
function openSquad(teamId) {
  const t = getTeam(teamId); if (!t) return;
  const posKey = r => ({ GK: 'goalkeeping', DF: 'defending', MF: 'passing', FW: 'shooting' }[r] || 'pace');
  const row = (p, bench = false) => `<div class="squad-row${bench ? ' bench' : ''}">
    <span class="s-num">${p.number}</span>
    <span class="s-name">${esc(p.name)}${p.captain ? ' <small style="display:inline;color:var(--lime)">© KAPITÄN</small>' : ''}<small>${esc(p.posLabel)}${p.foot ? ' · ' + p.foot + 'FUSS' : ''}</small></span>
    <span class="s-stat">${esc(p.pos)}</span><span class="s-stat">${p.stats[posKey(p.role)]}</span><span class="s-ovr">${p.overall}</span>
  </div>`;
  const starters = t.starters.map(p => row(p, false)).join('');
  const bench = t.bench.map(p => row(p, true)).join('');
  const stars = t.stars.map(p => `<div class="star-player"><span class="s-ovr">${p.overall}</span><div><strong>#${p.number} ${esc(p.name)}</strong><small>${esc(p.posLabel)} · ${esc(p.pos)}</small></div></div>`).join('');
  const keys = ['pace', 'shooting', 'passing', 'dribbling', 'defending', 'physical', 'goalkeeping'];
  const labels = { pace: 'TEM', shooting: 'SCH', passing: 'PAS', dribbling: 'DRI', defending: 'DEF', physical: 'PHY', goalkeeping: 'TW' };
  const bars = keys.map(k => {
    const avg = Math.round(t.starters.reduce((a, p) => a + p.stats[k], 0) / 11);
    return `<div class="pos-bar"><span>${labels[k]}</span><i style="--val:${avg}%"></i><b>${avg}</b></div>`;
  }).join('');
  $('#squad-eyebrow').textContent = (t.type === 'national' ? 'NATIONALMANNSCHAFT' : (t.leagueName || 'VEREIN').toUpperCase()) + ' · SAISON 27';
  $('#squad-title').textContent = t.name.toUpperCase();
  $('#squad-body').innerHTML = `
    <div class="squad-hero">
      ${crestBox(t)}
      <div class="squad-hero-info"><h3>${esc(t.name)}</h3><span>${esc(teamLine(t))} · 18-Mann-Kader</span></div>
      <div class="squad-badges">
        <div class="squad-badge"><b>${t.rating}</b><small>TEAMSTÄRKE</small></div>
        <div class="squad-badge"><b>${t.formation}</b><small>FORMATION</small></div>
        <div class="squad-badge"><b>${t.stars[0]?.overall || 0}</b><small>TOP-STAR</small></div>
      </div>
    </div>
    <div class="squad-cols">
      <div>
        <p class="squad-section-title">Startaufstellung · ${t.formation}</p>
        <div class="squad-list"><div class="squad-headrow"><span>#</span><span>Spieler</span><span>Pos</span><span>Stk</span><span>OVR</span></div>${starters}</div>
        <p class="squad-section-title" style="margin-top:16px">Ersatzbank</p>
        <div class="squad-list">${bench}</div>
      </div>
      <div>
        <p class="squad-section-title">Schlüsselspieler</p>
        ${stars}
        <p class="squad-section-title" style="margin-top:16px">Teamstärken</p>
        <div class="pos-bars">${bars}</div>
        <p class="set-note" style="margin-top:14px">Fähigkeiten beeinflussen Tempo, Passgenauigkeit, Schusskraft, Zweikämpfe und Torwartparaden direkt im 3D-Match.</p>
      </div>
    </div>`;
  $('#squad-modal').hidden = false;
}
function closeSquad() { $('#squad-modal').hidden = true; }

/* ------------------------------------------------------------------ */
/* Settings                                                            */
/* ------------------------------------------------------------------ */
function optionRow(label, note, key, options) {
  return `<div class="set-row"><div class="set-label">${label}${note ? `<small>${note}</small>` : ''}</div><div class="set-options">${options.map(o => `<button type="button" class="set-opt${String(state.settings[key]) === String(o.v) ? ' active' : ''}" data-set-key="${key}" data-set-value="${esc(o.v)}">${esc(o.l)}</button>`).join('')}</div></div>`;
}
function rangeRow(label, note, key) {
  const v = state.settings[key];
  return `<div class="set-row"><label for="set-${key}">${label}${note ? `<small style="display:block;font-size:9px;color:var(--muted);font-weight:500;margin-top:2px">${note}</small>` : ''}</label><div class="range-wrap"><input id="set-${key}" type="range" min="0" max="100" step="5" value="${v}" data-range="${key}"><span class="range-value" id="set-val-${key}">${v}%</span></div></div>`;
}
function renderSettings() {
  const card = (icon, title, sub, body, wide = false) => `<section class="set-card${wide ? ' wide' : ''}"><div class="set-card-head"><span class="set-card-icon">${icon}</span><div><h3>${title}</h3><small>${sub}</small></div></div>${body}</section>`;
  const game = [
    optionRow('Schwierigkeit', 'Stärke & Reaktion der KI', 'difficulty', DIFFICULTY_OPTIONS.map(v => ({ v, l: v }))),
    optionRow('Spielzeit', 'Gesamtdauer des Matches', 'halfLength', HALF_OPTIONS),
    optionRow('Kamera', 'Perspektive im Stadion', 'camera', CAMERA_OPTIONS.map(v => ({ v, l: v })))
  ].join('');
  const graphics = [
    optionRow('Grafikqualität', 'Schatten, Rasen & Zuschauer', 'quality', QUALITY_OPTIONS.map(v => ({ v, l: v }))),
    optionRow('Auflösung', 'Render-Auflösung begrenzen', 'resolution', RESOLUTION_OPTIONS.map(v => ({ v, l: v }))),
    optionRow('FPS-Limit', 'Bildwiederholungen pro Sekunde', 'fps', FPS_OPTIONS.map(v => ({ v, l: String(v) })))
  ].join('');
  const audioHtml = rangeRow('Musiklautstärke', 'Atmosphärischer Night-Shift-Pad', 'music') + rangeRow('Soundlautstärke', 'Pfiffe, Schüsse, Jubel & Stadionrauschen', 'sound') +
    `<p class="set-note">Tipp: Änderungen werden sofort übernommen und automatisch auf diesem Gerät gespeichert. Bei schwächeren Geräten empfehlen wir <b>Niedrig</b> oder <b>Mittel</b> sowie <b>1280×720</b>.</p>`;
  $('#settings-root').innerHTML = card('▶', 'SPIEL', 'Match & Steuerung', game) + card('◈', 'GRAFIK & LEISTUNG', 'Qualität & Performance', graphics) + card('♪', 'AUDIO', 'Musik & Stadionatmosphäre', audioHtml, true);
}
function applySettings() {
  if (engine) engine.applySettings(state.settings);
  audio.setVolumes(state.settings.sound, state.settings.music);
}
function changeSetting(key, value) {
  if (['halfLength', 'fps', 'sound', 'music'].includes(key)) value = Number(value);
  if (state.settings[key] === value) return;
  state.settings[key] = value; saveSettings(); applySettings(); audio.select();
  renderSettings();
}
function resetSettings() {
  state.settings = defaultSettings(); saveSettings(); applySettings(); audio.select(); renderSettings(); showToast('Einstellungen zurückgesetzt');
}

/* ------------------------------------------------------------------ */
/* Menu toast / timers                                                 */
/* ------------------------------------------------------------------ */
const gameTimers = { toast: 0, banner: 0, intro: 0, goal: 0 };
function showToast(text, ms = 1600) {
  const el = $('#toast'); if (!el || !text) return;
  el.textContent = text; el.classList.add('show');
  clearTimeout(gameTimers.toast); gameTimers.toast = setTimeout(() => el.classList.remove('show'), ms);
}
function hideToast() { const el = $('#toast'); if (el) el.classList.remove('show'); clearTimeout(gameTimers.toast); }
function showBanner(title, sub = '', ms = 1300) {
  const el = $('#match-banner'); if (!el) return;
  $('#banner-title').textContent = title; $('#banner-sub').textContent = sub || '';
  el.hidden = false; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
  clearTimeout(gameTimers.banner); gameTimers.banner = setTimeout(hideBanner, ms);
}
function hideBanner() { const el = $('#match-banner'); if (el) { el.classList.remove('show'); el.hidden = true; } clearTimeout(gameTimers.banner); }
function clearGameOverlays() {
  hideToast(); hideBanner();
  for (const id of ['#goal-overlay', '#halftime-overlay', '#fulltime-overlay']) { const el = $(id); if (el) el.hidden = true; }
  clearTimeout(gameTimers.goal); clearTimeout(gameTimers.intro);
  $('#pause-overlay').hidden = true;
}
function updateStickVisual() {
  const knob = $('#stick-knob'); if (knob) knob.style.transform = 'translate(0px,0px)';
  const base = $('#stick-base'); if (base) base.classList.remove('active');
}
function resetStick() {
  state.stickPointer = null; updateStickVisual();
  if (engine) engine.setInput(0, 0);
}
function clearKeys() {
  state.keys = Object.create(null); state.touchSprint = false; state.sprintKey = false;
  if (engine) { engine.clearInput(); engine.setSprint(false); updateStickVisual(); }
  $$('.tbtn.pressed,.tbtn.held').forEach(b => b.classList.remove('pressed', 'held'));
}
function updateMoveInput() {
  if (!engine || !state.inMatch || state.paused) return;
  const k = state.keys;
  const x = (k.d || k.arrowright ? 1 : 0) - (k.a || k.arrowleft ? 1 : 0);
  const z = (k.s || k.arrowdown ? 1 : 0) - (k.w || k.arrowup ? 1 : 0);
  if (state.stickPointer !== null) return; // virtual stick owns movement while active
  engine.setInput(x, z);
  engine.setSprint(!!state.sprintKey || state.touchSprint);
}

/* ------------------------------------------------------------------ */
/* Match lifecycle                                                     */
/* ------------------------------------------------------------------ */
function startTouchModeIfNeeded() {
  if (state.touchPreferred || window.innerWidth <= 900) document.body.classList.add('touch-mode');
  else document.body.classList.remove('touch-mode');
}
function startMatch() {
  const k = state.kickoff; if (!k) return;
  const home = getTeam(k.homeId), away = getTeam(k.awayId); if (!home || !away || home.id === away.id) return;
  clearGameOverlays(); clearKeys(); resetStick();
  state.match = { home, away, userSide: k.userSide === 1 ? 1 : 0 };
  state.paused = false; state.inMatch = true; state.keys = Object.create(null);
  $('#menu-root').hidden = true; $('#team-modal').hidden = true; $('#squad-modal').hidden = true;
  $('#game-ui').hidden = false; document.body.classList.add('in-game'); startTouchModeIfNeeded();
  const tp = $('#touch-pad'); if (tp) tp.dataset.mode = 'attack';
  // scoreboard
  $('#sb-home-crest').innerHTML = crestMarkup(home); $('#sb-away-crest').innerHTML = crestMarkup(away);
  $('#sb-home-short').textContent = home.short || home.code || 'HEI'; $('#sb-away-short').textContent = away.short || away.code || 'AUS';
  $('#sb-home-name').textContent = home.name; $('#sb-away-name').textContent = away.name;
  $('#sb-score').textContent = '0'; $('#sb-score-away').textContent = '0'; $('#sb-clock').textContent = "00'"; $('#sb-half').textContent = '1. HALBZEIT';
  $('#pc-num').textContent = '–'; $('#pc-name').textContent = 'Aufstellung'; $('#pc-meta').textContent = '–'; $('#pc-stamina').style.width = '100%';
  $('#poss-home').style.width = '50%'; $('#poss-away').style.width = '50%'; $('#hud-prompt').hidden = true;
  $('#pause-btn').hidden = false;
  // intro card
  const intro = $('#intro-overlay'); intro.hidden = false;
  $('#intro-home-crest').innerHTML = crestMarkup(home); $('#intro-away-crest').innerHTML = crestMarkup(away);
  $('#intro-home-name').textContent = home.name.toUpperCase(); $('#intro-away-name').textContent = away.name.toUpperCase();
  clearTimeout(gameTimers.intro); gameTimers.intro = setTimeout(() => { intro.hidden = true; }, 1620);
  const touch = document.body.classList.contains('touch-mode');
  if (touch) $('#pause-btn').hidden = false;
  try {
    engine.setConditions(state.conditions);
    engine.startMatch(home, away, state.match.userSide, state.settings);
    engine.setPaused(false);
  } catch (err) {
    console.error(err); showToast('Match konnte nicht gestartet werden', 3000); quitToMenu(); return;
  }
  if (!minimapRunning) { minimapRunning = true; requestAnimationFrame(drawMinimapFrame); }
  audio.startCrowd();
}
function togglePause(force) {
  if (!state.inMatch || !engine) return;
  if (engine.state === 'fulltime') return;
  const next = typeof force === 'boolean' ? force : !state.paused;
  if (next === state.paused) return;
  if (next) {
    state.paused = true; engine.setPaused(true); clearKeys(); resetStick();
    if (state.match) {
      $('#pause-score').textContent = `${engine.score[0]} : ${engine.score[1]}`;
      $('#pause-sub').textContent = `${state.match.home.name} vs. ${state.match.away.name} · ${engine.minute}'`;
    }
    $('#pause-overlay').hidden = false; audio.click();
  } else {
    state.paused = false; $('#pause-overlay').hidden = true; engine.setPaused(false); audio.click();
  }
}
function rematch() {
  if (!state.inMatch) return;
  togglePause(false); engine.setPaused(false); state.paused = false; startMatch();
}
function quitToMenu() {
  clearGameOverlays(); clearKeys(); resetStick();
  if (engine) { engine.setPaused(false); engine.setModeMenu(); }
  state.inMatch = false; state.paused = false; state.match = null;
  $('#game-ui').hidden = true; $('#menu-root').hidden = false; document.body.classList.remove('in-game', 'touch-mode');
  clearTimeout(gameTimers.intro); audio.stopCrowd(); setScreen('home'); renderHome();
}

function handleEvent(type, payload) {
  if (type === 'hud') { updateHUD(payload); return; }
  if (!state.inMatch) return;
  if (type === 'toast') { showToast(payload); return; }
  if (type === 'kickoff') {
    clearTimeout(gameTimers.goal); $('#goal-overlay').hidden = true; $('#halftime-overlay').hidden = true;
    if (payload.intro) return;
    const team = payload.team === 0 ? state.match?.home : state.match?.away;
    const mine = state.match && payload.team === state.match.userSide;
    showBanner(mine ? 'DEIN ANSTOSS' : 'GEGNER-ANSTOSS', team ? team.name.toUpperCase() : '', 1200);
    audio.whistle(false);
    return;
  }
  if (type === 'state') {
    if (payload.state === 'live') { $('#halftime-overlay').hidden = true; $('#intro-overlay').hidden = true; }
    return;
  }
  if (type === 'goal') { showGoal(payload); return; }
  if (type === 'halftime') { showHalftime(payload); return; }
  if (type === 'fulltime') { showFulltime(payload); return; }
  if (type === 'shot') { audio.kick(.85); return; }
  if (type === 'tackle') { audio.tackle(); audio.burst(.25, .5); return; }
  if (type === 'save') { audio.save(); audio.burst(.35, .7); return; }
  if (type === 'block') { audio.tackle(); return; }
}
function updateHUD(h) {
  if (!state.inMatch || !h) return;
  const m = state.match; if (!m) return;
  const hs = String(h.score[0]), as = String(h.score[1]);
  const set = (sel, val) => { const el = $(sel); if (el && el.textContent !== String(val)) el.textContent = val; };
  set('#sb-score', hs); set('#sb-score-away', as);
  set('#sb-clock', `${String(h.minute).padStart(2, '0')}'`);
  set('#sb-half', h.state === 'halftime' ? 'HALBZEIT' : h.state === 'fulltime' ? 'ABPFIFF' : `${h.half || 1}. HALBZEIT`);
  const homePoss = m.userSide === 0 ? h.possession : 100 - h.possession;
  const ph = $('#poss-home'), pa = $('#poss-away'); if (ph) ph.style.width = `${homePoss}%`; if (pa) pa.style.width = `${100 - homePoss}%`;
  if (h.selected) {
    set('#pc-num', h.selected.number); set('#pc-name', h.selected.name);
    set('#pc-meta', `${h.selected.pos} · ${h.selected.overall} OVR`);
    const st = $('#pc-stamina'); if (st) { st.style.width = `${h.selected.stamina}%`; st.style.background = h.selected.stamina < 30 ? '#ff4d7d' : h.selected.stamina < 55 ? '#ffc857' : 'var(--lime)'; }
  }
  const promptEl = $('#hud-prompt');
  const showPrompt = !!h.prompt && (h.state === 'live' || h.state === 'kickoff') && !state.paused;
  promptEl.hidden = !showPrompt; if (showPrompt && promptEl.textContent !== h.prompt) promptEl.textContent = h.prompt;
  updateTouchContext(h);
}
/* Touch pad swaps between attacking (SHOOT/THROUGH/PASS/SPRINT & SKILL) and
   defending (TACKLE/PRESS/SWITCH/SPRINT) depending on who has the ball. */
function updateTouchContext(h) {
  const pad = $('#touch-pad'); if (!pad || !engine) return;
  const b = engine.ball, us = state.match ? state.match.userSide : 0;
  let attack;
  if (h.hasBall || h.keeperHasBall) attack = true;
  else if (b && !b.owner && b.passTarget && b.passTeam === us && b.passTarget.team === us) attack = true;
  else if (h.state === 'intro' || h.state === 'halftime' || h.state === 'fulltime') attack = pad.dataset.mode !== 'defense';
  else attack = false;
  const mode = attack ? 'attack' : 'defense';
  if (pad.dataset.mode !== mode) pad.dataset.mode = mode;
  if (attack && b && b.owner) {
    const dir = engine.dir[us] || 1;
    const ownHalf = b.owner.isGK || b.owner.x * dir < -2;
    const btn = $('#tbtn-attack-primary'); if (!btn) return;
    const action = ownHalf ? 'clear' : 'shoot';
    if (btn.dataset.action !== action) btn.dataset.action = action;
    const label = ownHalf ? 'CLEAR' : 'SHOOT';
    const sp = btn.firstElementChild;
    if (sp && sp.textContent !== label) sp.textContent = label;
  }
}
let minimapRunning = false;
function drawMinimapFrame() {
  if (!state.inMatch || !engine || !state.match) { minimapRunning = false; return; }
  requestAnimationFrame(drawMinimapFrame);
  if (typeof engine.getMinimapData !== 'function') return;
  const canvas = $('#minimap-canvas'); if (!canvas) return;
  const ctx = canvas.getContext('2d'); if (!ctx) return;
  const W = canvas.width, H = canvas.height, d = engine.getMinimapData();
  ctx.clearRect(0, 0, W, H);
  // pitch geometry (keeps true 105:68 proportions inside the panel)
  const fw = Math.min(W - 22, (H - 20) * (105 / 68)), fh = fw * (68 / 105);
  const x0 = (W - fw) / 2, y0 = (H - fh) / 2;
  const mx = x => x0 + (x + d.halfX) / (2 * d.halfX) * fw;
  const mz = z => y0 + (z + d.halfZ) / (2 * d.halfZ) * fh;
  // grass with mowing bands
  ctx.fillStyle = '#0e3a25'; ctx.fillRect(x0, y0, fw, fh);
  const bands = 10, bw = fw / bands;
  for (let i = 0; i < bands; i++) { ctx.fillStyle = i % 2 ? 'rgba(38,120,72,.6)' : 'rgba(24,94,56,.6)'; ctx.fillRect(x0 + i * bw, y0, bw + .5, fh); }
  // markings
  ctx.strokeStyle = 'rgba(235,255,240,.42)'; ctx.lineWidth = 1.1;
  ctx.strokeRect(x0 + 1, y0 + 1, fw - 2, fh - 2);
  ctx.beginPath(); ctx.moveTo(x0 + fw / 2, y0); ctx.lineTo(x0 + fw / 2, y0 + fh); ctx.stroke();
  ctx.beginPath(); ctx.arc(x0 + fw / 2, y0 + fh / 2, fh * .16, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(x0 + fw / 2, y0 + fh / 2, 1.6, 0, Math.PI * 2); ctx.fillStyle = 'rgba(235,255,240,.55)'; ctx.fill();
  const boxW = fw * .155, boxH = fh * .52, sixW = fw * .055, sixH = fh * .26;
  ctx.strokeRect(x0, y0 + (fh - boxH) / 2, boxW, boxH);
  ctx.strokeRect(x0 + fw - boxW, y0 + (fh - boxH) / 2, boxW, boxH);
  ctx.strokeRect(x0, y0 + (fh - sixH) / 2, sixW, sixH);
  ctx.strokeRect(x0 + fw - sixW, y0 + (fh - sixH) / 2, sixW, sixH);
  // goals
  ctx.fillStyle = 'rgba(217,255,54,.65)'; ctx.fillRect(x0 - 3, y0 + fh / 2 - fh * .09, 3, fh * .18);
  ctx.fillStyle = 'rgba(255,77,125,.7)'; ctx.fillRect(x0 + fw, y0 + fh / 2 - fh * .09, 3, fh * .18);
  // player dots (opponents first, user team on top)
  const dotAt = (p, color, r) => {
    const px = mx(p.x), py = mz(p.z);
    if (p.selected) {
      ctx.beginPath(); ctx.arc(px, py, r + 3.6, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.beginPath(); ctx.arc(px, py, r + 5.6, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(217,255,54,.35)'; ctx.lineWidth = 3; ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
    if (p.isGK) { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.3; ctx.stroke(); } else { ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.lineWidth = .9; ctx.stroke(); }
  };
  for (const p of d.players) if (!p.user) dotAt(p, '#ff4d7d', p.selected ? 3.8 : 2.9);
  for (const p of d.players) if (p.user) dotAt(p, p.selected ? '#eaff7a' : '#d9ff36', p.selected ? 4 : 3);
  // ball + short velocity streak
  const bx = mx(d.ball.x), by = mz(d.ball.z);
  const spd = Math.hypot(d.ball.vx, d.ball.vz);
  if (spd > 2) {
    const k = Math.min(9, spd * .22) / (spd || 1);
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + d.ball.vx * k * (fw / (2 * d.halfX)), by + d.ball.vz * k * (fh / (2 * d.halfZ))); ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(bx, by, 3.6, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.85)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.beginPath(); ctx.arc(bx, by, 5.5, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 1; ctx.stroke();
}
function showGoal(p) {
  hideBanner(); clearTimeout(gameTimers.goal);
  const m = state.match; if (!m) return;
  const userGoal = p.team === m.userSide;
  const userTeam = m.userSide === 0 ? m.home : m.away, oppTeam = m.userSide === 0 ? m.away : m.home;
  const el = $('#goal-overlay'); el.hidden = false; el.classList.toggle('opp-goal', !userGoal);
  if (p.ownGoal) $('#goal-kicker').textContent = 'EIGENTOR · ' + (userGoal ? oppTeam.name.toUpperCase() : userTeam.name.toUpperCase());
  else $('#goal-kicker').textContent = userGoal ? `TOR FÜR ${userTeam.name.toUpperCase()}` : `GEGENTOR · ${oppTeam.name.toUpperCase()}`;
  let scorer = '';
  if (p.ownGoal && p.ownScorer) scorer = `#${p.ownScorer.number} ${p.ownScorer.name} (Eigentor)`;
  else if (p.scorer) scorer = `#${p.scorer.number} ${p.scorer.name}`;
  else scorer = 'Traumtor';
  $('#goal-scorer').textContent = `${scorer} · ${p.minute}'`;
  $('#goal-score').textContent = `${p.score[0]} : ${p.score[1]}`;
  audio.goal(p.ownGoal || !userGoal);
  gameTimers.goal = setTimeout(() => { $('#goal-overlay').hidden = true; }, 2850);
}
function showHalftime(p) {
  hideBanner(); $('#goal-overlay').hidden = true;
  const m = state.match; if (!m) return;
  const diff = p.score[m.userSide] - p.score[1 - m.userSide];
  $('#halftime-score').textContent = `${p.score[0]} : ${p.score[1]}`;
  $('#halftime-text').textContent = diff > 0 ? 'Du führst – bleib hungrig auf das nächste Tor!' : diff < 0 ? 'Noch ist alles drin. Komm entschlossen aus der Kabine!' : 'Alles offen in Halbzeit zwei – jetzt das Spiel entscheiden!';
  $('#halftime-overlay').hidden = false; audio.whistle(true);
}
function showFulltime(p) {
  clearTimeout(gameTimers.goal); $('#goal-overlay').hidden = true; $('#halftime-overlay').hidden = true; hideBanner();
  const m = state.match; if (!m) return;
  const userTeam = m.userSide === 0 ? m.home : m.away;
  const resultEl = $('#full-result'); resultEl.textContent = p.result === 'win' ? 'SIEG!' : p.result === 'loss' ? 'NIEDERLAGE' : 'UNENTSCHIEDEN';
  resultEl.className = p.result === 'win' ? 'win' : p.result === 'loss' ? 'loss' : '';
  $('#full-eyebrow').textContent = p.result === 'win' ? 'ABPFIFF · DREI PUNKTE FÜR DICH' : p.result === 'loss' ? 'ABPFIFF · HEUTE NICHT DEINE NACHT' : 'ABPFIFF · PUNKTETEILUNG';
  $('#full-score').textContent = `${p.score[0]} : ${p.score[1]}`;
  $('#full-teams').textContent = `${p.homeName} vs. ${p.awayName}`;
  $('#full-possession').textContent = `${p.possession}%`; $('#full-team').textContent = userTeam.name; $('#full-time').textContent = `${state.settings.halfLength} MIN`;
  $('#fulltime-overlay').hidden = false; clearKeys(); resetStick(); audio.finalWhistle(); audio.burst(.6, 1.8);
}

/* ------------------------------------------------------------------ */
/* Onboarding                                                          */
/* ------------------------------------------------------------------ */
function showHomeScreen() { setScreen('home'); renderHome(); }
function finishOnboarding() {
  const raw = $('#onboard-name').value; const name = raw.trim().replace(/\s+/g, ' ').slice(0, 16);
  if (name.length < 2) { $('#onboard-name-error').hidden = false; $('#onboard-name').focus(); audio.back(); return; }
  const t = getTeam(state.onboard.favId);
  if (!t) { showToast('Bitte wähle ein Favoritenteam'); return; }
  state.profile = { name, favoriteId: t.id }; state.onboard.name = name; saveProfile();
  state.kickoff = normalizeKickoff(defaultKickoff(t.id)); saveKickoff();
  $('#onboard-name-error').hidden = true; audio.select(); showHomeScreen();
}
function setOnboardFilter(filter) {
  state.onboard.filter = filter;
  $$('#onboard-filter button').forEach(b => b.classList.toggle('active', b.dataset.filter === filter));
  renderOnboardTeams();
}

/* ------------------------------------------------------------------ */
/* Touch controls                                                      */
/* ------------------------------------------------------------------ */
function setupTouch() {
  const zone = $('#stick-zone'), base = $('#stick-base'), knob = $('#stick-knob');
  if (!zone || !base || !knob) return;
  const move = e => {
    if (state.stickPointer !== e.pointerId) return;
    const r = base.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, maxR = r.width * .34;
    let vx = (e.clientX - cx) / maxR, vy = (e.clientY - cy) / maxR;
    const len = Math.hypot(vx, vy); if (len > 1) { vx /= len; vy /= len; }
    knob.style.transform = `translate(${vx * maxR}px,${vy * maxR}px)`;
    if (engine && state.inMatch && !state.paused) engine.setInput(vx, vy);
  };
  zone.addEventListener('pointerdown', e => {
    if (!state.inMatch || state.paused) return;
    if (state.stickPointer !== null) return;
    state.stickPointer = e.pointerId; try { zone.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    base.classList.add('active'); move(e); e.preventDefault();
  });
  zone.addEventListener('pointermove', e => { if (state.stickPointer === e.pointerId) { move(e); e.preventDefault(); } });
  const end = e => {
    if (state.stickPointer !== e.pointerId) return;
    state.stickPointer = null; knob.style.transform = 'translate(0px,0px)'; base.classList.remove('active');
    updateMoveInput();
  };
  zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end); zone.addEventListener('lostpointercapture', end);
  zone.addEventListener('contextmenu', e => e.preventDefault());

  $$('#touch-pad .tbtn').forEach(btn => {
    let active = false, downAt = 0;
    btn.addEventListener('pointerdown', e => {
      if (!state.inMatch) return; e.preventDefault(); e.stopPropagation();
      if (state.paused || active) return;
      const action = btn.dataset.action;
      active = true; downAt = performance.now();
      if (action === 'sprintSkill') {
        // Hold to sprint; a quick tap fires a skill move on release.
        state.touchSprint = true; btn.classList.add('held'); if (engine) engine.setSprint(true);
        try { btn.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        return;
      }
      btn.classList.add('pressed'); try { btn.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      if (engine) engine.triggerAction(action);
      if (navigator.vibrate) { try { navigator.vibrate(7); } catch (err) { /* ignore */ } }
    });
    const release = e => {
      if (!active) return;
      active = false;
      const action = btn.dataset.action;
      if (action === 'sprintSkill') {
        btn.classList.remove('held');
        state.touchSprint = false; if (engine && !state.sprintKey) engine.setSprint(false);
        if (e && e.type === 'pointerup' && performance.now() - downAt < 260 && engine) {
          engine.triggerAction('skill');
          if (navigator.vibrate) { try { navigator.vibrate(10); } catch (err) { /* ignore */ } }
        }
      } else btn.classList.remove('pressed');
    };
    btn.addEventListener('pointerup', release); btn.addEventListener('pointercancel', release); btn.addEventListener('lostpointercapture', release);
    btn.addEventListener('contextmenu', e => e.preventDefault());
  });
}

/* ------------------------------------------------------------------ */
/* Keyboard                                                            */
/* ------------------------------------------------------------------ */
const MOVE_KEYS = ['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'];
function onKeyDown(e) {
  const k = e.key.toLowerCase();
  if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) {
    if (!state.inMatch && k === 'enter' && state.screen === 'onboarding' && state.onboard.step === 1 && e.target.id === 'onboard-name') { e.preventDefault(); $('#onboard-next').click(); }
    if (!state.inMatch && k === 'escape') e.target.blur();
    return;
  }
  if (!state.inMatch) {
    if (k === 'escape') {
      if (state.screen === 'conditions') backToKickoff();
      if (!$('#team-modal').hidden) closeFavModal();
      if (!$('#squad-modal').hidden) closeSquad();
    }
    if (k === 'enter' && state.screen === 'onboarding' && state.onboard.step === 1 && state.onboard.name.trim().length >= 2) { e.preventDefault(); $('#onboard-next').click(); }
    return;
  }
  if (MOVE_KEYS.includes(k)) { e.preventDefault(); if (state.paused) return; state.keys[k] = true; updateMoveInput(); return; }
  if (e.key === 'Shift' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') { e.preventDefault(); state.sprintKey = true; if (!state.paused && engine) engine.setSprint(true); return; }
  if (!state.paused && (k === ' ' || k === 'tab' || k === 'escape' || ['e', 'q', 'r', 'f', 'g', 'p'].includes(k))) e.preventDefault();
  if (e.repeat) return;
  if (k === 'escape' || k === 'p') { togglePause(); return; }
  if (state.paused || !engine) return;
  if (k === 'tab') engine.triggerAction('switch');
  else if (k === 'e') engine.triggerAction('pass');
  else if (k === 'q') engine.triggerAction('through');
  else if (k === 'r') engine.triggerAction('cross');
  else if (k === ' ') engine.triggerAction('shoot');
  else if (k === 'f' || k === 'g') engine.triggerAction('tackle');
}
function onKeyUp(e) {
  if (!state.inMatch) return;
  const k = e.key.toLowerCase();
  if (MOVE_KEYS.includes(k)) { state.keys[k] = false; e.preventDefault(); updateMoveInput(); return; }
  if (e.key === 'Shift' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
    state.sprintKey = false; if (engine && !state.paused) engine.setSprint(!!state.touchSprint);
  }
}

/* ------------------------------------------------------------------ */
/* Event bindings                                                      */
/* ------------------------------------------------------------------ */
function bindEvents() {
  // global audio unlock + automatic touch detection
  window.addEventListener('pointerdown', () => { audio.ensure(); }, { once: true, passive: true });
  window.addEventListener('touchstart', () => { state.touchPreferred = true; if (state.inMatch) document.body.classList.add('touch-mode'); }, { passive: true });

  // onboarding step 1
  const nameInput = $('#onboard-name');
  nameInput.addEventListener('input', () => {
    state.onboard.name = nameInput.value; updateOnboardCount();
    if (nameInput.value.trim().length >= 2) $('#onboard-name-error').hidden = true;
  });
  $$('.onboard-quick .chip').forEach(b => b.addEventListener('click', () => {
    nameInput.value = b.dataset.name; state.onboard.name = b.dataset.name; updateOnboardCount(); $('#onboard-name-error').hidden = true; audio.click(); nameInput.focus();
  }));
  $('#onboard-next').addEventListener('click', () => {
    const name = nameInput.value.trim().replace(/\s+/g, ' ');
    if (name.length < 2) { $('#onboard-name-error').hidden = false; nameInput.focus(); audio.back(); return; }
    state.onboard.name = name.slice(0, 16); state.onboard.step = 2; audio.select(); renderOnboardStep();
  });
  $('#onboard-back').addEventListener('click', () => { state.onboard.step = 1; audio.back(); renderOnboardStep(); });
  $('#onboard-search').addEventListener('input', e => { state.onboard.search = e.target.value; renderOnboardTeams(); });
  $('#onboard-filter').addEventListener('click', e => { const b = e.target.closest('[data-filter]'); if (!b) return; audio.click(); setOnboardFilter(b.dataset.filter); });
  $('#onboard-fav-grid').addEventListener('click', e => {
    const b = e.target.closest('[data-onboard-team]'); if (!b) return;
    state.onboard.favId = b.dataset.onboardTeam; audio.select(); renderOnboardTeams(); renderOnboardPick();
  });
  $('#onboard-finish').addEventListener('click', finishOnboarding);

  // brand / profile / home navigation
  $('#brand-home').addEventListener('click', () => { if (state.inMatch) return; if (state.profile) { audio.back(); showHomeScreen(); } });
  $('#profile-pill').addEventListener('click', () => { audio.click(); openFavModal(); });
  $$('.nav-btn').forEach(b => b.addEventListener('click', () => {
    const dest = b.dataset.goto; audio.select();
    if (dest === 'kickoff') { initKickoffInputs(); renderKickoff(); setScreen('kickoff'); }
    else if (dest === 'favorite') openFavModal();
    else if (dest === 'settings') { renderSettings(); setScreen('settings'); }
    else if (dest === 'about') setScreen('about');
  }));
  $('#home-fav-card').addEventListener('click', e => {
    const b = e.target.closest('[data-home-action]'); if (!b || !state.profile) return;
    const act = b.dataset.homeAction;
    if (act === 'quick') quickMatch();
    else if (act === 'change') { audio.click(); openFavModal(); }
    else if (act === 'squad') { audio.click(); openSquad(state.profile.favoriteId); }
  });
  $$('[data-back]').forEach(b => b.addEventListener('click', () => { audio.back(); showHomeScreen(); }));

  // favourite modal
  $$('[data-close-modal]').forEach(b => b.addEventListener('click', () => { audio.back(); closeFavModal(); }));
  $('#fav-modal-search').addEventListener('input', e => { state.favModal.search = e.target.value; renderFavModal(); });
  $('#fav-modal-filter').addEventListener('click', e => {
    const b = e.target.closest('[data-filter]'); if (!b) return;
    state.favModal.filter = b.dataset.filter; audio.click();
    $$('#fav-modal-filter button').forEach(x => x.classList.toggle('active', x.dataset.filter === state.favModal.filter));
    renderFavModal();
  });
  $('#fav-modal-grid').addEventListener('click', e => { const b = e.target.closest('[data-fav-team]'); if (b) chooseFavorite(b.dataset.favTeam); });

  // squad modal
  $$('[data-close-squad]').forEach(b => b.addEventListener('click', () => { audio.back(); closeSquad(); }));

  // kickoff
  $('#side-pick-home').addEventListener('click', e => {
    if (e.target.closest('[data-side-squad]')) { audio.click(); openSquad(e.target.closest('[data-side-squad]').dataset.sideSquad); return; }
    setActiveSlot(0);
  });
  $('#side-pick-away').addEventListener('click', e => {
    if (e.target.closest('[data-side-squad]')) { audio.click(); openSquad(e.target.closest('[data-side-squad]').dataset.sideSquad); return; }
    setActiveSlot(1);
  });
  $('#swap-teams').addEventListener('click', swapTeams);
  $('#user-side-toggle').addEventListener('click', e => { const b = e.target.closest('[data-userside]'); if (b) setUserSide(Number(b.dataset.userside)); });
  $$('.slot-toggle').forEach(b => b.addEventListener('click', () => setActiveSlot(b.id === 'slot-toggle-away' ? 1 : 0)));
  $('#kickoff-mode').addEventListener('click', e => { const b = e.target.closest('[data-mode]'); if (b) setKickoffMode(b.dataset.mode); });
  $('#league-rail').addEventListener('click', e => { const b = e.target.closest('[data-league]'); if (b) setLeague(b.dataset.league); });
  $('#kickoff-grid').addEventListener('click', e => { const b = e.target.closest('[data-kick-team]'); if (b) assignKickoffTeam(b.dataset.kickTeam); });
  $('#kickoff-search').addEventListener('input', e => { const k = state.kickoff; if (!k) return; k.search = e.target.value; renderKickoffBrowser(); });
  // ANSTOSS opens the pre-match conditions screen; the second ANSTOSS starts the match
  $('#start-match').addEventListener('click', () => { audio.ensure(); audio.select(); setScreen('conditions'); });
  $('#kickoff-cond').addEventListener('click', () => { audio.select(); setScreen('conditions'); });

  // conditions screen
  $('#screen-conditions').addEventListener('click', e => {
    const b = e.target.closest('[data-cond-key]'); if (!b) return;
    setCondition(b.dataset.condKey, b.dataset.condValue);
  });
  $('#conditions-back').addEventListener('click', backToKickoff);
  $('#cond-random').addEventListener('click', randomConditions);
  $('#cond-default').addEventListener('click', defaultConditions);
  $('#cond-start').addEventListener('click', () => { audio.ensure(); audio.whistle(false); startMatch(); });

  // settings
  $('#settings-root').addEventListener('click', e => {
    const b = e.target.closest('[data-set-key]'); if (!b) return;
    changeSetting(b.dataset.setKey, b.dataset.setValue);
  });
  $('#settings-root').addEventListener('input', e => {
    const input = e.target.closest('[data-range]'); if (!input) return;
    const key = input.dataset.range, val = clamp(Number(input.value), 0, 100);
    state.settings[key] = val; saveSettings(); applySettings();
    const label = $('#set-val-' + key); if (label) label.textContent = `${val}%`;
  });
  $('#reset-settings').addEventListener('click', resetSettings);

  // game buttons
  $('#pause-btn').addEventListener('click', () => togglePause());
  $('#resume-game').addEventListener('click', () => togglePause(false));
  $('#restart-game').addEventListener('click', rematch);
  $('#quit-game').addEventListener('click', () => { audio.back(); quitToMenu(); });
  $('#full-rematch').addEventListener('click', () => { audio.select(); rematch(); });
  $('#full-menu').addEventListener('click', () => { audio.back(); quitToMenu(); });

  // keyboard / window
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => { if (state.inMatch) { clearKeys(); resetStick(); } });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.inMatch && !state.paused && engine && ['live', 'kickoff', 'intro'].includes(engine.state)) togglePause(true);
  });
  window.addEventListener('resize', () => {
    if (!state.inMatch) return;
    startTouchModeIfNeeded();
    const portraitSmall = window.innerWidth <= 900 && window.innerHeight > window.innerWidth;
    if (portraitSmall && engine && !state.paused && ['live', 'kickoff', 'intro'].includes(engine.state)) togglePause(true);
  });
}

/* ------------------------------------------------------------------ */
/* Init                                                                */
/* ------------------------------------------------------------------ */
function init() {
  state.touchPreferred = window.matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 0 && window.matchMedia('(hover: none)').matches);
  state.settings = loadSettings();
  state.conditions = loadConditions();
  state.profile = loadProfile();
  state.kickoff = state.profile ? normalizeKickoff(readJSON(KEY_KICKOFF)) : null;
  if (state.kickoff) saveKickoff();
  state.onboard.name = '';
  state.onboard.favId = sortTeams(NATIONALS, null)[0].id;
  bindEvents(); setupTouch();
  try {
    engine = new MatchEngine($('#stage'), handleEvent);
    engine.applySettings(state.settings);
    engine.setConditions(state.conditions);
  } catch (err) {
    console.error(err);
    const boot = $('#boot');
    if (boot) boot.innerHTML = '<div class="boot-mark">N<span>FC</span></div><strong>WEBGL NICHT VERFÜGBAR</strong><small style="max-width:340px;text-align:center;line-height:1.6">Bitte aktiviere die Hardwarebeschleunigung oder öffne die Seite in einem aktuellen Browser mit WebGL-Unterstützung.</small>';
    return;
  }
  audio.setVolumes(state.settings.sound, state.settings.music);
  if (state.profile) showHomeScreen(); else showOnboarding();
  window.NOCTURNE = { engine, state, audio };
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const boot = $('#boot'); if (!boot) return;
    boot.classList.add('done'); setTimeout(() => boot.remove(), 560);
  }));
}
init();
