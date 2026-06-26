import React, { useState, useCallback, useMemo } from 'react';
import { Check, Cpu, Zap, Star } from 'lucide-react';

interface CurrencyConfig {
  symbol: string;
  rate: number;
  name: string;
}

const CURRENCIES: Record<string, CurrencyConfig> = {
  USD: { symbol: '$', rate: 1.0, name: 'USD' },
  EUR: { symbol: '€', rate: 0.92, name: 'EUR' },
  INR: { symbol: '₹', rate: 83.2, name: 'INR' }
};

interface PlanConfig {
  name: string;
  basePriceUSD: number;
  description: string;
  icon: React.ComponentType<any>;
  popular: boolean;
  features: string[];
}

const PLANS: PlanConfig[] = [
  {
    name: 'Starter',
    basePriceUSD: 49,
    description: 'Perfect for building initial automation prototypes.',
    icon: Zap,
    popular: false,
    features: [
      '10 Active pipelines',
      '100K Records per month',
      'Standard Visual Node Builder',
      'Community Slack support',
      '1-day execution logs history'
    ]
  },
  {
    name: 'Professional',
    basePriceUSD: 149,
    description: 'Autonomous AI agents and heavy volume streams.',
    icon: Cpu,
    popular: true,
    features: [
      'Unlimited Active pipelines',
      '5 Million Records per month',
      'Advanced AI Agent Playgrounds',
      'Shared Database connections',
      'Priority email & Slack support',
      '14-day execution logs history'
    ]
  },
  {
    name: 'Enterprise',
    basePriceUSD: 499,
    description: 'Strict security & isolation for industrial workloads.',
    icon: Star,
    popular: false,
    features: [
      'Isolated dedicated agent sandbox',
      'Unlimited records & volumes',
      'Direct VPC networking access',
      'Custom SLA & 24/7 dedicated phone support',
      '90-day execution logs history',
      'Dedicated Solutions Architect'
    ]
  }
];

// Memoized individual Pricing Card
const PricingCard: React.FC<{
  plan: PlanConfig;
  price: number;
  annualBilledTotal: number;
  billingCycle: 'monthly' | 'yearly';
  currencySymbol: string;
}> = React.memo(({ plan, price, annualBilledTotal, billingCycle, currencySymbol }) => {
  const Icon = plan.icon;
  return (
    <article
      className={`glass rounded-3xl p-8 border flex flex-col justify-between transition-all duration-300 relative ${
        plan.popular
          ? 'border-forsythia bg-nocturnal/20 scale-102 md:scale-105 shadow-[0_15px_40px_rgba(0,0,0,0.4)]'
          : 'border-mint/10 hover:border-mint/25 hover:scale-102'
      }`}
    >
      {plan.popular && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-forsythia text-oceanic font-mono text-[9px] font-extrabold tracking-widest uppercase px-3 py-1 rounded-full border border-oceanic shadow-md">
          Most Popular
        </span>
      )}

      <div>
        <div className="flex items-center gap-4 mb-6">
          <div className={`p-3 rounded-2xl border ${
            plan.popular 
              ? 'bg-forsythia/10 border-forsythia text-forsythia' 
              : 'bg-nocturnal/30 border-mint/10 text-mint'
          }`}>
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-mono text-lg font-bold text-arctic">
              {plan.name}
            </h3>
            <p className="text-xs text-mint/50">For individual builders</p>
          </div>
        </div>

        <p className="text-sm text-mint/60 leading-relaxed mb-8">
          {plan.description}
        </p>

        {/* Pricing Display */}
        <div className="mb-8">
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-mono font-bold text-arctic tracking-tight">
              {currencySymbol}{price}
            </span>
            <span className="text-xs font-mono text-mint/50">/ month</span>
          </div>
          {billingCycle === 'yearly' && (
            <span className="text-[10px] font-mono text-forsythia mt-1 block">
              Billed annually ({currencySymbol}{annualBilledTotal}/yr)
            </span>
          )}
        </div>

        {/* Features List */}
        <ul className="space-y-4 border-t border-mint/5 pt-8 mb-8">
          {plan.features.map((feature, fIdx) => (
            <li key={fIdx} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-nocturnal flex items-center justify-center shrink-0 border border-mint/10 mt-0.5">
                <Check className="w-3 h-3 text-forsythia" />
              </div>
              <span className="text-xs text-mint/80">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        className={`w-full py-3.5 rounded-2xl font-mono text-xs font-bold uppercase tracking-wider transition-all duration-150 focus:outline-none focus:ring-2 ${
          plan.popular
            ? 'bg-forsythia text-oceanic hover:bg-saffron shadow-lg shadow-forsythia/10'
            : 'border border-mint/20 hover:border-mint/40 text-arctic hover:bg-nocturnal/30'
        }`}
        aria-label={`Choose ${plan.name} plan`}
      >
        Choose {plan.name}
      </button>
    </article>
  );
});

PricingCard.displayName = 'PricingCard';

export const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [selectedCurrency, setSelectedCurrency] = useState<string>('USD');

  const activeCurrency = useMemo(() => CURRENCIES[selectedCurrency], [selectedCurrency]);
  const yearlyDiscountFactor = 0.8; // 20% discount

  // Memoize price formatter to avoid unnecessary recalculations
  const getPlanPrices = useCallback((baseUSD: number) => {
    let price = baseUSD * activeCurrency.rate;
    if (billingCycle === 'yearly') {
      price = price * yearlyDiscountFactor;
    }
    const monthlyFormatted = Math.round(price);
    const annualTotalFormatted = Math.round(baseUSD * activeCurrency.rate * 12 * yearlyDiscountFactor);
    return {
      monthly: monthlyFormatted,
      annualTotal: annualTotalFormatted
    };
  }, [activeCurrency, billingCycle]);

  return (
    <section 
      id="pricing" 
      className="py-24 relative"
      aria-labelledby="pricing-heading"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-nocturnal/20 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs font-bold tracking-widest text-forsythia uppercase">
            Pricing Plans
          </span>
          <h2 
            id="pricing-heading"
            className="text-3xl md:text-5xl font-bold font-mono text-gradient mt-3 mb-6"
          >
            TRANSPARENT VALUE FOR ANY SCALE
          </h2>
          <p className="max-w-xl mx-auto text-mint/60 text-sm md:text-base">
            Choose the plan that matches your pipeline scale. Cancel or switch anytime.
          </p>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
            <div className="flex items-center glass p-1.5 rounded-2xl border-mint/10">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-5 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all duration-150 ${
                  billingCycle === 'monthly'
                    ? 'bg-forsythia text-oceanic shadow-md'
                    : 'text-mint/60 hover:text-arctic focus:outline-none'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-5 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all duration-150 flex items-center gap-1.5 ${
                  billingCycle === 'yearly'
                    ? 'bg-forsythia text-oceanic shadow-md'
                    : 'text-mint/60 hover:text-arctic focus:outline-none'
                }`}
              >
                Yearly
                <span className="text-[9px] bg-nocturnal text-forsythia px-1.5 py-0.5 rounded-md font-bold uppercase tracking-normal">
                  -20%
                </span>
              </button>
            </div>

            <div className="flex items-center glass p-1.5 rounded-2xl border-mint/10" aria-label="Select Currency">
              {Object.keys(CURRENCIES).map((currKey) => (
                <button
                  key={currKey}
                  onClick={() => setSelectedCurrency(currKey)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-bold focus:outline-none ${
                    selectedCurrency === currKey
                      ? 'bg-nocturnal border border-mint/20 text-forsythia'
                      : 'text-mint/60 hover:text-arctic'
                  }`}
                >
                  {currKey} ({CURRENCIES[currKey].symbol})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
          {PLANS.map((plan) => {
            const prices = getPlanPrices(plan.basePriceUSD);
            return (
              <PricingCard
                key={plan.name}
                plan={plan}
                price={prices.monthly}
                annualBilledTotal={prices.annualTotal}
                billingCycle={billingCycle}
                currencySymbol={activeCurrency.symbol}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
