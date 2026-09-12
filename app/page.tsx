import Link from "next/link";
import { ArrowRight, ClipboardList, Handshake, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { StageBadge } from "@/components/pf/stage-badge";
import { OPPORTUNITIES } from "@/lib/seed-data";

const STEPS = [
  {
    icon: ClipboardList,
    title: "1. Recipe",
    body: "A family shares their recipe, its story, and its requirements — allergens, packaging, target retail price.",
  },
  {
    icon: Handshake,
    title: "2. Match & Model",
    body: "We match the recipe to a co-packer against hard constraints, then build a live unit-economics model.",
  },
  {
    icon: Rocket,
    title: "3. Launch",
    body: "Pantry Foundry funds branding and go-to-market, and the recipe owner keeps ownership plus a revenue share.",
  },
];

export default function HomePage() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Turn a family recipe into a retail-ready brand.
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Pantry Foundry is a family-recipe holding company and launch operator. Hand us the recipe, and we
            match it to a co-packer, model the unit economics, and take it to retail — while you keep ownership
            and a share of the upside.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/dashboard">
                Open the operator dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href={`/dashboard/opportunities/${OPPORTUNITIES[0].id}`}>
                See a full example
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">How it works</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {STEPS.map((step) => (
              <Card key={step.title}>
                <CardHeader>
                  <step.icon className="h-6 w-6 text-primary" />
                  <CardTitle className="mt-2">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{step.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Portfolio brands (demo)
          </h2>
          <Link href="/dashboard" className="text-sm text-primary hover:underline">
            View full dashboard →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OPPORTUNITIES.map((o) => (
            <Link key={o.id} href={`/dashboard/opportunities/${o.id}`}>
              <Card className="h-full transition-colors hover:border-primary/50">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base leading-snug">{o.brandName}</CardTitle>
                  </div>
                  <StageBadge stage={o.stage} />
                  <CardDescription className="pt-1">{o.tagline}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
