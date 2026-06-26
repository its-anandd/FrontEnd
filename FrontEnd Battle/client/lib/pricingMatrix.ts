export type Tier = 'starter' | 'pro' | 'enterprise';
export type Cycle = 'monthly' | 'annual';
export type Currency = 'INR' | 'USD' | 'EUR';

// Base USD monthly rates
const BASE_RATES: Record<Tier, number> = {
  starter: 29,
  pro: 79,
  enterprise: 199,
};

// Regional tariff multipliers
const TARIFF: Record<Currency, number> = {
  USD: 1,
  INR: 83.5,
  EUR: 0.92,
};

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: '$',
  INR: '₹',
  EUR: '€',
};

const ANNUAL_DISCOUNT = 0.8; // 20% off

export function computePrice(tier: Tier, cycle: Cycle, currency: Currency): string {
  const base = BASE_RATES[tier];
  const cycleMultiplier = cycle === 'annual' ? ANNUAL_DISCOUNT : 1;
  const final = Math.round(base * cycleMultiplier * TARIFF[currency]);
  return `${CURRENCY_SYMBOLS[currency]}${final.toLocaleString()}`;
}

export const TIERS_META = {
  starter: {
    name: 'Starter',
    description: 'Perfect for solo developers and small projects',
    features: ['5 Pipelines', '100K API calls/mo', 'Basic Analytics', 'Email Support'],
  },
  pro: {
    name: 'Pro',
    description: 'For growing teams shipping at scale',
    features: [
      'Unlimited Pipelines',
      '5M API calls/mo',
      'Advanced Analytics',
      'Priority Support',
      'Custom Integrations',
    ],
    highlighted: true,
  },
  enterprise: {
    name: 'Enterprise',
    description: 'Mission-critical infrastructure for large orgs',
    features: [
      'Everything in Pro',
      'Dedicated Infrastructure',
      'SLA 99.99%',
      '24/7 White-glove Support',
      'On-prem option',
    ],
  },
};
