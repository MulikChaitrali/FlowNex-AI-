import React, { useState, useMemo, memo } from "react";
import { motion } from "motion/react";

type Currency = "USD" | "EUR" | "INR";
type BillingCycle = "monthly" | "annual";

interface PricingTier {
  id: string;
  name: string;
  description: string;
  basePrices: Record<Currency, number>;
  features: string[];
  popular?: boolean;
  icon: React.ReactNode;
}

const PRICING_CONFIG: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For individuals and small teams getting started.",
    basePrices: {
      USD: 19,
      EUR: 15,
      INR: 799,
    },
    features: [
      "Up to 5,000 AI Credits / month",
      "10+ Automation Templates",
      "Basic Analytics",
      "Email Support",
    ],
    icon: (
      <svg
        className="w-6 h-6 text-brand-600"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
        />
      </svg>
    ),
  },
  {
    id: "pro",
    name: "Pro",
    description: "For growing teams who want more power and flexibility.",
    basePrices: {
      USD: 49,
      EUR: 45,
      INR: 2399,
    },
    features: [
      "Up to 25,000 AI Credits / month",
      "100+ Automation Templates",
      "Advanced Analytics",
      "Priority Support",
      "Team Collaboration",
    ],
    popular: true,
    icon: (
      <svg
        className="w-6 h-6 text-brand-950"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
        />
      </svg>
    ),
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For large teams with advanced security and control.",
    basePrices: {
      USD: 149,
      EUR: 139,
      INR: 7999,
    },
    features: [
      "Unlimited AI Credits",
      "Custom Automations",
      "Advanced Security",
      "Dedicated Support",
      "SLA & Onboarding",
    ],
    icon: (
      <svg
        className="w-6 h-6 text-brand-600"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
        />
      </svg>
    ),
  },
];

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: "$",
  EUR: "€",
  INR: "₹",
};

const PricingCard = memo(
  ({
    tier,
    currency,
    billingCycle,
    calculatedPrice,
    originalPrice,
    index,
  }: {
    tier: PricingTier;
    currency: Currency;
    billingCycle: BillingCycle;
    calculatedPrice: string;
    originalPrice: string;
    index: number;
  }) => {
    const isPro = tier.popular;

    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.15 }}
        className={`relative rounded-[32px] p-8 flex flex-col transition-all duration-300 border ${
          isPro
            ? "bg-brand-950 text-white border-brand-950 shadow-2xl scale-105 z-10"
            : "bg-white text-brand-950 border-gray-200"
        }`}
      >
        {isPro && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-brand-400 text-brand-950 text-xs font-bold tracking-wider">
            Most Popular
          </div>
        )}

        <div className="mb-8 flex items-start gap-4">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${isPro ? "bg-brand-400" : "bg-brand-100"}`}
          >
            {tier.icon}
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-1">{tier.name}</h3>
            <p
              className={`text-sm leading-relaxed ${isPro ? "text-gray-400" : "text-gray-500"}`}
            >
              {tier.description}
            </p>
          </div>
        </div>

        <div className="mb-8">
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-bold transition-all duration-300 tracking-tight">
              {CURRENCY_SYMBOLS[currency]}
              {calculatedPrice}
            </span>
            <span
              className={`text-sm font-medium ${isPro ? "text-gray-400" : "text-gray-500"}`}
            >
              /month
            </span>
          </div>

          <div className="h-6 mt-2 flex items-center">
            {billingCycle === "annual" && (
              <div className="flex items-center gap-2 text-sm">
                <span className="line-through opacity-50">
                  {CURRENCY_SYMBOLS[currency]}
                  {originalPrice}
                </span>
                <span className="text-brand-500 font-semibold bg-brand-500/10 px-2 py-0.5 rounded text-xs">
                  20% off
                </span>
              </div>
            )}
          </div>
        </div>

        <ul className="flex-1 space-y-4 mb-8">
          {tier.features.map((feature, i) => (
            <li key={i} className="flex items-center gap-3 text-sm font-medium">
              <svg
                className={`w-5 h-5 shrink-0 ${isPro ? "text-brand-400" : "text-brand-600"}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span className={isPro ? "text-gray-300" : "text-gray-600"}>
                {feature}
              </span>
            </li>
          ))}
        </ul>

        <button
          className={`w-full py-3.5 rounded-full font-semibold transition-colors flex items-center justify-center gap-2 ${
            isPro
              ? "bg-brand-400 text-brand-950 hover:bg-brand-300"
              : "bg-white border-2 border-gray-100 text-brand-950 hover:border-gray-200 hover:bg-gray-50"
          }`}
        >
          {isPro
            ? "Start Free Trial"
            : tier.id === "enterprise"
              ? "Contact Sales"
              : "Start Free Trial"}
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </button>
      </motion.div>
    );
  },
);

PricingCard.displayName = "PricingCard";

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("annual");
  const [currency, setCurrency] = useState<Currency>("INR");

  const computedPrices = useMemo(() => {
    return PRICING_CONFIG.reduce(
      (acc, tier) => {
        const baseMonthly = tier.basePrices[currency];
        let price = baseMonthly;

        if (billingCycle === "annual") {
          price = Math.round(baseMonthly * 0.8);
        }

        acc[tier.id] = {
          calculated: new Intl.NumberFormat("en-IN", {
            maximumFractionDigits: 0,
          }).format(price),
          original: new Intl.NumberFormat("en-IN", {
            maximumFractionDigits: 0,
          }).format(baseMonthly),
        };
        return acc;
      },
      {} as Record<string, { calculated: string; original: string }>,
    );
  }, [billingCycle, currency]);

  return (
    <section id="pricing" className="py-24 relative bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-16"
        >
          <div className="max-w-xl">
            <div className="text-brand-600 font-semibold tracking-wider text-sm uppercase mb-4">
              PRICING
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-brand-950">
              Simple, transparent pricing
            </h2>
            <p className="text-gray-600 text-lg">
              Choose the plan that's right for you. All plans include a 14-day
              free trial.
            </p>

            <div className="mt-8 inline-flex bg-white rounded-full p-1 border border-gray-200 shadow-sm">
              {(["INR", "USD", "EUR"] as Currency[]).map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                    currency === c
                      ? "bg-brand-50 text-brand-950 shadow-sm border border-brand-100"
                      : "text-gray-500 hover:text-brand-950"
                  }`}
                >
                  {c} {CURRENCY_SYMBOLS[c]}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="inline-flex items-center bg-white rounded-full p-1 border border-gray-200 shadow-sm relative z-10">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-8 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  billingCycle === "monthly"
                    ? "bg-brand-50 text-brand-950 shadow-sm border border-brand-100"
                    : "text-gray-500 hover:text-brand-950"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("annual")}
                className={`px-8 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  billingCycle === "annual"
                    ? "bg-brand-400 text-brand-950 shadow-sm"
                    : "text-gray-500 hover:text-brand-950"
                }`}
              >
                Annual
              </button>
            </div>

            <div className="absolute -top-6 -right-6 md:-right-12 hidden md:flex flex-col items-center">
              <div className="bg-brand-300 text-brand-950 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap transform rotate-12 shadow-sm">
                20% OFF
              </div>
              <svg
                className="w-8 h-8 text-brand-300 -mt-1 ml-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 10c0-3 3-5 6-5s6 2 6 5m-6 5v5"
                />
              </svg>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
          {PRICING_CONFIG.map((tier, index) => (
            <PricingCard
              key={tier.id}
              tier={tier}
              currency={currency}
              billingCycle={billingCycle}
              calculatedPrice={computedPrices[tier.id].calculated}
              originalPrice={computedPrices[tier.id].original}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
