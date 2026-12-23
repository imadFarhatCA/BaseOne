// Minimal i18n helpers. English lives at /, Italian at /it/.
export const langOf = (pathname = '/') => (pathname === '/it' || pathname.startsWith('/it/') ? 'it' : 'en');

// Localise an internal path: href('it', '/plan#contact') -> '/it/plan#contact'. English paths are unchanged.
export function href(lang, path) {
  if (lang !== 'it' || !path.startsWith('/')) return path;
  if (path === '/' ) return '/it';
  if (path.startsWith('/#') || path.startsWith('/?')) return '/it' + path.slice(1);
  return '/it' + path;
}

// The same page in the other language.
export function switchPath(pathname) {
  const p = pathname.replace(/\/$/, '') || '/';
  if (langOf(p) === 'it') return p === '/it' ? '/' : p.slice(3);
  return p === '/' ? '/it' : '/it' + p;
}

// Strings used by shared components (Nav, Footer, CourseCalendar, TripSimulator...). Add keys per component.
export const UI = {
  en: {
    nav: { diving: 'Diving', training: 'Training', facility: 'Facility', area: 'Cala Gonone', exploration: 'Exploration', plan: 'Plan your Trip', menu: 'Menu', switchLabel: 'Italiano', switchShort: 'IT', switchTitle: 'Versione italiana' },
    footer: {
      tagline: 'More than a dive centre: a base for exploration, training and community in Cala Gonone, Sardinia.',
      partOf: 'Part of', explore: 'Explore', plan: 'Plan', contact: 'Contact', whatsapp: 'WhatsApp',
      terms: 'Terms & Conditions', liability: 'Liability Release →', privacy: 'Privacy Policy',
      address1: 'Viale Colombo 15', address2: '08022 Cala Gonone, Sardinia', rights: 'Part of AION Group.'
    }
  },
  it: {
    nav: { diving: 'Immersioni', training: 'Corsi', facility: 'Struttura', area: 'Cala Gonone', exploration: 'Esplorazione', plan: 'Pianifica il viaggio', menu: 'Menu', switchLabel: 'English', switchShort: 'EN', switchTitle: 'English version' },
    footer: {
      tagline: 'Più di un diving center: una base per esplorazione, formazione e comunità a Cala Gonone, in Sardegna.',
      partOf: 'Parte di', explore: 'Esplora', plan: 'Pianifica', contact: 'Contatti', whatsapp: 'WhatsApp',
      terms: 'Termini e condizioni', liability: 'Liberatoria →', privacy: 'Privacy Policy',
      address1: 'Viale Colombo 15', address2: '08022 Cala Gonone, Sardegna', rights: 'Parte di AION Group.'
    }
  }
};
