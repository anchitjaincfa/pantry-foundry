import type { EconomicsInputs } from "./types";

// Assumed one-time holdco launch investment (branding, initial trade spend, listing fees).
// Held constant across brands for this demo so break-even is comparable.
export const ASSUMED_LAUNCH_INVESTMENT = 75000;

export interface EconomicsLine {
  label: string;
  value: number;
  isPerUnit?: boolean;
  isSubtotal?: boolean;
  isNegative?: boolean;
}

export interface EconomicsResult {
  netRevenuePerUnit: number;
  netRevenue: number;
  channelFees: number;
  marketingAllowance: number;
  manufacturingCogsTotal: number;
  fulfillmentFreightTotal: number;
  contributionProfit: number;
  contributionMarginPerUnit: number;
  contributionMarginPct: number;
  ownerPayout: number;
  holdcoProceeds: number;
  breakEvenUnits: number;
  lines: EconomicsLine[];
}

export function computeEconomics(inputs: EconomicsInputs): EconomicsResult {
  const {
    retailPrice,
    wholesaleRealizationPct,
    projectedAnnualUnits: units,
    manufacturingCogsPerUnit,
    fulfillmentFreightPerUnit,
    channelFeesPct,
    marketingAllowancePct,
    ownerRevenueSharePct,
  } = inputs;

  const netRevenuePerUnit = retailPrice * wholesaleRealizationPct;
  const netRevenue = netRevenuePerUnit * units;

  const channelFees = netRevenue * channelFeesPct;
  const marketingAllowance = netRevenue * marketingAllowancePct;
  const manufacturingCogsTotal = manufacturingCogsPerUnit * units;
  const fulfillmentFreightTotal = fulfillmentFreightPerUnit * units;

  const contributionProfit =
    netRevenue - channelFees - marketingAllowance - manufacturingCogsTotal - fulfillmentFreightTotal;

  const contributionMarginPerUnit = units > 0 ? contributionProfit / units : 0;
  const contributionMarginPct = netRevenue > 0 ? contributionProfit / netRevenue : 0;

  const ownerPayout = Math.max(0, contributionProfit) * ownerRevenueSharePct;
  const holdcoProceeds = contributionProfit - ownerPayout;

  const breakEvenUnits =
    contributionMarginPerUnit > 0 ? ASSUMED_LAUNCH_INVESTMENT / contributionMarginPerUnit : Infinity;

  const lines: EconomicsLine[] = [
    { label: `Net revenue per unit (retail price × ${(wholesaleRealizationPct * 100).toFixed(0)}% wholesale realization)`, value: netRevenuePerUnit, isPerUnit: true },
    { label: `Net revenue (${units.toLocaleString()} units × net revenue/unit)`, value: netRevenue, isSubtotal: true },
    { label: `– Channel fees (${(channelFeesPct * 100).toFixed(1)}% of net revenue)`, value: channelFees, isNegative: true },
    { label: `– Marketing allowance (${(marketingAllowancePct * 100).toFixed(1)}% of net revenue)`, value: marketingAllowance, isNegative: true },
    { label: `– Manufacturing COGS (${manufacturingCogsPerUnit.toFixed(2)}/unit × units)`, value: manufacturingCogsTotal, isNegative: true },
    { label: `– Fulfillment & freight (${fulfillmentFreightPerUnit.toFixed(2)}/unit × units)`, value: fulfillmentFreightTotal, isNegative: true },
    { label: "= Contribution profit", value: contributionProfit, isSubtotal: true },
    { label: `× Owner revenue share (${(ownerRevenueSharePct * 100).toFixed(1)}% of contribution profit, NOT gross sales)`, value: ownerPayout },
    { label: "= Holding-co proceeds (contribution profit − owner payout)", value: holdcoProceeds, isSubtotal: true },
  ];

  return {
    netRevenuePerUnit,
    netRevenue,
    channelFees,
    marketingAllowance,
    manufacturingCogsTotal,
    fulfillmentFreightTotal,
    contributionProfit,
    contributionMarginPerUnit,
    contributionMarginPct,
    ownerPayout,
    holdcoProceeds,
    breakEvenUnits,
    lines,
  };
}
