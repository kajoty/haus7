// Haus Nr. 7 – Daten: Epochen, Figuren, Gegenstände, Räume, Dialoge.
// Alles, was sich ohne Code ändern lässt, steht hier.

const ERAS = {
  1900: {
    name: '1900',
    mood: 'golden, Kerzenlicht',
    sky: '#f6dfc0',
    hemi: ['#ffe9cf', '#a87a5a', 0.55],
    key: ['#ffc98a', 0.95],
    fog: '#f2d6b4',
    palette: { floorA: '#c9945f', floorB: '#e2b88a', wall: '#e8c9a4', wall2: '#d9b690', accent: '#d98a5a' }
  },
  1980: {
    name: '1980',
    mood: 'Mondlicht und warme Lampe',
    sky: '#f2dcc0',
    hemi: ['#ffe9cf', '#a87a5a', 0.5],
    key: ['#ffd2a0', 0.85],
    fog: '#efd5b6',
    palette: { floorA: '#e8c79a', floorB: '#f4e2c6', wall: '#f2dcc4', wall2: '#e6cdb2', accent: '#e88a5a' }
  },
  2001: {
    name: '2001',
    mood: 'Neonlicht, sterile Flure',
    sky: '#dfeaf0',
    hemi: ['#eef8ff', '#8aa0b0', 0.6],
    key: ['#cfe8ff', 0.9],
    fog: '#dce8f0',
    palette: { floorA: '#d6e0e8', floorB: '#eef4f8', wall: '#cfdce4', wall2: '#bccbd6', accent: '#8fd8c8' }
  }
};

const CHARACTERS = {
  bruno:   { name: 'Bruno',   era: 1980, color: '#e2503c', desc: 'chaotischer, pleiter Erfinder' },
  ottilie: { name: 'Ottilie', era: 1900, color: '#c98a52', desc: 'heimliche Erfinderin' },
  w1sch:   { name: 'W1SCH',   era: 2001, color: '#6dffd5', desc: 'arbeitsloser Putzroboter' }
};

// Gegenstände: id -> Anzeigename, Beschreibung, Startort (Raum) oder null
const ITEMS = {
  brief:        { name: 'Brief',        desc: '„Morgen um Mitternacht machst du das noch mal, richtig. Gruß aus 2001.“' },
  abschrift:    { name: 'Abschrift',    desc: 'Brunos Gekritzel auf dem Notizblock. Liest sich wie eine Drohung.' },
  walkie_a:     { name: 'Walkie-Talkie A', desc: 'Brunos Funkgerät. Reichweite laut Packung: 30 Meter. Von Jahren steht da nichts.' },
  walkie_b:     { name: 'Walkie-Talkie B', desc: 'Das zweite Funkgerät. Gleicher Kanal, rauscht verdächtig nach Zukunft.' },
  skizze:       { name: 'Skizze',       desc: 'Halb verbrannt: „Blitzfänger“. Ein Baum, ein Draht, ein Loch.' },
  kompass:      { name: 'Kompass',      desc: 'Aus der Kommode. Die Nadel zuckt, wenn Metall in der Nähe ist.' },
  batterie:     { name: 'Batterie',     desc: 'Ottilies letzte Reserve aus der Taschenlampe. Noch ein bisschen Saft.' },
  drahtstueck:  { name: 'Drahtstück',   desc: 'Aus Ottilies kaputter Türklingel.' },
  rolle:        { name: 'Kupferrolle',  desc: 'Kesslers Rolle Kupferdraht. Er hat sie liegen lassen.' },
  bauplan:      { name: 'Bauplan',      desc: 'Fertig gezeichnet: Baum, Draht, Erdung, markierte Stelle.' },
  apfel:        { name: 'Museumsapfel', desc: 'Aus der Vitrine in 2001. Sieht echt aus. Ist echt.' },
  kern:         { name: 'Apfelkern',    desc: 'Ein Kern. Der Hund findet ihn bestimmt.' },
  gummihuhn:    { name: 'Gummihuhn',    desc: 'QUIIIETSCH. Das wird noch jemanden in den Wahnsinn treiben.' },
  knochen:      { name: 'Knochen',      desc: 'Ein alter Knochen. Hunde buddeln dort, wo er liegt.' },
  ladekabel:    { name: 'Ladekabel',    desc: 'W1SCHs Ladekabel. Lang genug für einen Blitz.' }
};

// Räume: id -> Epoche, Name, Aufbau (siehe game.js buildRoom)
const ROOMS = {
  stube:   { era: 1900, name: 'Stube',   kind: 'room' },
  garten1900: { era: 1900, name: 'Garten', kind: 'garden' },
  kueche:  { era: 1980, name: 'Küche',   kind: 'room' },
  garten1980: { era: 1980, name: 'Garten', kind: 'garden' },
  museum:  { era: 2001, name: 'Museum',  kind: 'room' }
};

// Startzustand
const START = {
  character: 'bruno',
  room: 'kueche',
  flags: {},
  inventory: { bruno: [], ottilie: [], w1sch: [] },
  taken: {},          // itemId -> true, wenn eingesammelt/verbraucht
  placed: {}          // freie Weltzustände
};
