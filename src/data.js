// Shared world layout + gameplay data for Sunset Drive: Los Angeles.

export const ROAD_X = [-440, -330, -220, -110, 0, 110, 220, 330, 440, 550];
export const ROAD_Z = [-495, -385, -275, -165, -55, 55, 165, 275, 385, 495];
export const ROAD_HALF = 9;
export const SIDEWALK = 5;
export const LOT_INSET = ROAD_HALF + SIDEWALK; // lot starts this far from road centre
export const PIER_Z = 55;
export const PIER_START = -448;
export const PIER_END = -772;
export const COAST_X = -440;
export const BEACH_MIN_X = -530;
export const SHORE_X = -558;

export const WORLD = {
  minX: -772,
  maxX: 590,
  minZ: -540,
  maxZ: 540,
};

export const SPAWN = { x: -366, z: 52.75, heading: -Math.PI / 2 };

export const DISTRICTS = [
  { id: 'santa-monica', name: 'Santa Monica', test: (x, z) => x < -330 && z < 185 },
  { id: 'venice', name: 'Venice Beach', test: (x, z) => x < -330 && z >= 185 },
  { id: 'hollywood', name: 'Hollywood', test: (x, z) => x < 110 && z < -330 },
  { id: 'beverly-hills', name: 'Beverly Hills', test: (x, z) => x < 110 && z >= -330 && z < 55 },
  { id: 'downtown', name: 'Downtown LA', test: (x, z) => x >= 110 && z < 110 },
  { id: 'koreatown', name: 'Koreatown', test: (x, z) => x >= 110 && z >= 110 && z < 280 },
  { id: 'arts', name: 'Arts District', test: (x, z) => x >= 110 && z >= 280 },
  { id: 'culver', name: 'Culver City', test: (x, z) => x < 110 && z >= 55 && z < 280 },
  { id: 'inglewood', name: 'Inglewood', test: (x, z) => x < 110 && z >= 280 },
];

export function districtAt(x, z) {
  for (const d of DISTRICTS) {
    if (d.test(x, z)) return d;
  }
  return { id: 'la', name: 'Los Angeles' };
}

// Each landmark marker sits on or right beside a drivable road.
export const LANDMARKS = [
  {
    id: 'pier',
    name: 'Santa Monica Pier',
    tag: 'Pacific Park',
    blurb: 'Sunset rides above the Pacific.',
    x: -612,
    z: 52.75,
    icon: 'wheel',
  },
  {
    id: 'venice',
    name: 'Venice Beach',
    tag: 'Boardwalk',
    blurb: 'Palm trees, murals and ocean air.',
    x: -440,
    z: 318,
    icon: 'waves',
  },
  {
    id: 'rodeo',
    name: 'Rodeo Drive',
    tag: 'Beverly Hills',
    blurb: 'Golden hour on the famous golden mile.',
    x: 0,
    z: -165,
    icon: 'diamond',
  },
  {
    id: 'hollywood-sign',
    name: 'Hollywood Sign',
    tag: 'Mount Lee',
    blurb: 'The letters that made Los Angeles famous.',
    x: -220,
    z: -495,
    icon: 'star',
  },
  {
    id: 'walk-of-fame',
    name: 'Walk of Fame',
    tag: 'Hollywood Blvd',
    blurb: 'Stars under your tires on Hollywood Boulevard.',
    x: -110,
    z: -385,
    icon: 'star',
  },
  {
    id: 'capitol',
    name: 'Capitol Records',
    tag: 'The House That Jazz Built',
    blurb: 'A needle-topped icon of the Hollywood skyline.',
    x: 55,
    z: -275,
    icon: 'note',
  },
  {
    id: 'griffith',
    name: 'Griffith Observatory',
    tag: 'Griffith Park',
    blurb: 'The best view of the city and the stars.',
    x: 55,
    z: -495,
    icon: 'star',
  },
  {
    id: 'downtown',
    name: 'Downtown Skyline',
    tag: 'DTLA',
    blurb: 'Glass towers catching the last light.',
    x: 330,
    z: -275,
    icon: 'tower',
  },
  {
    id: 'lalive',
    name: 'LA Live',
    tag: 'Crypto.com Arena',
    blurb: 'Where the city comes out to play.',
    x: 495,
    z: -55,
    icon: 'trophy',
  },
  {
    id: 'koreatown',
    name: 'Koreatown',
    tag: 'Wilshire Blvd',
    blurb: 'Neon signs and late-night energy.',
    x: 220,
    z: 165,
    icon: 'moon',
  },
  {
    id: 'arts',
    name: 'Arts District',
    tag: 'Murals & Warehouses',
    blurb: 'Color on every brick wall.',
    x: 220,
    z: 385,
    icon: 'palette',
  },
  {
    id: 'sofi',
    name: 'SoFi Stadium',
    tag: 'Inglewood',
    blurb: 'The futuristic home of LA football.',
    x: 55,
    z: 385,
    icon: 'trophy',
  },
];

export const PAINTS = [
  { id: 'sunset', name: 'Sunset Orange', hex: '#ff5a1f' },
  { id: 'rosso', name: 'Rosso Corsa', hex: '#c8101b' },
  { id: 'electric', name: 'Electric Blue', hex: '#1478ff' },
  { id: 'pearl', name: 'Pearl White', hex: '#e9e7e2' },
  { id: 'midnight', name: 'Midnight Black', hex: '#121418' },
  { id: 'lime', name: 'Acid Lime', hex: '#b6e320' },
];

export const QUALITY = {
  high: { pixelRatio: 1.75, shadow: 2048, palms: true, antialias: true },
  performance: { pixelRatio: 1, shadow: 1024, palms: true, antialias: false },
};
