// Siti open water e relitti - mostrati nello stesso formato delle grotte (versione italiana).
// Le immagini sono segnaposto verificati online; da sostituire con foto reali di Base One.
export const openWater = [
  {
    name: 'Ugo Bassi',
    access: 'Accesso in barca · ~87 m',
    description: 'Uno dei relitti profondi più impressionanti della Sardegna. L’Ugo Bassi, un piroscafo da carico silurato e affondato nel 1941, riposa in assetto di navigazione al largo della costa di Orosei a circa 87 metri. Lo scafo ben conservato, le stive aperte, le sovrastrutture e la ricca vita marina ne fanno un sito eccezionale per le immersioni tecniche. Scoperto nel 2012, il relitto richiede procedure avanzate in trimix, una pianificazione precisa e decompressioni consistenti: è adatto solo a subacquei tecnici profondi e a rebreatheristi esperti.',
    tags: ['Relitto', 'Profondo', 'Trimix', 'CCR'],
    images: [
      { video: '/videos/ugo-bassi-1.mp4', poster: '/videos/ugo-bassi-1.jpg', alt: 'Immersione sul relitto Ugo Bassi, video 1' },
      { video: '/videos/ugo-bassi-2.mp4', poster: '/videos/ugo-bassi-2.jpg', alt: 'Immersione sul relitto Ugo Bassi, video 2' },
      { video: '/videos/ugo-bassi-3.mp4', poster: '/videos/ugo-bassi-3.jpg', alt: 'Immersione sul relitto Ugo Bassi, video 3' },
      { video: '/videos/ugo-bassi-4.mp4', poster: '/videos/ugo-bassi-4.jpg', alt: 'Immersione sul relitto Ugo Bassi, video 4' },
    ],
  },
  {
    name: 'KT-12',
    access: 'Accesso in barca · 24–34 m',
    description: 'Un caratteristico relitto della Seconda guerra mondiale nel Golfo di Orosei. La nave da trasporto tedesca KT12, affondata nel 1943, giace oggi in due tronconi principali tra circa 24 e 34 metri. La poppa, il cannone, l’elica, il timone e il carico sparso sono ancora ben visibili.',
    tags: ['Relitto', 'Seconda guerra mondiale', 'Tecnico'],
    images: [
      { src: '/images/kt12.jpg', alt: 'Tre subacquei con DPV sopra il cannone di coperta del relitto KT12' },
      { src: '/images/kt12-2.jpg', alt: 'Subacqueo con una luce incorniciato dalla struttura spezzata del relitto KT12' },
      { src: '/images/kt12-3.jpg', alt: 'Subacqueo in muta stagna all’interno del relitto KT12, con fasci di luce dall’alto' },
      { src: '/images/kt12-4.jpg', alt: 'Due subacquei con luci che nuotano lungo la struttura del relitto KT12' },
      // hidden: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?w=900&q=70&auto=format&fit=crop',
    ],
  },
  {
    name: 'Nasello',
    access: 'Accesso in barca · ~30 m',
    description: 'Un relitto pratico e versatile nel Golfo di Orosei. Il Nasello giace a circa 30 metri, con sezioni di scafo, macchinari, elica e timone ben visibili. La profondità e la struttura semplice lo rendono particolarmente utile per la formazione avanzata e tecnica.',
    tags: ['Relitto', 'Formazione', 'Avanzato'],
    images: [
      {
        model: '9671bbd86d214a428a5ab8d4d94bd1ab',
        poster: '/images/nasello-3d.jpg',
        alt: 'Relitto Nasello - modello 3D in fotogrammetria',
        credit: 'Kees.BL',
        url: 'https://sketchfab.com/3d-models/nasello-9671bbd86d214a428a5ab8d4d94bd1ab'
      },
      // hidden: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=900&q=70&auto=format&fit=crop',
    ],
  },
  {
    name: 'Galleria & Swim-throughs',
    access: 'Accesso in barca · Poco profondo',
    description: 'Una varietà di siti poco profondi lungo il Golfo di Orosei, modellati da pareti calcaree, gallerie sommerse, piccole caverne e passaggi naturali (swim-through). Acqua limpida e una geologia costiera spettacolare caratterizzano l’esperienza.',
    tags: ['Reef', 'Swim-through', 'Tutti i livelli'],
    images: [
      { video: '/videos/galleria-1.mp4', poster: '/videos/galleria-1.jpg', alt: 'Video di uno swim-through 1' },
      { video: '/videos/galleria-2.mp4', poster: '/videos/galleria-2.jpg', alt: 'Swim-through di Bel Torrente' },
      { video: '/videos/galleria-3.mp4', poster: '/videos/galleria-3.jpg', alt: 'Acqua Dolce all’alba' },
      { src: '/images/caves/galleria-2.jpg', alt: 'Subacqueo con un DPV SUEX sopra una roccia in acque basse' },
      { src: '/images/caves/galleria-3.jpg', alt: 'Subacqueo con un DPV sotto uno strapiombo roccioso in acque basse' },
      { src: '/images/caves/galleria-4.jpg', alt: 'Subacqueo che spinge un DPV SUEX attraverso uno swim-through luminoso' },
    ],
  },
  {
    name: 'Siti di formazione',
    access: 'Accesso da barca o da riva · Tutti i livelli',
    description: 'Comodi siti per la formazione, con ottima visibilità, acqua limpida e ampi fondali sabbiosi. Condizioni costanti e facile accesso da spiaggia o in barca permettono ai gruppi di massimizzare il tempo in acqua e concentrarsi pienamente sullo sviluppo delle abilità e sul percorso di apprendimento.',
    tags: ['Formazione', 'Poco profondo', 'Tutti i livelli'],
    images: [
      { src: '/images/training-site-1.jpg', alt: 'Subacquei con DPV e bombole laterali su una prateria di posidonia' },
      { src: '/images/training-site-3.jpg', alt: 'Subacqueo che fa il segno OK su una prateria di posidonia' },
      { src: '/images/training-site-4.jpg', alt: 'Subacqueo con la maschera che nuota verso la fotocamera sulla posidonia' },
      { src: '/images/training-site-5.jpg', alt: 'Subacquei con DPV che attraversano una zona sabbiosa tra le praterie di posidonia' },
    ],
  },
];
