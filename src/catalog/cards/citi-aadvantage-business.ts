// SPDX-License-Identifier: GPL-3.0-or-later
import type { CardDef } from '../types';

export const citiAAdvantageBusiness: CardDef = {
  id: 'citi-aadvantage-business',
  issuer: 'Citi',
  name: 'AAdvantage Business Card',
  annualFeeCents: 9900,
  lastVerified: '2026-11-24',
  sourceUrl: 'https://www.citi.com/credit-cards/citi-aadvantage-business-credit-card',
  rewardsCurrency: 'AAdvantage miles',
  earnRates: [
    { category: 'American Airlines purchases', multiplier: 2 },
    { category: 'Car rentals and gas stations', multiplier: 2 },
    { category: 'Telecommunications, cable and satellite', multiplier: 2 },
    { category: 'Everything else', multiplier: 1 },
  ],
  notes: [
    'The annual fee is $0 the first year.',
    'Includes a free first checked bag on domestic American itineraries for you and up to 4 companions, preferred boarding and 25% off inflight purchases (not counted as credits).',
    'Every cardmember, including employees, earns 1 Loyalty Point per $1 toward AAdvantage status.',
  ],
  perks: [
    {
      id: 'citi-aadvantage-business.companion',
      name: 'Companion Certificate',
      description:
        'After $30,000 in purchases in a card year and renewal: a companion on qualifying domestic American travel for a $99 ticketing fee plus taxes and fees.',
      category: 'travel',
      kind: 'companion-fare',
      cadence: 'annual',
      amountPerPeriodCents: 200000,
      resetBasis: 'cardmember-year',
      cadenceLabel: '1 certificate / year after $30,000 spend',
      requiresEnrollment: false,
      userValued: true,
      valueHint:
        "What would you pay for the companion's ticket on a trip you'd take anyway, minus the $99 fee and taxes?",
    },
  ],
};
