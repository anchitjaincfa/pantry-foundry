import Link from "next/link";
import { notFound } from "next/navigation";
import { EconomicsEditor } from "@/components/pf/economics-editor";
import { OPPORTUNITIES, getOpportunity } from "@/lib/seed-data";

export function generateStaticParams() {
  return OPPORTUNITIES.map((o) => ({ id: o.id }));
}

export default async function EconomicsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const opportunity = getOpportunity(id);
  if (!opportunity) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Link
        href={`/dashboard/opportunities/${opportunity.id}`}
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        ← Back to {opportunity.brandName}
      </Link>

      <h1 className="mt-3 text-2xl font-bold tracking-tight">Unit-economics model</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Live model for {opportunity.brandName}. Edit any input on the left; every output recomputes immediately.
      </p>

      <div className="mt-8">
        <EconomicsEditor opportunityId={opportunity.id} seed={opportunity.economics} />
      </div>
    </div>
  );
}
