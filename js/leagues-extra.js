/* Additional leagues with famous football cities from around the world */
const c = (city, suffix, short, colors, pattern, rating) => ({ city, suffix, short, colors, pattern, rating });
export const EXTRA_LEAGUES = [
  { id: 'br', name: 'Brasilianische Liga', country: 'BR', countryName: 'Brasilien', pool: 'br', accent: '#ffdf00', clubs: [
    c('Rio de Janeiro', 'Strand', 'RIO', ['#d71920', '#111111'], 'stripes', 84),
    c('São Paulo', 'Dreifarb', 'SPO', ['#ffffff', '#d71920'], 'sash', 84),
    c('Belo Horizonte', 'Blau', 'BEL', ['#003da5', '#ffffff'], 'solid', 82),
    c('Porto Alegre', 'Grün', 'POA', ['#00843d', '#ffffff'], 'stripes', 81)
  ]},
  { id: 'ar', name: 'Argentinische Liga', country: 'AR', countryName: 'Argentinien', pool: 'ar', accent: '#74acdf', clubs: [
    c('Buenos Aires', 'Blau-Gold', 'BUE', ['#5fb3e8', '#f7c600'], 'stripes', 85),
    c('Rosario', 'Gelb-Blau', 'ROS', ['#f7c600', '#1b4f9c'], 'halves', 81),
    c('Córdoba', 'Rot-Weiß', 'COR', ['#d71920', '#ffffff'], 'stripes', 79)
  ]},
  { id: 'be', name: 'Belgische Liga', country: 'BE', countryName: 'Belgien', pool: 'fr', accent: '#ffd166', clubs: [
    c('Brüssel', 'König', 'BRU', ['#6a2c91', '#ffffff'], 'solid', 83),
    c('Brügge', 'Blau-Schwarz', 'BRG', ['#002f6c', '#111111'], 'stripes', 82),
    c('Antwerpen', 'Rot', 'ANT', ['#d71920', '#ffffff'], 'sash', 79)
  ]},
  { id: 'at', name: 'Österreichische Liga', country: 'AT', countryName: 'Österreich', pool: 'de', accent: '#ff5d8f', clubs: [
    c('Wien', 'Kaiser', 'WIE', ['#7a1f3d', '#ffffff'], 'solid', 81),
    c('Salzburg', 'Stier', 'SAL', ['#d71920', '#f7c600'], 'halves', 82),
    c('Graz', 'Schwarz-Weiß', 'GRA', ['#111111', '#ffffff'], 'stripes', 77)
  ]},
  { id: 'ch', name: 'Schweizer Liga', country: 'CH', countryName: 'Schweiz', pool: 'ch', accent: '#ff4d4d', clubs: [
    c('Zürich', 'Löwen', 'ZUR', ['#ffffff', '#005ca9'], 'halves', 81),
    c('Basel', 'Rot-Blau', 'BAS', ['#d71920', '#004d9d'], 'solid', 81),
    c('Bern', 'Bären', 'BRN', ['#f7c600', '#111111'], 'sash', 80)
  ]},
  { id: 'jp', name: 'Japanische Liga', country: 'JP', countryName: 'Japan', pool: 'jp', accent: '#ff5c8a', clubs: [
    c('Tokio', 'Sakura', 'TOK', ['#e6002d', '#ffffff'], 'solid', 81),
    c('Osaka', 'Flammen', 'OSA', ['#ff6b00', '#1c1c1c'], 'stripes', 79),
    c('Yokohama', 'Hafen', 'YOK', ['#005ca9', '#ffffff'], 'sash', 78)
  ]},
  { id: 'mx', name: 'Mexikanische Liga', country: 'MX', countryName: 'Mexiko', pool: 'es', accent: '#3ddc97', clubs: [
    c('Mexiko-Stadt', 'Adler', 'MEX', ['#006341', '#ffffff'], 'solid', 81),
    c('Guadalajara', 'Rot-Weiß', 'GUA', ['#d71920', '#ffffff'], 'stripes', 79),
    c('Monterrey', 'Blau', 'MTY', ['#004d9d', '#ffffff'], 'stripes', 80)
  ]}
];
