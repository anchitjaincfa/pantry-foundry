"use client";

import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useDemoOverride } from "@/lib/demo-storage";
import { computeEconomics, ASSUMED_LAUNCH_INVESTMENT } from "@/lib/economics";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/utils";
import type { EconomicsInputs } from "@/lib/types";

interface FieldDef {
  key: keyof EconomicsInputs;
  label: string;
  step: number;
  isPercent?: boolean;
  prefix?: string;
}

const FIELDS: FieldDef[] = [
  { key: "retailPrice", label: "Retail price ($/unit)", step: 0.1, prefix: "$" },
  { key: "wholesaleRealizationPct", label: "Wholesale realization (% of retail)", step: 0.01, isPercent: true },
  { key: "projectedAnnualUnits", label: "Projected annual units", step: 1000 },
  { key: "manufacturingCogsPerUnit", label: "Manufacturing COGS ($/unit)", step: 0.05, prefix: "$" },
  { key: "fulfillmentFreightPerUnit", label: "Fulfillment + freight ($/unit)", step: 0.05, prefix: "$" },
  { key: "channelFeesPct", label: "Channel fees (% of net revenue)", step: 0.01, isPercent: true },
  { key: "marketingAllowancePct", label: "Marketing allowance (% of net revenue)", step: 0.01, isPercent: true },
  { key: "ownerRevenueSharePct", label: "Owner revenue share (% of contribution profit)", step: 0.01, isPercent: true },
];

export function EconomicsEditor({
  opportunityId,
  seed,
}: {
  opportunityId: string;
  seed: EconomicsInputs;
}) {
  const [inputs, setInputs, reset] = useDemoOverride<EconomicsInputs>(`economics:${opportunityId}`, seed);
  const result = computeEconomics(inputs);

  function update(key: keyof EconomicsInputs, raw: string, isPercent?: boolean) {
    const num = parseFloat(raw);
    if (Number.isNaN(num)) return;
    const value = isPercent ? num / 100 : num;
    setInputs({ ...inputs, [key]: value });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Inputs</CardTitle>
            <CardDescription>Edit any field — outputs recompute live.</CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={reset}>
            Reset to seed
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {FIELDS.map((field) => {
            const rawValue = inputs[field.key];
            const displayValue = field.isPercent ? (rawValue * 100).toString() : rawValue.toString();
            return (
              <div key={field.key} className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground" htmlFor={field.key}>
                  {field.label}
                </label>
                <div className="relative">
                  <Input
                    id={field.key}
                    type="number"
                    step={field.step}
                    value={displayValue}
                    onChange={(e) => update(field.key, e.target.value, field.isPercent)}
                  />
                  {field.isPercent ? (
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                      %
                    </span>
                  ) : null}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Calculation breakdown</CardTitle>
            <CardDescription>
              The owner&apos;s revenue share is computed on contribution profit, not on gross sales.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-border text-sm">
              {result.lines.map((line) => (
                <li key={line.label} className="flex items-center justify-between gap-4 py-2">
                  <span className={line.isSubtotal ? "font-medium" : "text-muted-foreground"}>{line.label}</span>
                  <span className={line.isSubtotal ? "font-semibold" : ""}>
                    {line.isNegative ? "−" : ""}
                    {formatCurrency(Math.abs(line.value), { maximumFractionDigits: line.isPerUnit ? 2 : 0 })}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Contribution margin / unit</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">
                {formatCurrency(result.contributionMarginPerUnit, { maximumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-muted-foreground">{formatPercent(result.contributionMarginPct)} of net revenue</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Break-even units</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">
                {Number.isFinite(result.breakEvenUnits) ? formatNumber(result.breakEvenUnits) : "Never"}
              </div>
              <p className="text-xs text-muted-foreground">
                Assumes a {formatCurrency(ASSUMED_LAUNCH_INVESTMENT)} one-time holdco launch investment
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Owner payout</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">{formatCurrency(result.ownerPayout)}</div>
              <p className="text-xs text-muted-foreground">
                {formatPercent(inputs.ownerRevenueSharePct)} of contribution profit
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Holding-co proceeds</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">{formatCurrency(result.holdcoProceeds)}</div>
              <p className="text-xs text-muted-foreground">Contribution profit after owner payout</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
