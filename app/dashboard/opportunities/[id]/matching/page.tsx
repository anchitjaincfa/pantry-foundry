import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { OPPORTUNITIES, getOpportunity, MANUFACTURERS } from "@/lib/seed-data";
import { evaluateAllManufacturers } from "@/lib/matching";

export function generateStaticParams() {
  return OPPORTUNITIES.map((o) => ({ id: o.id }));
}

export default async function MatchingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const opportunity = getOpportunity(id);
  if (!opportunity) notFound();

  const { top3, otherPassed, blocked } = evaluateAllManufacturers(opportunity.requirements, MANUFACTURERS);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Link
        href={`/dashboard/opportunities/${opportunity.id}`}
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        ← Back to {opportunity.brandName}
      </Link>

      <h1 className="mt-3 text-2xl font-bold tracking-tight">Co-packer matching</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Filtering {MANUFACTURERS.length} fictional manufacturers against {opportunity.brandName}&apos;s hard
        requirements: product type, packaging, allergen-free facility needs, certifications, and MOQ range.
      </p>

      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Top matches ({top3.length})
        </h2>
        <div className="mt-4 space-y-4">
          {top3.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No manufacturer in the network fully clears every hard constraint for this opportunity.
            </p>
          ) : (
            top3.map((result, i) => (
              <Card key={result.manufacturer.id} className="border-primary/30">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">
                      #{i + 1} {result.manufacturer.name}
                    </CardTitle>
                    <Badge variant="success">Score {result.score.toFixed(0)}</Badge>
                  </div>
                  <CardDescription>
                    {result.manufacturer.region} · MOQ {result.manufacturer.moqCasesMin.toLocaleString()}–
                    {result.manufacturer.moqCasesMax.toLocaleString()} cases
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1.5 text-sm">
                    {result.reasons.map((r) => (
                      <li key={r} className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </section>

      {otherPassed.length > 0 ? (
        <section className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Other qualifying manufacturers ({otherPassed.length})
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {otherPassed.map((result) => (
              <Card key={result.manufacturer.id}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">{result.manufacturer.name}</CardTitle>
                  <CardDescription>{result.manufacturer.region}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Near-misses & blocked ({blocked.length})
        </h2>
        <div className="mt-4 space-y-3">
          {blocked.map((result) => (
            <Card key={result.manufacturer.id} className="border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">{result.manufacturer.name}</CardTitle>
                <CardDescription>{result.manufacturer.region}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  {result.blockers.map((b) => (
                    <li key={b} className="flex gap-2">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
