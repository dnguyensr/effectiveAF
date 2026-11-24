// SPDX-License-Identifier: GPL-3.0-or-later
import type { CardDef } from '../types';

export const amexMarriottBusiness: CardDef = {
  id: 'amex-marriott-business',
  issuer: 'American Express',
  name: 'Marriott Bonvoy Business Card',
  annualFeeCents: 12500,
  lastVerified: '2026-11-24',
  sourceUrl:
    'https://www.americanexpress.com/us/credit-cards/business/business-credit-cards/amex-marriott-bonvoy-business-credit-card/',
  rewardsCurrency: 'Marriott Bonvoy points',
  defaultPointValueCents: 0.7,
  earnRates: [
    { category: 'Marriott Bonvoy hotels', multiplier: 6 },
    {
      category:
        'Restaurants worldwide, U.S. gas stations, U.S. wireless phone service and U.S. shipping',
      multiplier: 4,
    },
    { category: 'Everything else', multiplier: 2 },
  ],
  notes: [
    'Marriott points are usually valued around 0.7¢ each, below transferable points; change the value in break-even to what you get.',
    'A second Free Night Award comes after $60,000 of spending in a calendar year; not counted here.',
    'Includes Silver Elite status (Gold after $35,000 spend in a calendar year), 15 Elite Night Credits each calendar year and 7% off eligible Marriott bookings at the Amex Business Card Rate (not counted as credits).',
  ],
  perks: [
    {
      id: 'amex-marriott-business.free-night',
      name: 'Free Night Award',
      description:
        'One night at a hotel costing up to 35,000 points, each year after your card renewal month. Resort fees may apply.',
      category: 'travel',
      kind: 'free-night',
      cadence: 'annual',
      amountPerPeriodCents: 200000,
      resetBasis: 'cardmember-year',
      cadenceLabel: '1 night up to 35k / year',
      requiresEnrollment: false,
      userValued: true,
      valueHint: "What would you pay for a night you'd actually book with it?",
    },
  ],
};
