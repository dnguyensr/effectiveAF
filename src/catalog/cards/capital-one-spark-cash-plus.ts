// SPDX-License-Identifier: GPL-3.0-or-later
import type { CardDef } from '../types';

export const capitalOneSparkCashPlus: CardDef = {
  id: 'capital-one-spark-cash-plus',
  issuer: 'Capital One',
  name: 'Spark Cash Plus',
  annualFeeCents: 15000,
  lastVerified: '2026-11-24',
  sourceUrl: 'https://www.capitalone.com/small-business/credit-cards/spark-cash-plus/',
  rewardsCurrency: 'Cash back',
  cashBack: true,
  earnRates: [
    {
      category: 'Hotels, vacation rentals and rental cars via Capital One Business Travel',
      multiplier: 5,
    },
    { category: 'Everything else', multiplier: 2 },
  ],
  notes: [
    'The $150 annual fee is refunded as a statement credit each year you spend at least $150,000 by your account anniversary. If you spend that much, unlock the fee and set it to $0.',
    'A charge card designed to be paid in full each month, with no preset spending limit.',
  ],
  perks: [],
};
