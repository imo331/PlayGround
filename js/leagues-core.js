/* Core city leagues: Germany, Spain, England, Italy, France, Portugal + requested extra leagues */
const c = (city, suffix, short, colors, pattern, rating) => ({ city, suffix, short, colors, pattern, rating });
export const CORE_LEAGUES = [
  { id: 'de', name: 'Deutsche Liga', country: 'DE', countryName: 'Deutschland', pool: 'de', accent: '#ff4d5a', clubs: [
    c('Berlin', 'Adler', 'BER', ['#1f4e8c', '#ffffff'], 'stripes', 82),
    c('München', 'Isar', 'MUC', ['#d71920', '#ffffff'], 'solid', 89),
    c('Dortmund', 'Borussen', 'DOR', ['#f7d417', '#111111'], 'stripes', 86),
    c('Hamburg', 'Nord', 'HAM', ['#005ca9', '#ffffff'], 'halves', 80),
    c('Stuttgart', 'Rot', 'STU', ['#e32219', '#ffffff'], 'hoops', 81),
    c('Leipzig', 'Stiere', 'LEI', ['#ffffff', '#d71920'], 'pinstripes', 84),
    c('Frankfurt', 'Adler', 'FRA', ['#111111', '#e1000f'], 'halves', 81),
    c('Leverkusen', 'Werk', 'LEV', ['#e32219', '#111111'], 'stripes', 84),
    c('Bremen', 'Grün-Weiß', 'BRE', ['#1b9e4b', '#ffffff'], 'sash', 79),
    c('Gelsenkirchen', 'Königsblau', 'GEL', ['#004d9d', '#ffffff'], 'solid', 79)
  ]},
  { id: 'es', name: 'Spanische Liga', country: 'ES', countryName: 'Spanien', pool: 'es', accent: '#ffcc33', clubs: [
    c('Madrid', 'Krone', 'MAD', ['#f7f7f7', '#d4af37'], 'solid', 91),
    c('Barcelona', 'Blaurot', 'BAR', ['#004d98', '#a50044'], 'stripes', 90),
    c('Sevilla', 'Rot', 'SEV', ['#d71920', '#ffffff'], 'hoops', 82),
    c('Valencia', 'Fledermaus', 'VAL', ['#f4f4f4', '#ff7f00'], 'stripes', 81),
    c('Bilbao', 'Löwen', 'BIL', ['#d71920', '#ffffff'], 'solid', 82),
    c('San Sebastián', 'Blau', 'SST', ['#0067b1', '#ffffff'], 'stripes', 80),
    c('Villarreal', 'Gelb', 'VIL', ['#ffe667', '#1e4d9b'], 'solid', 81)
  ]},
  { id: 'en', name: 'Englische Liga', country: 'GB', countryName: 'England', pool: 'en', accent: '#8f7bff', clubs: [
    c('Manchester', 'Citizens', 'MAN', ['#6cabdd', '#ffffff'], 'solid', 90),
    c('Liverpool', 'Rot', 'LIV', ['#c8102e', '#ffffff'], 'solid', 89),
    c('London', 'Löwen', 'LON', ['#ffffff', '#d71920'], 'solid', 84),
    c('Birmingham', 'Stiere', 'BIR', ['#670e36', '#8ad4ff'], 'stripes', 79),
    c('Newcastle', 'Elstern', 'NEW', ['#241f20', '#ffffff'], 'stripes', 81),
    c('Leeds', 'Weiß', 'LEE', ['#ffffff', '#ffcd00'], 'solid', 78)
  ]},
  { id: 'it', name: 'Italienische Liga', country: 'IT', countryName: 'Italien', pool: 'it', accent: '#4cc9f0', clubs: [
    c('Mailand', 'Nerazzurri', 'MIL', ['#0068a8', '#111111'], 'stripes', 89),
    c('Rom', 'Giallorossi', 'ROM', ['#8e1f2f', '#f0bc42'], 'halves', 83),
    c('Turin', 'Zebre', 'TUR', ['#ffffff', '#111111'], 'stripes', 88),
    c('Neapel', 'Azzurri', 'NAP', ['#12a0d7', '#ffffff'], 'solid', 85),
    c('Florenz', 'Viola', 'FIO', ['#5b2b82', '#ffffff'], 'solid', 80)
  ]},
  { id: 'fr', name: 'Französische Liga', country: 'FR', countryName: 'Frankreich', pool: 'fr', accent: '#ff6b8b', clubs: [
    c('Paris', 'Capitale', 'PAR', ['#004170', '#da291c'], 'sash', 89),
    c('Marseille', 'Azur', 'MAR', ['#2faee0', '#ffffff'], 'solid', 82),
    c('Lyon', 'Lion', 'LYO', ['#ffffff', '#1a3c8b'], 'sash', 82),
    c('Monaco', 'Rouge-Blanc', 'MON', ['#e51b22', '#ffffff'], 'halves', 83),
    c('Lille', 'Nord', 'LIL', ['#e01e13', '#1b2a4a'], 'stripes', 81)
  ]},
  { id: 'pt', name: 'Portugiesische Liga', country: 'PT', countryName: 'Portugal', pool: 'pt', accent: '#3ddc97', clubs: [
    c('Lissabon', 'Adler', 'LIS', ['#e4252b', '#ffffff'], 'solid', 86),
    c('Porto', 'Drachen', 'POR', ['#004d9d', '#ffffff'], 'stripes', 85),
    c('Braga', 'Krieger', 'BRA', ['#d71920', '#ffffff'], 'solid', 80)
  ]},
  { id: 'tr', name: 'Türkische Liga', country: 'TR', countryName: 'Türkei', pool: 'tr', accent: '#ffb703', clubs: [
    c('Istanbul', 'Boğaz', 'IST', ['#f9c300', '#0b1f4b'], 'halves', 84),
    c('Ankara', 'Kartal', 'ANK', ['#1c1c1c', '#f7c600'], 'stripes', 79),
    c('Izmir', 'Ege', 'IZM', ['#d71920', '#ffffff'], 'solid', 77),
    c('Trabzon', 'Fırtına', 'TRA', ['#7a1f3d', '#5cb8e6'], 'sash', 80)
  ]},
  { id: 'nl', name: 'Niederländische Liga', country: 'NL', countryName: 'Niederlande', pool: 'nl', accent: '#ff8c42', clubs: [
    c('Amsterdam', 'Rot-Weiß', 'AMS', ['#d2122e', '#ffffff'], 'solid', 85),
    c('Rotterdam', 'Hafen', 'ROT', ['#00a650', '#ffffff'], 'halves', 82),
    c('Eindhoven', 'Licht', 'EIN', ['#d71920', '#ffffff'], 'stripes', 84),
    c('Utrecht', 'Dom', 'UTR', ['#005ca9', '#ffffff'], 'halves', 78)
  ]},
  { id: 'sa', name: 'Saudi-Arabische Liga', country: 'SA', countryName: 'Saudi-Arabien', pool: 'ma', accent: '#2ec4b6', clubs: [
    c('Riad', 'Wüstenlöwen', 'RIA', ['#005c2e', '#ffffff'], 'solid', 83),
    c('Jeddah', 'Grün', 'JED', ['#0b6e3b', '#111111'], 'stripes', 81),
    c('Dammam', 'Perlen', 'DAM', ['#006b3f', '#f7c600'], 'halves', 78),
    c('Mekka', 'Pilger', 'MEK', ['#1b1b1b', '#f7c600'], 'sash', 76)
  ]},
  { id: 'gr', name: 'Griechische Liga', country: 'GR', countryName: 'Griechenland', pool: 'gr', accent: '#5bc0eb', clubs: [
    c('Athen', 'Eulen', 'ATH', ['#007a3d', '#ffffff'], 'solid', 81),
    c('Piräus', 'Rot-Weiß', 'PIR', ['#d71920', '#ffffff'], 'stripes', 82),
    c('Thessaloniki', 'Schwarz-Weiß', 'THE', ['#111111', '#ffffff'], 'stripes', 80)
  ]},
  { id: 'sco', name: 'Schottische Liga', country: 'GB', countryName: 'Schottland', pool: 'en', accent: '#9b8cff', clubs: [
    c('Glasgow', 'Grün', 'GLA', ['#00843d', '#ffffff'], 'hoops', 82),
    c('Edinburgh', 'Herz', 'EDI', ['#7a1f3d', '#ffffff'], 'solid', 75),
    c('Aberdeen', 'Rot', 'ABE', ['#d71920', '#ffffff'], 'solid', 75)
  ]},
  { id: 'us', name: 'US-amerikanische Liga', country: 'US', countryName: 'USA', pool: 'en', accent: '#ff5d73', clubs: [
    c('New York', 'Empire', 'NYC', ['#1b2a4a', '#f26b21'], 'sash', 80),
    c('Los Angeles', 'Gold', 'LAX', ['#f7b500', '#1d1d1d'], 'halves', 80),
    c('Miami', 'Palmen', 'MIA', ['#f7b5cd', '#111111'], 'solid', 78),
    c('Chicago', 'Wind', 'CHI', ['#1b3a6b', '#d71920'], 'stripes', 77),
    c('Seattle', 'Regen', 'SEA', ['#005c5c', '#a7e8bd'], 'solid', 77)
  ]}
];
