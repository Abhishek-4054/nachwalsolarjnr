import {
  AVG_UNIT_RATE,
  COST_PER_KW,
  SUBSIDY_SLABS,
  UNITS_PER_KW_PER_MONTH,
} from "@/lib/data/misc";

export type CalculatorInput = {
  monthlyBill: number;
  state: string;
  roofType: string;
};

export type CalculatorResult = {
  recommendedKw: number;
  estimatedSystemCost: number;
  estimatedSubsidy: number;
  netInvestment: number;
  monthlyUnitsConsumed: number;
  annualSavings: number;
  paybackYears: number;
};

function getSubsidy(kw: number) {
  const slab = SUBSIDY_SLABS.find((s) => kw <= s.maxKw) ?? SUBSIDY_SLABS[SUBSIDY_SLABS.length - 1];
  return Math.round(slab.flat + slab.ratePerKw * Math.min(kw, 1));
}

export function calculateSolarSavings({ monthlyBill }: CalculatorInput): CalculatorResult {
  const safeBill = Math.max(monthlyBill, 300);
  const monthlyUnitsConsumed = safeBill / AVG_UNIT_RATE;

  // Recommend capacity to cover ~85-90% of consumption, rounded to nearest 0.5 kW
  const rawKw = (monthlyUnitsConsumed * 0.88) / UNITS_PER_KW_PER_MONTH;
  const recommendedKw = Math.max(1, Math.round(rawKw * 2) / 2);

  const estimatedSystemCost = Math.round(recommendedKw * COST_PER_KW);
  const estimatedSubsidy = getSubsidy(recommendedKw);
  const netInvestment = Math.max(estimatedSystemCost - estimatedSubsidy, 0);

  const monthlyGeneratedUnits = recommendedKw * UNITS_PER_KW_PER_MONTH;
  const monthlySavings = Math.min(monthlyGeneratedUnits, monthlyUnitsConsumed) * AVG_UNIT_RATE;
  const annualSavings = Math.round(monthlySavings * 12);

  const paybackYears = annualSavings > 0 ? Math.round((netInvestment / annualSavings) * 10) / 10 : 0;

  return {
    recommendedKw,
    estimatedSystemCost,
    estimatedSubsidy,
    netInvestment,
    monthlyUnitsConsumed: Math.round(monthlyUnitsConsumed),
    annualSavings,
    paybackYears,
  };
}
