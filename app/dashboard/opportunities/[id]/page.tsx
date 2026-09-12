import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Handshake, Calculator } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StageBadge } from "@/components/pf/stage-badge";
import { ReadinessChecklist } from "@/components/pf/readiness-checklist";
import { OPPORTUNITIES, getOpportunity, getManufacturer } from "@/lib/seed-data";
import { formatCurrency } from "@/lib/utils";

export function generateStaticParams() {
  return OPPORTUNITIES.map((o) => ({ id: o.id }));
}

export default async function OpportunityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const opportunity = getOpportunity(id);
  if (!opportunity) notFound();

  const matched = opportunity.matchedManufacturerId
    ? getManufacturer(opportunity.matchedManufacturerId)
    : undefined;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
        ← Back to dashboard
      </Link>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold tracking-tight">{opportunity.brandName}</h1>
        <StageBadge stage={opportunity.stage} />
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        Recipe owner: {opportunity.ownerName} · {opportunity.tagline}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild>
          <Link href={`/dashboard/opportunities/${opportunity.id}/matching`}>
            <Handshake className="h-4 w-4" />
            Co-packer matching
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={`/dashboard/opportunities/${opportunity.id}/economics`}>
            <Calculator className="h-4 w-4" />
            Unit-economics model
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recipe story</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{opportunity.story}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Product & process requirements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Product type</span>
              <span className="font-medium">{opportunity.requirements.productType.replace(/_/g, " ")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Packaging format</span>
              <span className="font-medium">{opportunity.requirements.packagingFormat.replace(/_/g, " ")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Target retail price</span>
              <span className="font-medium">{formatCurrency(opportunity.requirements.targetRetailPrice, { maximumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Preferred region</span>
              <span className="font-medium">{opportunity.requirements.region}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">MOQ range (cases)</span>
              <span className="font-medium">
                {opportunity.requirements.minMOQCases.toLocaleString()}–{opportunity.requirements.maxMOQCasesAcceptable.toLocaleString()}
              </span>
            </div>
            <div className="pt-1">
              <span className="text-muted-foreground">Allergens present</span>
              <div className="mt-1 flex flex-wrap gap-1">
                {opportunity.requirements.allergens.length === 0 ? (
                  <Badge variant="secondary">None declared</Badge>
                ) : (
                  opportunity.requirements.allergens.map((a) => <Badge key={a} variant="secondary">{a}</Badge>)
                )}
              </div>
            </div>
            <div className="pt-1">
              <span className="text-muted-foreground">Facility must be free of</span>
              <div className="mt-1 flex flex-wrap gap-1">
                {opportunity.requirements.requiredFreeFrom.map((a) => (
                  <Badge key={a} variant="outline">{a}</Badge>
                ))}
              </div>
            </div>
            <div className="pt-1">
              <span className="text-muted-foreground">Required certifications</span>
              <div className="mt-1 flex flex-wrap gap-1">
                {opportunity.requirements.minCertifications.map((c) => (
                  <Badge key={c} variant="outline">{c}</Badge>
                ))}
                {opportunity.requirements.requiresOrganic ? <Badge variant="outline">Organic</Badge> : null}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Proposed ownership & revenue-share terms</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Holdco ownership</span>
              <span className="font-medium">{(opportunity.terms.ownershipToHoldco * 100).toFixed(0)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Owner ownership retained</span>
              <span className="font-medium">{((1 - opportunity.terms.ownershipToHoldco) * 100).toFixed(0)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Owner revenue share</span>
              <span className="font-medium">{(opportunity.terms.ownerRevenueShare * 100).toFixed(0)}% of contribution profit</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Term length</span>
              <span className="font-medium">{opportunity.terms.termYears} years</span>
            </div>
            <p className="pt-2 text-xs text-muted-foreground">{opportunity.terms.summary}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Matched co-packer</CardTitle>
          </CardHeader>
          <CardContent className="text-sm">
            {matched ? (
              <div className="space-y-1">
                <p className="font-medium">{matched.name}</p>
                <p className="text-xs text-muted-foreground">{matched.region}</p>
                <p className="text-xs text-muted-foreground">{matched.notes}</p>
              </div>
            ) : (
              <p className="text-muted-foreground">
                Not yet matched.{" "}
                <Link href={`/dashboard/opportunities/${opportunity.id}/matching`} className="text-primary hover:underline">
                  Run matching →
                </Link>
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Readiness checklist</CardTitle>
            <CardDescription>
              Illustrative launch gates for this demo — not real regulatory, legal, or insurance sign-off.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ReadinessChecklist opportunityId={opportunity.id} items={opportunity.readiness} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
