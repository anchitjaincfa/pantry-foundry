import type { Manufacturer, RecipeRequirements } from "./types";

export interface MatchResult {
  manufacturer: Manufacturer;
  passed: boolean;
  reasons: string[]; // "Matched because: ..." lines when passed=true
  blockers: string[]; // "Blocked because: ..." lines when passed=false
  score: number;
}

function label(s: string) {
  return s.replace(/_/g, " ");
}

export function evaluateManufacturer(
  req: RecipeRequirements,
  mfr: Manufacturer
): MatchResult {
  const reasons: string[] = [];
  const blockers: string[] = [];

  // Hard constraint: product type capability
  if (mfr.productTypes.includes(req.productType)) {
    reasons.push(`Matched because: runs ${label(req.productType)} production lines.`);
  } else {
    blockers.push(
      `Blocked because: does not produce ${label(req.productType)} (runs ${mfr.productTypes
        .map(label)
        .join(", ")}).`
    );
  }

  // Hard constraint: packaging format
  if (mfr.packagingFormats.includes(req.packagingFormat)) {
    reasons.push(`Matched because: can fill ${label(req.packagingFormat)} packaging.`);
  } else {
    blockers.push(
      `Blocked because: cannot fill ${label(req.packagingFormat)} packaging (offers ${mfr.packagingFormats
        .map(label)
        .join(", ")}).`
    );
  }

  // Hard constraint: allergen-free requirements
  const missingFree = req.requiredFreeFrom.filter(
    (a) => !mfr.allergenFreeFacility.includes(a)
  );
  if (missingFree.length === 0) {
    if (req.requiredFreeFrom.length > 0) {
      reasons.push(
        `Matched because: facility is dedicated free of ${req.requiredFreeFrom.map(label).join(", ")}.`
      );
    }
  } else {
    blockers.push(
      `Blocked because: facility is not dedicated free of ${missingFree.map(label).join(", ")}.`
    );
  }

  // Hard constraint: required certifications
  const missingCerts = req.minCertifications.filter(
    (c) => !mfr.certifications.some((mc) => mc.toLowerCase().includes(c.toLowerCase()))
  );
  if (missingCerts.length === 0) {
    reasons.push(`Matched because: holds required certification(s) ${req.minCertifications.join(", ")}.`);
  } else {
    blockers.push(`Blocked because: missing required certification(s) ${missingCerts.join(", ")}.`);
  }

  // Hard constraint: organic
  if (req.requiresOrganic && !mfr.organicCertified) {
    blockers.push("Blocked because: opportunity requires organic certification, facility is not organic-certified.");
  } else if (req.requiresOrganic) {
    reasons.push("Matched because: organic-certified facility.");
  }

  // Hard constraint: MOQ compatibility (ranges must overlap)
  const moqOverlap = mfr.moqCasesMin <= req.maxMOQCasesAcceptable && mfr.moqCasesMax >= req.minMOQCases;
  if (moqOverlap) {
    reasons.push(
      `Matched because: MOQ range (${mfr.moqCasesMin.toLocaleString()}–${mfr.moqCasesMax.toLocaleString()} cases) fits the opportunity's ${req.minMOQCases.toLocaleString()}–${req.maxMOQCasesAcceptable.toLocaleString()} case range.`
    );
  } else {
    blockers.push(
      `Blocked because: MOQ range (${mfr.moqCasesMin.toLocaleString()}–${mfr.moqCasesMax.toLocaleString()} cases) does not fit the opportunity's ${req.minMOQCases.toLocaleString()}–${req.maxMOQCasesAcceptable.toLocaleString()} case range.`
    );
  }

  // Soft signal: region match (not a hard blocker, but affects ranking + is surfaced)
  const regionMatch = mfr.region === req.region;
  if (regionMatch) {
    reasons.push(`Matched because: located in preferred region (${req.region}).`);
  }

  const passed = blockers.length === 0;

  // Score only meaningful for passed candidates; ranks tighter MOQ fit + region + cert overlap higher.
  let score = 0;
  if (passed) {
    score += regionMatch ? 20 : 0;
    score += reasons.length * 5;
    const moqMidOpportunity = (req.minMOQCases + req.maxMOQCasesAcceptable) / 2;
    const moqMidMfr = (mfr.moqCasesMin + mfr.moqCasesMax) / 2;
    const moqFitPenalty = Math.abs(moqMidOpportunity - moqMidMfr) / moqMidOpportunity;
    score += Math.max(0, 20 - moqFitPenalty * 20);
    score += mfr.certifications.length * 2;
  }

  return { manufacturer: mfr, passed, reasons, blockers, score };
}

export function evaluateAllManufacturers(
  req: RecipeRequirements,
  manufacturers: Manufacturer[]
) {
  const results = manufacturers.map((m) => evaluateManufacturer(req, m));
  const passed = results.filter((r) => r.passed).sort((a, b) => b.score - a.score);
  const blocked = results.filter((r) => !r.passed);
  return {
    top3: passed.slice(0, 3),
    otherPassed: passed.slice(3),
    blocked,
  };
}
