// SPDX-License-Identifier: GPL-3.0-or-later
import type { CardDef } from '../types';

export const capitalOneVentureBusiness: CardDef = {
  id: 'capital-one-venture-business',
  issuer: 'Capital One',
  name: 'Venture Business',
  annualFeeCents: 9500,
  lastVerified: '2026-11-24',
  sourceUrl: 'https://www.capitalone.com/small-business/credit-cards/venture-business/',
  rewardsCurrency: 'Capital One miles',
  earnRates: [
    {
      category: 'Hotels, vacation rentals and rental cars via Capital One Business Travel',
      multiplier: 5,
    },
    { category: 'Everything else', multiplier: 2 },
  ],
  notes: [
    'Formerly the Spark Miles card. Includes Hertz Five Star status and Lifestyle Collection hotel benefits (not counted as credits).',
  ],
  perks: [
    {
      id: 'capital-one-venture-business.travel',
      name: 'Capital One Business Travel credit',
      description:
        'Bookings through Capital One Business Travel; expires on your next account anniversary.',
      category: 'travel',
      kind: 'travel-general',
      cadence: 'annual',
      amountPerPeriodCents: 5000,
      resetBasis: 'cardmember-year',
      cadenceLabel: '$50 / account year',
      requiresEnrollment: false,
    },
    {
      id: 'capital-one-venture-business.advertising-software',
      name: 'Advertising or software credit',
      description:
        'Purchases at qualifying advertising or software merchants (by merchant category code).',
      category: 'business',
      kind: 'business-software',
      cadence: 'annual',
      amountPerPeriodCents: 5000,
      resetBasis: 'cardmember-year',
      cadenceLabel: '$50 / account year',
      requiresEnrollment: false,
    },
    {
      id: 'capital-one-venture-business.global-entry',
      name: 'Global Entry / TSA PreCheck credit',
      description: 'Application fee charged to the card, once every 4 years.',
      category: 'travel',
      kind: 'trusted-traveler',
      cadence: 'every-4-years',
      amountPerPeriodCents: 12000,
      resetBasis: 'cardmember-year',
      cadenceLabel: '$120 / 4 years',
      requiresEnrollment: false,
    },
  ],
};
