// Haus Nr. 7 – Daten: Epochen, Figuren, Gegenstände, Räume, Dialoge.
// Alles, was sich ohne Code ändern lässt, steht hier.

const ERAS = {
  1900: {
    name: '1900',
    mood: 'golden, Kerzenlicht',
    sky: '#2a1c2e',
    hemi: ['#ffd9a0', '#3a2030', 0.55],
    key: ['#ffb45c', 0.9],
    fog: '#2a1c2e',
    palette: { floorA: '#8a5a3b', floorB: '#a06a45', wall: '#6b4a3a', wall2: '#5a3d31', accent: '#c98a52' }
  },
  1980: {
    name: '1980',
    mood: 'Mondlicht und warme Lampe',
    sky: '#1b1a3a',
    hemi: ['#8fa0ff', '#4a2a40', 0.55],
    key: ['#9fb8ff', 0.55],
    fog: '#1b1a3a',
    palette: { floorA: '#b5654a', floorB: '#d99a6c', wall: '#3f7c85', wall2: '#356a78', accent: '#e8a33d' }
  },
  2001: {
    name: '2001',
    mood: 'Neonlicht, sterile Flure',
    sky: '#0d1220',
    hemi: ['#dff6ff', '#203040', 0.7],
    key: ['#bfe8ff', 0.8],
    fog: '#0d1220',
    palette: { floorA: '#c9d6e2', floorB: '#e6eef5', wall: '#8fa3b5', wall2: '#7a8fa3', accent: '#6dffd5' }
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
