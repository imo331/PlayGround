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
  maxX: 700,
  minZ: -540,
  maxZ: 652,
};

// Elevated-freeway style ring road running along the east and south edge of the city.
export const FREEWAY = {
  nsX: 634,       // north-south freeway centreline
  ewZ: 594,       // east-west freeway centreline
  half: 18,       // 6 lanes + shoulders
  connectorHalf: 9,
  minZ: -540,
  minX: -448,
  maxX: 690,
  maxZ: 648,
};

// Forecourt entrance on Santa Monica Blvd, just outside the Sunset Motors showroom.
export const DEALERSHIP = { x: -381, z: 50, name: 'Sunset Motors' };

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
  { id: 'gold', name: 'Bel Air Gold', hex: '#c9a24b' },
  { id: 'navy', name: 'Midnight Navy', hex: '#16305c' },
  { id: 'silver', name: 'Beverly Silver', hex: '#b9bec6' },
  { id: 'forest', name: 'Laurel Green', hex: '#2f5d46' },
  { id: 'sunflower', name: 'Taxi Yellow', hex: '#f2b632' },
  { id: 'white', name: 'Arctic White', hex: '#f5f3ee' },
];

// Everything in the dealership. Every vehicle can be bought, owned and driven.
// `type` maps to a procedural model in car.js. `speed` / `accel` tune the physics.
export const VEHICLES = [
  {
    id: 'sunset-gt', name: 'Sunset GT', type: 'hero', klass: 'Supercar', price: 0, paint: 'sunset',
    speed: 152, accel: 1.0, top: '68 m/s', blurb: 'Mid-engine LA-built poster car. Your first set of keys.',
  },
  {
    id: 'bianco-s', name: 'Bianco S', type: 'sports', klass: 'Sports Car', price: 4200, paint: 'pearl',
    speed: 168, accel: 1.06, blurb: 'Low, wide and wrapped in pearl white — pure Sunset Strip.',
  },
  {
    id: 'rosso-coupe', name: 'Rosso Coupe', type: 'sports', klass: 'Sports Car', price: 3800, paint: 'rosso',
    speed: 160, accel: 1.04, blurb: 'A modern red coupe with a loud temper and grippy tyres.',
  },
  {
    id: 'belair-gt', name: 'Bel Air GT', type: 'luxury', klass: 'Luxury Sedan', price: 4800, paint: 'gold',
    speed: 150, accel: 0.96, blurb: 'Champagne-gold grand tourer for Rodeo Drive valets.',
  },
  {
    id: 'midnight-540', name: 'Midnight 540', type: 'luxury', klass: 'Luxury Sedan', price: 4400, paint: 'navy',
    speed: 155, accel: 1.0, blurb: 'Dark blue executive sedan with a silky straight-six rumble.',
  },
  {
    id: 'vintage-cruiser', name: 'Vintage Cruiser', type: 'classic', klass: 'Classic', price: 3200, paint: 'forest',
    speed: 112, accel: 0.82, blurb: 'Chrome bumpers, whitewall tyres and 1960s California cool.',
  },
  {
    id: 'la-sedan', name: 'LA Sedan', type: 'sedan', klass: 'Sedan', price: 1600, paint: 'silver',
    speed: 122, accel: 0.88, blurb: 'The dependable commuter that blends into any freeway lane.',
  },
  {
    id: 'canyon-suv', name: 'Canyon SUV', type: 'suv', klass: 'SUV', price: 2400, paint: 'white',
    speed: 118, accel: 0.86, blurb: 'Room for surfboards, beach chairs and the whole crew.',
  },
  {
    id: 'venice-pickup', name: 'Venice Pickup', type: 'pickup', klass: 'Pickup', price: 2200, paint: 'electric',
    speed: 120, accel: 0.87, blurb: 'An open bed and enough torque to haul the whole boardwalk.',
  },
  {
    id: 'yellow-cab', name: 'Yellow Cab', type: 'taxi', klass: 'Taxi', price: 1800, paint: 'sunflower',
    speed: 126, accel: 0.9, blurb: 'Official-looking LA taxi. Roof light and meter included.',
  },
  {
    id: 'surf-van', name: 'Surf Van', type: 'van', klass: 'Van', price: 2600, paint: 'forest',
    speed: 108, accel: 0.8, blurb: 'A boxy old-school van with sliding doors and sunset miles.',
  },
  {
    id: 'auto-rickshaw', name: 'Auto Rickshaw', type: 'rickshaw', klass: 'Three-Wheeler', price: 1400, paint: 'lime',
    speed: 72, accel: 0.62, blurb: 'Three wheels, a canopy and an unforgettable putt-putt.',
  },
  {
    id: 'metro-k9', name: 'Metro K9 Bus', type: 'bus', klass: 'Electric Bus', price: 6200, paint: 'rosso',
    speed: 86, accel: 0.6, blurb: 'Zero-emission city bus in bold Metro red. Fits 80 of your closest friends.',
  },
  {
    id: 'lapd-interceptor', name: 'LAPD Interceptor', type: 'police', klass: 'Emergency', price: 5800, paint: 'midnight',
    speed: 162, accel: 1.05, siren: true, blurb: 'Black-and-white patrol cruiser with a working light bar.',
  },
  {
    id: 'lafd-engine', name: 'LAFD Engine 27', type: 'fire', klass: 'Emergency', price: 7400, paint: 'rosso',
    speed: 96, accel: 0.66, siren: true, blurb: 'Red fire engine with ladder, hose beds and flashing beacons.',
  },
  {
    id: 'paramedic-rescue', name: 'Paramedic Rescue', type: 'ambulance', klass: 'Emergency', price: 5600, paint: 'white',
    speed: 112, accel: 0.78, siren: true, blurb: 'Box-style ambulance with red stripes and roof lights.',
  },
  {
    id: 'semi-red', name: 'Longhaul Semi', type: 'semi', klass: 'Big Rig', price: 7000, paint: 'rosso',
    speed: 98, accel: 0.6, blurb: 'Red cab-over tractor with a long white box trailer.',
  },
  {
    id: 'semi-white', name: 'Hauler Semi', type: 'semi', klass: 'Big Rig', price: 7200, paint: 'white',
    speed: 102, accel: 0.62, blurb: 'Pearl-white freight hauler built for the 110 Freeway.',
  },
];

export const VEHICLE_MAP = Object.fromEntries(VEHICLES.map((v) => [v.id, v]));

export const QUALITY = {
  high: { pixelRatio: 1.75, shadow: 2048, palms: true, antialias: true },
  performance: { pixelRatio: 1, shadow: 1024, palms: true, antialias: false },
};
