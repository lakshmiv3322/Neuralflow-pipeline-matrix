// src/pricingMatrix.js
/*
export const CURRENCIES = {
  USD: { symbol: "$", tariffVariable: 1.0 },
  INR: { symbol: "₹", tariffVariable: 83.5 },
  EUR: { symbol: "€", tariffVariable: 0.92 }
};

export const PRICING_TIERS = [
  { id: "essential", name: "Essential AI", baseMonthlyRateUSD: 29 },
  { id: "advanced", name: "Advanced Automation", baseMonthlyRateUSD: 79 },
  { id: "enterprise", name: "Enterprise Neural", baseMonthlyRateUSD: 199 }
];

/**
 * Computes price dynamically factoring in base rate, annual discount, and regional tariffs.
 * Formula: (Base Rate * Regional Tariff) * (Billing Cycle Multiplier)

export const calculatePrice = (baseUSD, currencyKey, isAnnual) => {
  const currency = CURRENCIES[currencyKey] || CURRENCIES.USD;
  const regionalBase = baseUSD * currency.tariffVariable;
  
  if (isAnnual) {
    // 20% flat annual discount applied over a 12-month calculation cycle
    const monthlyDiscounted = regionalBase * 0.8;
    return Math.round(monthlyDiscounted);
  }
  
  return Math.round(regionalBase);
};
*/
// src/pricingMatrix.js

export const architectureNodes = [
  {
    id: "01",
    title: "Anisotropic Data Ingestion",
    desc: "Core low-latency ingestion engine optimized for mapping multi-variant incoming streams natively before node routing.",
    size: "md:col-span-2 md:row-span-1"
  },
  {
    id: "02",
    title: "Autonomous Edge Inference",
    desc: "Sub-500ms localized hardware orchestration for neural pipelines deployed fully across decentralized topologies.",
    size: "md:col-span-1 md:row-span-2"
  },
  {
    id: "03",
    title: "Atomic Mutation Telemetry",
    desc: "Bypasses thread locking overhead by isolating local browser UI elements down to targeted DOM text streams directly.",
    size: "md:col-span-1 md:row-span-1"
  },
  {
    id: "04",
    title: "Cryptographic Sync Architecture",
    desc: "State-locking algorithms tracking and synchronizing user context data metrics across viewport shifts safely.",
    size: "md:col-span-2 md:row-span-1"
  }
];

export const pricingTiers = [
  {
    name: "Essential AI",
    desc: "Fully virtualized dedicated execution sandbox for rapid prototyping.",
    basePrice: 29,
    features: ["High-Ingestion Data Stream", "Automated Matrix Processing", "Isolated State Nodes"]
  },
  {
    name: "Advanced Automation",
    desc: "High-throughput distributed runner matrix with dedicated node scaling.",
    basePrice: 79,
    features: ["High-Ingestion Data Stream", "Automated Matrix Processing", "Isolated State Nodes"],
    popular: true
  },
  {
    name: "Enterprise Neural",
    desc: "Custom bare-metal cluster orchestration with isolated VPC ingress.",
    basePrice: 199,
    features: ["High-Ingestion Data Stream", "Automated Matrix Processing", "Isolated State Nodes"]
  }
];