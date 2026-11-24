// SPDX-License-Identifier: GPL-3.0-or-later
import type { CardDef } from '../types';

export const amexBusinessGold: CardDef = {
  id: 'amex-business-gold',
  issuer: 'American Express',
  name: 'Business Gold Card',
  annualFeeCents: 37500,
  lastVerified: '2026-11-24',
  sourceUrl:
    'https://www.americanexpress.com/us/credit-cards/business/business-credit-cards/american-express-business-gold-card-amex/',
  rewardsCurrency: 'Membership Rewards points',
  earnRates: [
    {
      category: 'Your top 2 of 6 business categories each billing cycle',
      multiplier: 4,
      capCentsPerYear: 15_000_000,
      note: 'combined, per calendar year',
    },
    { category: 'Flights and prepaid hotels on Amex Travel', multiplier: 3 },
    { category: 'Everything else', multiplier: 1 },
  ],
  notes: [
    'The 4x categories: U.S. advertising in select media; U.S. electronics, software and cloud providers; U.S. restaurants; U.S. gas stations; transit; U.S. wireless phone service. Each billing cycle, the 2 where you spend the most earn 4x, so break-even assumes your spending lands in those 2.',
    'The first Employee Business Gold card has an annual fee; additional employee cards are free.',
  ],
  perks: [
    {
      id: 'amex-business-gold.flexible',
      name: 'Flexible business credit',
      description:
        'U.S. purchases at Grubhub, office supply stores and UPS.com (UPS replaced FedEx on Oct 1, 2026).',
      category: 'business',
      kind: 'flexible',
      cadence: 'monthly',
      amountPerPeriodCents: 2000,
      resetBasis: 'calendar-year',
      cadenceLabel: '$20 / month',
      requiresEnrollment: true,
    },
    {
      id: 'amex-business-gold.walmart-plus',
      name: 'Walmart+ credit',
      description: 'One monthly Walmart+ membership ($12.95 plus applicable taxes).',
      category: 'membership',
      kind: 'shopping-membership',
      cadence: 'monthly',
      amountPerPeriodCents: 1295,
      resetBasis: 'calendar-year',
      cadenceLabel: '$12.95 / month',
      requiresEnrollment: false,
    },
    {
      id: 'amex-business-gold.chatgpt',
      name: 'ChatGPT Business credit',
      description: 'U.S. purchases of an auto-renewing ChatGPT Business plan.',
      category: 'business',
      kind: 'business-software',
      cadence: 'annual',
      amountPerPeriodCents: 30000,
      resetBasis: 'calendar-year',
      cadenceLabel: '$300 / year',
      requiresEnrollment: true,
    },
    {
      id: 'amex-business-gold.squarespace',
      name: 'Squarespace credit',
      description: 'U.S. purchases with Squarespace (websites and online stores).',
      category: 'business',
      kind: 'business-software',
      cadence: 'annual',
      amountPerPeriodCents: 15000,
      resetBasis: 'calendar-year',
      cadenceLabel: '$150 / year',
      requiresEnrollment: true,
    },
  ],
};
