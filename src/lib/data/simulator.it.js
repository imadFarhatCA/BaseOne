// Italian labels for the Trip Simulator. Ids, prices and volumes come from simulator.js (single source of truth).
import * as en from './simulator.js';

const L = {
  dive: {
    single: ['Monobombola', '12L'], doubles: ['Bibombola', '2×12L'],
    sidemount: ['Sidemount', '2×11L laterali'], ccr: ['CCR', 'Circuito chiuso']
  },
  cyl: {
    doubles_2x12: 'Bibombola 2×12', single_12_steel: 'Monobombola 12L acciaio', single_12_alu: 'Monobombola 11L alluminio',
    ccr_3l_o2: 'CCR 3L ossigeno', ccr_3l_dil: 'CCR 3L diluente', ccr_2x7l: 'CCR 2×7L (Lola D7)', ccr_2x3l: 'CCR 2×3L (Lola D3)',
    stage_s80: 'Stage S80', stage_s40: 'Stage S40'
  },
  gas: { ean32: 'EAN32', ean50: 'EAN50', o2: 'O2', air: 'Aria' },
  gear: {
    wing: 'Wing', bp: 'Backplate', 'double-regs': 'Erogatori per bibombola (set)', 'single-regs': 'Erogatori per monobombola',
    'stage-reg': 'Erogatore per stage', 'sm-regs': 'Erogatori sidemount (set)', fins: 'Pinne',
    'primary-light': 'Faro principale', 'backup-light': 'Faro di riserva (set da 2)'
  }
};

export const DIVE_TYPES = en.DIVE_TYPES.map((d) => ({ ...d, label: L.dive[d.id][0], sub: L.dive[d.id][1] }));
export const CYLINDERS = en.CYLINDERS.map((c) => ({ ...c, label: L.cyl[c.id] }));
export const FILL_GASES = en.FILL_GASES.map((g) => ({ ...g, label: L.gas[g.id] }));
export const GEAR_ITEMS = en.GEAR_ITEMS.map((g) => ({ ...g, label: L.gear[g.id] }));
export const PRICING = en.PRICING;
export const fillPrice = en.fillPrice;

export function cylindersForDiveType(diveType) {
  if (!diveType) return [];
  return CYLINDERS.filter((c) => c.groups.includes(diveType) || c.groups.includes('all'));
}
export function gasesForCylinder(cyl) {
  return cyl.gases ? FILL_GASES.filter((g) => cyl.gases.includes(g.id)) : FILL_GASES;
}
