/* NOCTURNE FC 27 – match conditions (time of day, weather, season) shared by UI and 3D stadium */

export const TIME_OPTIONS = [
  { id: 'morning', label: 'Morgens', clock: '07:00', skyTop: '#254a74', skyHorizon: '#f6b88b', sunColor: '#ffd7b0', sunIntensity: 1.8, sunPos: [62, 24, 34], sunVis: .85, hemiSky: '#cfe0ff', hemiGround: '#38443a', hemiIntensity: .88, ambient: .22, fill: .28, warm: .24, flood: 0, fogColor: '#c9b3a3', fogDensity: .0027, exposure: 1.0, stars: 0, moon: 0, cloudTint: '#ffd9c0' },
  { id: 'forenoon', label: 'Vormittags', clock: '10:00', skyTop: '#2a72c6', skyHorizon: '#c7e6ff', sunColor: '#fff6e6', sunIntensity: 2.7, sunPos: [34, 66, 26], sunVis: .9, hemiSky: '#d6e9ff', hemiGround: '#31483a', hemiIntensity: 1.0, ambient: .24, fill: .34, warm: .18, flood: 0, fogColor: '#c9e0f1', fogDensity: .0017, exposure: 1.04, stars: 0, moon: 0, cloudTint: '#f4f9ff' },
  { id: 'noon', label: 'Mittags', clock: '13:00', skyTop: '#1b6fd2', skyHorizon: '#d5eeff', sunColor: '#ffffff', sunIntensity: 3.25, sunPos: [10, 88, 14], sunVis: 1, hemiSky: '#e2f1ff', hemiGround: '#2d4a36', hemiIntensity: 1.08, ambient: .26, fill: .36, warm: .16, flood: 0, fogColor: '#d0e7f6', fogDensity: .0013, exposure: 1.05, stars: 0, moon: 0, cloudTint: '#ffffff' },
  { id: 'afternoon', label: 'Nachmittags', clock: '16:30', skyTop: '#3f82c9', skyHorizon: '#ffe2b8', sunColor: '#ffe3b4', sunIntensity: 2.65, sunPos: [50, 50, 30], sunVis: .9, hemiSky: '#d9e9ff', hemiGround: '#3a4834', hemiIntensity: .96, ambient: .23, fill: .32, warm: .24, flood: 0, fogColor: '#e3d2b8', fogDensity: .0018, exposure: 1.03, stars: 0, moon: 0, cloudTint: '#fff0da' },
  { id: 'sunset', label: 'Sonnenuntergang', clock: '19:30', skyTop: '#2a2c6e', skyHorizon: '#ff7c3d', sunColor: '#ff9d52', sunIntensity: 1.9, sunPos: [-58, 13, 28], sunVis: 1, hemiSky: '#ffbe8c', hemiGround: '#2b2438', hemiIntensity: .64, ambient: .16, fill: .2, warm: .32, flood: .4, fogColor: '#c26f4c', fogDensity: .0032, exposure: 1.02, stars: .14, moon: .1, cloudTint: '#ffb07a' },
  { id: 'evening', label: 'Abend', clock: '21:00', skyTop: '#081327', skyHorizon: '#1d3b60', sunColor: '#9dbbf0', sunIntensity: .25, sunPos: [-46, 44, -30], sunVis: .3, hemiSky: '#8aaee0', hemiGround: '#121c28', hemiIntensity: .5, ambient: .15, fill: .18, warm: .22, flood: .92, fogColor: '#0a1727', fogDensity: .003, exposure: 1.05, stars: .64, moon: .65, cloudTint: '#2a3d58' },
  { id: 'night', label: 'Nacht', clock: '23:30', skyTop: '#020611', skyHorizon: '#0b1a2e', sunColor: '#a9c4ff', sunIntensity: .36, sunPos: [-42, 58, -34], sunVis: .34, hemiSky: '#728fc2', hemiGround: '#0c141e', hemiIntensity: .43, ambient: .14, fill: .16, warm: .2, flood: 1, fogColor: '#050e1a', fogDensity: .0035, exposure: 1.08, stars: 1, moon: 1, cloudTint: '#1a2a40' }
];

export const WEATHER_OPTIONS = [
  { id: 'sunny', label: 'Sonnig', desc: 'Klarer Himmel, hartes Sonnenlicht und lange Schatten.', cover: .03, dark: 0, sunMul: 1.08, sunVis: 1, hemiMul: 1.06, ambMul: 1, floodAdd: 0, fogMul: .9, rain: 0, snow: 0, wet: 0, fogSprites: 0, lightning: false, wind: [.4, .1], exposureAdd: .04, accent: '#ffd15c', glow: 'rgba(255,209,92,.34)' },
  { id: 'partly', label: 'Leicht bewölkt', desc: 'Sanfte Wolkenfelder mit wechselhaftem Licht.', cover: .36, dark: .08, sunMul: .95, sunVis: .85, hemiMul: 1.03, ambMul: 1, floodAdd: 0, fogMul: 1.05, rain: 0, snow: 0, wet: 0, fogSprites: 0, lightning: false, wind: [1.2, .3], exposureAdd: .01, accent: '#a9d8ff', glow: 'rgba(140,200,255,.3)' },
  { id: 'cloudy', label: 'Stark bewölkt', desc: 'Geschlossene Wolkendecke und flaches, diffuses Licht.', cover: .86, dark: .32, sunMul: .62, sunVis: .24, hemiMul: .98, ambMul: 1.14, floodAdd: .02, fogMul: 1.2, rain: 0, snow: 0, wet: .08, fogSprites: .12, lightning: false, wind: [1.8, .4], exposureAdd: -.06, cloudTint: '#9aa7b8', accent: '#c4d0dc', glow: 'rgba(180,195,210,.28)' },
  { id: 'rain', label: 'Regen', desc: 'Sichtbare Regenschauer, nasser Rasen und Reflexionen.', cover: .96, dark: .5, sunMul: .46, sunVis: .04, hemiMul: .92, ambMul: 1.12, floodAdd: .07, fogMul: 1.5, rain: .42, snow: 0, wet: .62, fogSprites: .18, lightning: false, wind: [2.6, .7], exposureAdd: -.08, cloudTint: '#8d9aac', accent: '#6fc3ff', glow: 'rgba(80,160,255,.34)' },
  { id: 'heavyRain', label: 'Starker Regen', desc: 'Dichter Regen, Pfützen und glänzende Spielfeldreflexionen.', cover: 1, dark: .64, sunMul: .36, sunVis: 0, hemiMul: .88, ambMul: 1.14, floodAdd: .14, fogMul: 1.75, rain: .84, snow: 0, wet: .92, fogSprites: .3, lightning: false, wind: [4.2, 1.1], exposureAdd: -.13, cloudTint: '#748294', accent: '#4aa8ff', glow: 'rgba(50,130,255,.4)' },
  { id: 'storm', label: 'Gewitter', desc: 'Dunkler Himmel, Starkregen und gelegentliche Blitze.', cover: 1, dark: .78, sunMul: .28, sunVis: 0, hemiMul: .8, ambMul: 1.1, floodAdd: .2, fogMul: 1.9, rain: 1, snow: 0, wet: 1, fogSprites: .34, lightning: true, wind: [5.4, 1.5], exposureAdd: -.18, cloudTint: '#55647a', accent: '#b39bff', glow: 'rgba(150,120,255,.42)' },
  { id: 'fog', label: 'Nebel', desc: 'Dichter Stadionnebel, reduzierte Sicht und weiches Licht.', cover: .66, dark: .22, sunMul: .5, sunVis: .16, hemiMul: 1, ambMul: 1.38, floodAdd: .1, fogMul: 3.6, rain: 0, snow: 0, wet: .16, fogSprites: 1, lightning: false, wind: [.5, .1], exposureAdd: -.03, cloudTint: '#c7d0d8', accent: '#d3dde4', glow: 'rgba(200,215,225,.34)' },
  { id: 'snow', label: 'Schnee', desc: 'Fallende Schneeflocken und ein verschneiter Rasen.', cover: .9, dark: .14, sunMul: .62, sunVis: .2, hemiMul: 1.04, ambMul: 1.22, floodAdd: .1, fogMul: 2.2, rain: 0, snow: 1, wet: .12, fogSprites: .16, lightning: false, wind: [1.2, .4], exposureAdd: .04, cloudTint: '#dbe5ef', accent: '#dff3ff', glow: 'rgba(190,230,255,.38)' }
];

export const SEASON_OPTIONS = [
  { id: 'spring', label: 'Frühling', pitchTint: '#f1ffe4', apron: '#1f5a3a', ground: '#152a1f', frost: 0, leaves: 0, accent: '#77e08b', glow: 'rgba(119,224,139,.3)' },
  { id: 'summer', label: 'Sommer', pitchTint: '#ffffff', apron: '#1b4a2f', ground: '#13211a', frost: 0, leaves: 0, accent: '#ffd15c', glow: 'rgba(255,209,92,.32)' },
  { id: 'autumn', label: 'Herbst', pitchTint: '#f0e1ae', apron: '#4a4a2a', ground: '#241f15', frost: 0, leaves: 1, accent: '#ff9a4a', glow: 'rgba(255,140,60,.32)' },
  { id: 'winter', label: 'Winter', pitchTint: '#dbe9ef', apron: '#aebfc8', ground: '#c3d0d8', frost: .3, leaves: 0, accent: '#bfe6ff', glow: 'rgba(170,220,255,.32)' }
];

export const DEFAULT_CONDITIONS = { time: 'night', weather: 'partly', season: 'summer' };

export const TIME_MAP = new Map(TIME_OPTIONS.map(o => [o.id, o]));
export const WEATHER_MAP = new Map(WEATHER_OPTIONS.map(o => [o.id, o]));
export const SEASON_MAP = new Map(SEASON_OPTIONS.map(o => [o.id, o]));

export function normalizeConditions(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  return {
    time: TIME_MAP.has(r.time) ? r.time : DEFAULT_CONDITIONS.time,
    weather: WEATHER_MAP.has(r.weather) ? r.weather : DEFAULT_CONDITIONS.weather,
    season: SEASON_MAP.has(r.season) ? r.season : DEFAULT_CONDITIONS.season
  };
}

export function conditionsTitle(c) {
  const n = normalizeConditions(c);
  return `${TIME_MAP.get(n.time).label} · ${WEATHER_MAP.get(n.weather).label} · ${SEASON_MAP.get(n.season).label}`;
}
