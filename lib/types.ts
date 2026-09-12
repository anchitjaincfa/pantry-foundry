export type PipelineStage =
  | "submitted"
  | "co_packer_matched"
  | "economics_modeled"
  | "launched";

export const STAGE_LABELS: Record<PipelineStage, string> = {
  submitted: "Submitted",
  co_packer_matched: "Co-Packer Matched",
  economics_modeled: "Economics Modeled",
  launched: "Launched",
};

export const STAGE_ORDER: PipelineStage[] = [
  "submitted",
  "co_packer_matched",
  "economics_modeled",
  "launched",
];

export type ProductType =
  | "shelf_stable_sauce"
  | "baked_goods"
  | "hot_sauce"
  | "snack_food"
  | "jam_preserve"
  | "spice_blend"
  | "beverage"
  | "frozen_meal";

export type PackagingFormat =
  | "glass_jar"
  | "pouch"
  | "bottle"
  | "bag"
  | "box"
  | "can"
  | "tub";

export type Allergen =
  | "milk"
  | "egg"
  | "wheat"
  | "soy"
  | "tree_nut"
  | "peanut"
  | "fish"
  | "shellfish"
  | "sesame";

export interface ReadinessItem {
  id: string;
  label: string;
  detail: string;
  done: boolean;
}

export interface RevenueShareTerms {
  ownershipToHoldco: number; // 0-1, equity/brand ownership retained by Pantry Foundry
  ownerRevenueShare: number; // 0-1, share of CONTRIBUTION PROFIT paid to the recipe owner
  termYears: number;
  summary: string;
}

export interface RecipeRequirements {
  productType: ProductType;
  allergens: Allergen[]; // allergens present in the recipe itself
  requiredFreeFrom: Allergen[]; // allergens the co-packer facility must be dedicated free of
  targetRetailPrice: number;
  packagingFormat: PackagingFormat;
  minCertifications: string[]; // certifications the co-packer must hold
  requiresOrganic: boolean;
  minMOQCases: number; // recipe owner's minimum viable order quantity, in cases
  maxMOQCasesAcceptable: number; // largest MOQ the opportunity can still absorb
  region: string; // preferred manufacturing region
}

export interface EconomicsInputs {
  retailPrice: number;
  wholesaleRealizationPct: number; // % of retail price captured as wholesale/net revenue basis
  projectedAnnualUnits: number;
  manufacturingCogsPerUnit: number;
  fulfillmentFreightPerUnit: number;
  channelFeesPct: number; // % of net revenue
  marketingAllowancePct: number; // % of net revenue
  ownerRevenueSharePct: number; // % of contribution profit paid to recipe owner
}

export interface Opportunity {
  id: string;
  brandName: string;
  ownerName: string;
  tagline: string;
  story: string;
  stage: PipelineStage;
  heroBlocker?: string;
  requirements: RecipeRequirements;
  terms: RevenueShareTerms;
  readiness: ReadinessItem[];
  economics: EconomicsInputs;
  matchedManufacturerId?: string;
}

export interface Manufacturer {
  id: string;
  name: string;
  fictional: true;
  region: string;
  productTypes: ProductType[];
  packagingFormats: PackagingFormat[];
  allergensHandled: Allergen[];
  allergenFreeFacility: Allergen[]; // allergens this facility is dedicated FREE of
  certifications: string[];
  moqCasesMin: number;
  moqCasesMax: number;
  organicCertified: boolean;
  notes: string;
}
