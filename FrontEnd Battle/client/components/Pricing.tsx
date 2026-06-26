'use client';
import { useRef, useCallback, useEffect } from 'react';
import { computePrice, TIERS_META, type Tier, type Cycle, type Currency } from '../lib/pricingMatrix';
import { ArrowTrendingUpIcon } from './icons';

const TIERS: Tier[] = ['starter', 'pro', 'enterprise'];
const CURRENCIES: Currency[] = ['INR', 'USD', 'EUR'];

export default function Pricing() {
  const cycleRef = useRef<Cycle>('monthly');
  const currencyRef = useRef<Currency>('USD');

  // Direct DOM update — ONLY text nodes change
  const updateAllPrices = useCallback(() => {
    TIERS.forEach((tier) => {
      const el = document.getElementById(`price-val-${tier}`);
      if (el) {
        el.textContent = computePrice(tier, cycleRef.current, currencyRef.current);
      }
    });
  }, []);

  const handleCycleToggle = useCallback(
    (cycle: Cycle) => {
      cycleRef.current = cycle;
      // Update toggle UI via direct DOM
      document
        .getElementById('toggle-monthly')
        ?.setAttribute('data-active', String(cycle === 'monthly'));
      document
        .getElementById('toggle-annual')
        ?.setAttribute('data-active', String(cycle === 'annual'));
      // Update discount badge
      const badge = document.getElementById('annual-badge');
      if (badge) badge.style.opacity = cycle === 'annual' ? '1' : '0';
      updateAllPrices();
    },
    [updateAllPrices]
  );

  const handleCurrencyChange = useCallback(
    (currency: Currency) => {
      currencyRef.current = currency;
      // Update currency selector UI via direct DOM
      CURRENCIES.forEach((c) => {
        document
          .getElementById(`currency-btn-${c}`)
          ?.setAttribute('data-selected', String(c === currency));
      });
      updateAllPrices();
    },
    [updateAllPrices]
  );

  // Initialize prices on mount
  useEffect(() => {
    updateAllPrices();
  }, [updateAllPrices]);

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="py-24 bg-noir"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h2
          id="pricing-heading"
          className="font-jetbrains text-4xl md:text-5xl text-arctic text-center mb-4"
        >
          Simple, Transparent Pricing
        </h2>
        <p className="font-inter text-mint text-center mb-12 max-w-2xl mx-auto">
          Scale from prototype to production. No hidden fees, no surprises.
        </p>

        {/* Billing Cycle Toggle */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <button
            id="toggle-monthly"
            data-active="true"
            onClick={() => handleCycleToggle('monthly')}
            className="font-inter px-4 py-2 rounded-lg text-sm transition-all duration-150 ease-out data-[active=true]:bg-forsythia data-[active=true]:text-noir data-[active=false]:text-mint data-[active=false]:bg-transparent"
          >
            Monthly
          </button>
          <button
            id="toggle-annual"
            data-active="false"
            onClick={() => handleCycleToggle('annual')}
            className="font-inter px-4 py-2 rounded-lg text-sm transition-all duration-150 ease-out data-[active=true]:bg-forsythia data-[active=true]:text-noir data-[active=false]:text-mint data-[active=false]:bg-transparent relative"
          >
            Annual
            <span
              id="annual-badge"
              className="ml-2 text-xs bg-saffron/20 text-saffron px-2 py-0.5 rounded-full opacity-0 transition-opacity duration-150 inline-block"
            >
              Save 20%
            </span>
          </button>
        </div>

        {/* Currency Switcher */}
        <div
          className="flex items-center justify-center gap-2 mb-12 flex-wrap"
          role="group"
          aria-label="Currency selector"
        >
          {CURRENCIES.map((c) => (
            <button
              key={c}
              id={`currency-btn-${c}`}
              data-selected={c === 'USD' ? 'true' : 'false'}
              onClick={() => handleCurrencyChange(c)}
              className="font-jetbrains text-sm px-3 py-1.5 rounded-md border transition-all duration-150 ease-out data-[selected=true]:border-forsythia data-[selected=true]:text-forsythia data-[selected=true]:bg-forsythia/10 data-[selected=false]:border-mint/20 data-[selected=false]:text-mint/60"
            >
              {c === 'INR' ? '₹ INR' : c === 'USD' ? '$ USD' : '€ EUR'}
            </button>
          ))}
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TIERS.map((tier) => {
            const meta = TIERS_META[tier];
            return (
              <article
                key={tier}
                className={`relative rounded-2xl p-8 transition-transform duration-150 ease-out hover:-translate-y-1 hover:shadow-2xl ${
                  meta.highlighted
                    ? 'bg-nocturnal border-2 border-forsythia ring-1 ring-forsythia/30'
                    : 'bg-nocturnal/60 border border-mint/10'
                }`}
              >
                {meta.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-forsythia text-noir text-xs font-jetbrains px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="font-jetbrains text-xl text-arctic mb-1">{meta.name}</h3>
                <p className="font-inter text-mint/70 text-sm mb-6">{meta.description}</p>

                {/* PRICE NODE — only this text changes on currency/cycle switch */}
                <div className="mb-6">
                  <span
                    id={`price-val-${tier}`}
                    className="price-node font-jetbrains text-4xl text-forsythia"
                  >
                    {computePrice(tier, 'monthly', 'USD')}
                  </span>
                  <span className="font-inter text-mint/50 text-sm ml-1">/mo</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {meta.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 font-inter text-sm text-arctic/80"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-forsythia flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-xl font-inter text-sm font-medium transition-all duration-150 ease-out ${
                    meta.highlighted
                      ? 'bg-forsythia text-noir hover:bg-saffron'
                      : 'border border-mint/30 text-arctic hover:border-forsythia hover:text-forsythia'
                  }`}
                >
                  {tier === 'enterprise' ? 'Contact Sales' : 'Get Started'}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
