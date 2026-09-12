# Pantry Foundry (demo)

**This is a demo application. Pantry Foundry is not a real company.** All brands, family stories, recipe
owners, manufacturers, financial figures, and legal terms shown in this app are fictional and invented purely
to illustrate a product concept. Nothing here is investment, legal, or business advice, and no real recipe,
person, or company is represented.

## Concept

Pantry Foundry is a "family recipe holding company / launch operator." A family recipe owner hands over
their recipe; the operator matches them to a co-packer/manufacturer, models the unit economics, and takes a
revenue share while handling branding and go-to-market. The recipe owner keeps partial ownership of the
brand entity plus a share of contribution profit.

This build is a scoped demo of that workflow, based on the "Family Recipes make $$$" idea from IdeaBrowser,
reviewed and scope-locked via a Codex plan review.

## What's built

1. **Landing page (`/`)** — explains the model in 3 steps (Recipe → Match & Model → Launch), previews the
   4 seeded portfolio brands, and carries a visible demo-data disclosure banner.
2. **Operator dashboard (`/dashboard`)** — 4 seeded brands across the 4 pipeline stages (Submitted,
   Co-Packer Matched, Economics Modeled, Launched), KPI cards (total pipeline value, brands launched,
   projected annual owner payouts, open blockers), and static stage columns.
3. **Recipe opportunity detail (`/dashboard/opportunities/[id]`)** — recipe story, product/process
   requirements, proposed ownership/revenue-share terms, and an interactive readiness checklist (shelf-life
   testing, nutrition labeling, allergen review, insurance, recipe ownership/NDA). One full example,
   *Nonna Rosa's Marinara*, is fleshed out end to end.
4. **Co-packer matching (`/dashboard/opportunities/[id]/matching`)** — 10 fictional manufacturers evaluated
   against an opportunity's hard constraints (product type, packaging format, allergen-free facility
   requirements, certifications, organic requirement, MOQ range). Shows the top 3 ranked matches with
   "Matched because: ..." reasoning, and every blocked manufacturer with "Blocked because: ..." reasoning.
5. **Unit-economics modeler (`/dashboard/opportunities/[id]/economics`)** — editable inputs (retail price,
   wholesale realization %, projected annual units, manufacturing COGS/unit, fulfillment+freight/unit,
   channel fees %, marketing allowance %, owner revenue-share %), computed live client-side, with a
   line-by-line breakdown making explicit that the owner's revenue share is computed on **contribution
   profit, not gross sales**.
6. **Global demo banner + "Reset demo data"** — clears any localStorage overrides (edited economics inputs,
   toggled readiness checkboxes) back to the seed data.

## Explicitly out of scope

No auth, no database, no real co-packers, no real financial modeling beyond the illustrative formulas shown
in the app, no drag-and-drop, no charting libraries. Everything is seeded TypeScript data plus client-side
React state (optionally persisted to `localStorage` for the demo).

## Stack

- Next.js 16 (App Router), TypeScript, React 19
- Tailwind CSS v4 with shadcn/ui-style tokens (OKLCH, `new-york` conventions) and `tw-animate-css`
- Hand-written local `components/ui` primitives (button, card, badge, input, checkbox, tabs) following the
  standard shadcn copy-paste pattern — no CLI install step required
- No backend: all data lives in `lib/seed-data.ts`, with edits mirrored to `localStorage` after mount only
  (to avoid hydration mismatches)

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
