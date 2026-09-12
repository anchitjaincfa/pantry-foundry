import Link from "next/link";
import { AlertCircle, DollarSign, PackageCheck, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { StageBadge } from "@/components/pf/stage-badge";
import { OPPORTUNITIES } from "@/lib/seed-data";
import { computeEconomics } from "@/lib/economics";
import { formatCurrency } from "@/lib/utils";
import { STAGE_LABELS, STAGE_ORDER, type PipelineStage } from "@/lib/types";

export default function DashboardPage() {
  const results = OPPORTUNITIES.map((o) => ({ o, econ: computeEconomics(o.economics) }));

  const totalPipelineValue = results.reduce((sum, r) => sum + r.econ.netRevenue, 0);
  const brandsLaunched = OPPORTUNITIES.filter((o) => o.stage === "launched").length;
  const projectedOwnerPayouts = results.reduce((sum, r) => sum + r.econ.ownerPayout, 0);
  const openBlockers = OPPORTUNITIES.reduce((sum, o) => {
    const incomplete = o.readiness.filter((r) => !r.done).length;
    const blockerFlag = o.heroBlocker ? 1 : 0;
    return sum + incomplete + blockerFlag;
  }, 0);

  const kpis = [
    {
      label: "Total pipeline value",
      value: formatCurrency(totalPipelineValue),
      sub: "Projected annual net revenue across all brands",
      icon: DollarSign,
    },
    {
      label: "Brands launched",
      value: `${brandsLaunched} / ${OPPORTUNITIES.length}`,
      sub: "In active retail distribution",
      icon: PackageCheck,
    },
    {
      label: "Projected annual owner payouts",
      value: formatCurrency(projectedOwnerPayouts),
      sub: "Sum of contribution-profit shares owed to recipe owners",
      icon: TrendingUp,
    },
    {
      label: "Open blockers",
      value: `${openBlockers}`,
      sub: "Incomplete readiness items + flagged blockers",
      icon: AlertCircle,
    },
  ];

  const byStage = (stage: PipelineStage) => results.filter((r) => r.o.stage === stage);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Operator dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Pipeline of recipe opportunities across intake, matching, economics, and launch.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardDescription>{kpi.label}</CardDescription>
              <kpi.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <p className="mt-1 text-xs text-muted-foreground">{kpi.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-4">
        {STAGE_ORDER.map((stage) => {
          const items = byStage(stage);
          return (
            <div key={stage} className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold">{STAGE_LABELS[stage]}</h2>
                <span className="text-xs text-muted-foreground">{items.length}</span>
              </div>
              <div className="flex flex-col gap-3">
                {items.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-border p-4 text-xs text-muted-foreground">
                    No brands at this stage.
                  </div>
                ) : (
                  items.map(({ o, econ }) => (
                    <Link key={o.id} href={`/dashboard/opportunities/${o.id}`}>
                      <Card className="transition-colors hover:border-primary/50">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm leading-snug">{o.brandName}</CardTitle>
                          <StageBadge stage={o.stage} />
                        </CardHeader>
                        <CardContent className="space-y-1 pb-4 text-xs text-muted-foreground">
                          <p>Owner: {o.ownerName}</p>
                          <p>Projected net revenue: {formatCurrency(econ.netRevenue)}</p>
                          <p>Owner payout: {formatCurrency(econ.ownerPayout)}</p>
                          {o.heroBlocker ? (
                            <p className="pt-1 text-amber-600 dark:text-amber-400">{o.heroBlocker}</p>
                          ) : null}
                        </CardContent>
                      </Card>
                    </Link>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
