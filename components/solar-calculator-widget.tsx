"use client";

import { useMemo, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Zap, IndianRupee, TrendingUp, Timer, MessageCircle } from "lucide-react";
import { CALCULATOR_STATES, ROOF_TYPES } from "@/lib/data/misc";
import { calculateSolarSavings } from "@/lib/calculator";
import { formatINR, formatNumber } from "@/lib/utils";
import { buildWhatsAppLink } from "@/lib/site-config";

export function SolarCalculatorWidget() {
  const [monthlyBill, setMonthlyBill] = useState(2500);
  const [state, setState] = useState<string>(CALCULATOR_STATES[0]);
  const [roofType, setRoofType] = useState<string>(ROOF_TYPES[0].value);

  const result = useMemo(
    () => calculateSolarSavings({ monthlyBill, state, roofType }),
    [monthlyBill, state, roofType]
  );

  const whatsappHref = buildWhatsAppLink(
    `Hello Nachwal Solar Agency, I used the Solar Calculator. My monthly bill is Rs. ${monthlyBill}, roof type ${
      ROOF_TYPES.find((r) => r.value === roofType)?.label
    }, in ${state}. Recommended capacity was ${result.recommendedKw} kW. I would like a detailed quotation.`
  );

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card-surface rounded-4xl p-7 sm:p-9">
        <h3 className="font-display text-xl font-semibold text-ink-900 dark:text-paper">
          Enter Your Details
        </h3>
        <div className="mt-6 space-y-6">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm font-medium text-ink-900 dark:text-paper">
                Monthly Electricity Bill
              </label>
              <span className="meter text-sm font-semibold text-forest dark:text-leaf-400">
                {formatINR(monthlyBill)}
              </span>
            </div>
            <input
              type="range"
              min={300}
              max={25000}
              step={100}
              value={monthlyBill}
              onChange={(e) => setMonthlyBill(Number(e.target.value))}
              className="w-full accent-leaf-500"
            />
            <div className="mt-1 flex justify-between text-xs font-mono text-slate-muted dark:text-paper/50">
              <span>₹300</span>
              <span>₹25,000+</span>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-ink-900 dark:text-paper">
              State
            </label>
            <select
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full rounded-xl border border-forest/15 bg-white px-4 py-3 text-sm text-ink-900 focus:border-leaf focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-paper"
            >
              {CALCULATOR_STATES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-ink-900 dark:text-paper">
              Roof Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              {ROOF_TYPES.map((r) => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => setRoofType(r.value)}
                  className={`rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                    roofType === r.value
                      ? "border-leaf bg-leaf/10 text-forest dark:text-leaf-400"
                      : "border-forest/15 text-ink-900/70 hover:border-leaf/50 dark:border-white/15 dark:text-paper/70"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <motion.div
        key={`${monthlyBill}-${roofType}`}
        initial={{ opacity: 0.6, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="rounded-4xl bg-gradient-to-br from-forest to-forest-800 p-7 text-white shadow-panel-lg sm:p-9"
      >
        <h3 className="font-display text-xl font-semibold">Your Estimate</h3>
        <p className="mt-1 text-sm text-white/70">
          Based on typical hill-region generation. Final numbers confirmed after a free site survey.
        </p>

        <div className="mt-7 grid grid-cols-2 gap-5">
          <ResultStat
            icon={<Zap className="h-4 w-4" />}
            label="Recommended Capacity"
            value={`${result.recommendedKw} kW`}
          />
          <ResultStat
            icon={<TrendingUp className="h-4 w-4" />}
            label="Est. Annual Savings"
            value={formatINR(result.annualSavings)}
          />
          <ResultStat
            icon={<IndianRupee className="h-4 w-4" />}
            label="Est. Subsidy"
            value={formatINR(result.estimatedSubsidy)}
          />
          <ResultStat
            icon={<Timer className="h-4 w-4" />}
            label="Payback Period"
            value={`${result.paybackYears || "-"} yrs`}
          />
        </div>

        <div className="mt-7 space-y-2 rounded-2xl bg-white/10 p-4 text-sm">
          <div className="flex justify-between">
            <span className="text-white/70">Est. System Cost</span>
            <span className="meter font-semibold">{formatINR(result.estimatedSystemCost)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/70">Net Investment (after subsidy)</span>
            <span className="meter font-semibold">{formatINR(result.netInvestment)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/70">Monthly Units Consumed</span>
            <span className="meter font-semibold">{formatNumber(result.monthlyUnitsConsumed)} units</span>
          </div>
        </div>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-volt mt-7 w-full"
        >
          <MessageCircle className="h-4 w-4" />
          Get Exact Quote on WhatsApp
        </a>
        <p className="mt-3 text-xs text-white/50">
          Estimates only. Subsidy amounts depend on current Government of India guidelines.
        </p>
      </motion.div>
    </div>
  );
}

function ResultStat({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-white/60">
        {icon}
        <span className="text-xs uppercase tracking-wider">{label}</span>
      </div>
      <p className="meter mt-1.5 text-2xl font-bold">{value}</p>
    </div>
  );
}
