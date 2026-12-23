export const activities = [
  {
    icon: 'boat',
    title: 'Esperienza snorkeling con DPV',
    url: 'https://sardiniasnorkeldpv.com/',
    desc: `È snorkeling con una marcia in più: userai scooter facili da guidare per esplorare la costa e i fondali bassi insieme a un supervisore, a un ritmo divertente, controllato e adatto ai principianti.`,
    tags: ['Cala Luna', 'Grottacce'],
  },
  {
    icon: 'canyon',
    title: 'Gola di Gorropu',
    desc: 'Uno dei canyon più profondi d\'Europa. Il sentiero verso Gorropu attraversa la macchia del Supramonte prima di scendere in una stretta gola calcarea con pareti alte fino a 400 m.',
    tags: ['Trekking', 'Gorropu', 'Supramonte'],
  },
  {
    icon: 'sup',
    title: 'In SUP lungo la costa',
    desc: 'Esplora la costa di Cala Gonone in SUP. Pagaia tra acque basse trasparenti, calette tranquille, scogliere calcaree e grotte marine, senza fretta. Il primo mattino è il momento migliore.',
    tags: ['Kayak', 'Grotte marine', 'Costa'],
  },
  {
    icon: 'hiking',
    title: 'Escursioni nel Supramonte',
    desc: 'Scopri Cala Luna con un\'escursione guidata tra i selvaggi paesaggi calcarei del Supramonte. Cammina su antichi sentieri di pastori, visita la grotta nascosta di Todeitto e un ovile tradizionale, poi raggiungi Cala Luna per un bagno prima di tornare a Cala Gonone a piedi o in barca.',
    tags: ['Escursionismo', 'Natura selvaggia', 'Altopiano'],
  },
  {
    icon: 'climbing',
    title: 'Arrampicata',
    desc: 'Cala Gonone è una delle mete più importanti del Mediterraneo per l\'arrampicata sportiva. Centinaia di vie attrezzate su calcare si affacciano sul mare, dalle falesie più semplici per principianti ai tiri strapiombanti per esperti, tutte a pochi minuti dal paese.',
    tags: ['Arrampicata', 'Calcare', 'Vista mare'],
  },
  {
    icon: 'kayak',
    title: 'Kayak di mare',
    desc: 'Esplora in kayak le calette nascoste, gli archi e le grotte marine del Golfo di Orosei. Le pagaiate guidate lungo la costa raggiungono spiagge irraggiungibili via terra, con soste per nuotare e fare snorkeling in acque turchesi.',
    tags: ['Kayak', 'Grotte marine', 'Costa'],
  },
  {
    icon: 'ruins',
    title: 'Villaggio nuragico di Tiscali',
    desc: 'Un insediamento dell\'età del Bronzo nascosto dentro una grotta crollata. La camminata attraverso la valle di Lanaittu è appagante quanto il sito stesso: un angolo di Sardegna antica davvero nascosto.',
    tags: ['Storia', 'Nuragico', 'Cultura'],
  },
  {
    icon: 'murals',
    title: 'Murales di Orgosolo',
    desc: 'Il paese di Orgosolo, a 40 minuti dalla costa verso l\'interno, è ricoperto da centinaia di murales di forte impegno politico dipinti direttamente sulle facciate delle case: un museo vivente dell\'identità sarda.',
    tags: ['Arte', 'Cultura', 'Orgosolo'],
  },
];

export const gettingHere = [
  {
    icon: 'plane',
    from: 'Aeroporto di Olbia',
    time: 'circa 2 ore',
    notes: 'Il più vicino per i collegamenti estivi; voli diretti dal Nord Europa e dagli Stati Uniti.',
  },
  {
    icon: 'plane',
    from: 'Aeroporto di Cagliari',
    time: 'circa 2 ore e mezza',
    notes: 'La scelta migliore da Roma e dal Sud Italia. Aeroporto più grande, con più voli durante tutto l\'anno.',
  },
  {
    icon: 'plane',
    from: 'Aeroporto di Alghero',
    time: 'circa 3 ore',
    notes: 'Ideale per i voli low-cost europei. Il viaggio in auto attraverso l\'interno è più lungo, ma tra paesaggi di grande bellezza.',
  },
];

export const ferryRoutes = [
  // From mainland Italy
  { region: 'Dall\'Italia',             flag: '🇮🇹', from: 'Genova',        to: 'Olbia · Porto Torres' },
  { region: 'Dall\'Italia',             flag: '🇮🇹', from: 'Livorno',       to: 'Olbia' },
  { region: 'Dall\'Italia',             flag: '🇮🇹', from: 'Civitavecchia', to: 'Olbia · Cagliari · Arbatax' },
  { region: 'Dall\'Italia',             flag: '🇮🇹', from: 'Palermo',       to: 'Cagliari' },
  // From France & Spain
  { region: 'Da Francia e Spagna',    flag: '🇪🇸', from: 'Barcellona',    to: 'Porto Torres' },
  { region: 'Da Francia e Spagna',    flag: '🇫🇷', from: 'Tolone',        to: 'Porto Torres' },
  { region: 'Da Francia e Spagna',    flag: '🇫🇷', from: 'Tolone',        to: 'Olbia', via: 'via Golfo Aranci' },
  { region: 'Da Francia e Spagna',    flag: '🇫🇷', from: 'Nizza',         to: 'Porto Torres' },
  { region: 'Da Francia e Spagna',    flag: '🇫🇷', from: 'Nizza',         to: 'Olbia', via: 'via Golfo Aranci' },
];

export const accommodations = [
  {
    name: 'Hotel consigliati',
    desc: 'Base One ha rapporti di lunga data con la comunità locale di Cala Gonone. Possiamo aiutarti con la prenotazione.',
    examples: ['Bue Marino Hotel', 'Hotel Nuovo Gabbiano', 'Piccolo Hotel'],
  },
  {
    name: 'Appartamenti - la conoscenza del territorio',
    desc: 'Per gruppi numerosi o soggiorni in famiglia, gli appartamenti sono la soluzione migliore. Dicci le date e il numero di persone e useremo la nostra rete locale per trovare il posto giusto per te.',
    examples: ['Gruppi e famiglie', 'Soggiorni lunghi', 'A pochi passi da Base One'],
  },
];
