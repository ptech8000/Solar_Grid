import {
  BatteryChemistry,
  DEFAULT_EXTRA_PANEL_PRICES,
  SolarSystemSku,
} from "./brands";

export const DOD_BY_CHEMISTRY: Record<BatteryChemistry, number> = {
  LIFEPO4: 0.85,
  GEL: 0.6,
  TUBULAR: 0.5,
};

export const CHEMISTRY_META: Record<
  BatteryChemistry,
  { label: string; dodPercent: number; cycles: string; lifespan: string; note: string }
> = {
  LIFEPO4: {
    label: "LiFePO4 Lithium",
    dodPercent: 85,
    cycles: "3,500–6,000 cycles",
    lifespan: "8–12 years",
    note: "Deep discharge, fast charging, zero maintenance, lightweight.",
  },
  GEL: {
    label: "Deep-Cycle Gel",
    dodPercent: 60,
    cycles: "800–1,200 cycles",
    lifespan: "3–4 years",
    note: "Sealed & maintenance-free, moderate depth of discharge.",
  },
  TUBULAR: {
    label: "Tubular Lead-Acid",
    dodPercent: 50,
    cycles: "600–1,000 cycles",
    lifespan: "2–4 years",
    note: "Lower upfront cost, but only 50% safe usable capacity + needs distilled water.",
  },
};

export const INVERTER_EFFICIENCY = 0.88;
export const SAFE_LOAD_RATIO = 0.85;
export const SOLAR_EFFICIENCY = 0.8;
export const NG_PEAK_SUN_HOURS = 5.0;

export type SiteType =
  | "flat"
  | "home"
  | "office"
  | "shop"
  | "farm"
  | "event";

export interface SitePreset {
  id: SiteType;
  label: string;
  subtitle: string;
  defaultHours: number;
  defaults: Record<string, number>;
}

export interface ApplianceItem {
  id: string;
  name: string;
  watts: number;
  category: "lighting" | "cooling" | "work" | "kitchen" | "heavy";
  surgeMultiplier?: number; // e.g. 2.0 for compressor/motor
  note?: string;
}

export interface CustomLoadItem {
  id: string;
  name: string;
  watts: number;
  qty: number;
  hasSurge: boolean;
}

export const APPLIANCES: ApplianceItem[] = [
  { id: "led-bulb", name: "LED Bulbs (10W)", watts: 10, category: "lighting" },
  { id: "fan", name: "Standing / Ceiling Fan", watts: 55, category: "cooling" },
  { id: "tv", name: '43"–55" Smart TV', watts: 75, category: "work" },
  { id: "laptop", name: "Laptop & Charger", watts: 65, category: "work" },
  { id: "router", name: "StarLink / 5G Router", watts: 45, category: "work" },
  { id: "pos", name: "POS Terminal & Thermal Printer", watts: 35, category: "work" },
  { id: "phones", name: "Phones & Powerbank Hub", watts: 25, category: "work" },
  { id: "mini-fridge", name: "Table-Top / Mini Fridge", watts: 120, category: "kitchen", surgeMultiplier: 2.0, note: "Compressor surge" },
  { id: "freezer", name: "Deep Freezer (Chest)", watts: 220, category: "kitchen", surgeMultiplier: 2.2, note: "Compressor surge" },
  { id: "blender", name: "Kitchen Blender", watts: 350, category: "kitchen", surgeMultiplier: 1.8, note: "Motor surge" },
  { id: "brooder", name: "Poultry Brooder / Incubator", watts: 250, category: "heavy" },
  { id: "pump", name: "Water Pumping Machine (1HP)", watts: 750, category: "heavy", surgeMultiplier: 2.2, note: "High motor surge" },
  { id: "ac-1hp", name: "1HP Inverter AC", watts: 850, category: "heavy", surgeMultiplier: 1.4, note: "Soft-start inverter AC" },
  { id: "microwave", name: "Microwave Oven", watts: 1100, category: "heavy", surgeMultiplier: 1.2 },
];

export const SITE_PRESETS: SitePreset[] = [
  {
    id: "flat",
    label: "1–2 Bed Flat",
    subtitle: "Fans, TV, StarLink, laptops & lights",
    defaultHours: 6,
    defaults: { "led-bulb": 4, fan: 2, tv: 1, laptop: 1, router: 1, phones: 1 },
  },
  {
    id: "home",
    label: "3+ Bed Home",
    subtitle: "Freezer, Inverter AC, TV, fans & security lights",
    defaultHours: 8,
    defaults: { "led-bulb": 8, fan: 3, tv: 2, laptop: 2, router: 1, freezer: 1, "ac-1hp": 1 },
  },
  {
    id: "office",
    label: "Office / Studio",
    subtitle: "Workstations, StarLink, fans & lights",
    defaultHours: 8,
    defaults: { "led-bulb": 6, fan: 2, laptop: 4, router: 1, phones: 2 },
  },
  {
    id: "shop",
    label: "Shop / POS / Salon",
    subtitle: "POS, display lights, fan, TV & mini-fridge",
    defaultHours: 8,
    defaults: { "led-bulb": 5, fan: 2, pos: 1, tv: 1, "mini-fridge": 1, phones: 1 },
  },
  {
    id: "farm",
    label: "Farm / Poultry",
    subtitle: "Brooders, water pump, security lights & fans",
    defaultHours: 12,
    defaults: { "led-bulb": 8, brooder: 2, pump: 1, fan: 2, phones: 1 },
  },
  {
    id: "event",
    label: "Church / Large Home",
    subtitle: "High-capacity multi-load + AC & freezer",
    defaultHours: 8,
    defaults: { "led-bulb": 12, fan: 4, tv: 2, freezer: 1, "ac-1hp": 2, pump: 1 },
  },
];

export const NIGERIAN_STATES = [
  "Lagos",
  "Abuja (FCT)",
  "Rivers",
  "Ogun",
  "Oyo",
  "Kano",
  "Kaduna",
  "Enugu",
  "Anambra",
  "Delta",
  "Edo",
  "Abia",
  "Akwa Ibom",
  "Cross River",
  "Ondo",
  "Osun",
  "Ekiti",
  "Kwara",
  "Imo",
  "Plateau",
  "Benue",
  "Borno",
  "Adamawa",
  "Bauchi",
  "Bayelsa",
  "Ebonyi",
  "Gombe",
  "Jigawa",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Nasarawa",
  "Niger",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
];

export interface LoadSummary {
  totalLoadW: number;
  peakSurgeW: number;
  dailyEnergyWh: number;
  recommendedInverterW: number;
  hasHeavySurgeLoads: boolean;
  needsCustomCommercialQuote: boolean;
  itemCount: number;
}

export function calculateLoadSummary(
  quantities: Record<string, number>,
  customLoads: CustomLoadItem[],
  targetHours: number
): LoadSummary {
  let totalLoadW = 0;
  let maxSingleSurgeDelta = 0;
  let hasHeavySurgeLoads = false;
  let itemCount = 0;

  for (const item of APPLIANCES) {
    const qty = quantities[item.id] ?? 0;
    if (qty > 0) {
      itemCount += qty;
      totalLoadW += item.watts * qty;
      if (item.surgeMultiplier && item.surgeMultiplier > 1) {
        hasHeavySurgeLoads = true;
        const delta = item.watts * (item.surgeMultiplier - 1);
        if (delta > maxSingleSurgeDelta) maxSingleSurgeDelta = delta;
      }
    }
  }

  for (const custom of customLoads) {
    if (custom.qty > 0 && custom.watts > 0) {
      itemCount += custom.qty;
      totalLoadW += custom.watts * custom.qty;
      if (custom.hasSurge) {
        hasHeavySurgeLoads = true;
        const delta = custom.watts * 0.8;
        if (delta > maxSingleSurgeDelta) maxSingleSurgeDelta = delta;
      }
    }
  }

  const peakSurgeW = Math.round(totalLoadW + maxSingleSurgeDelta);
  const dailyEnergyWh = Math.round(totalLoadW * targetHours);
  const recommendedInverterW = Math.ceil(totalLoadW / SAFE_LOAD_RATIO);
  const needsCustomCommercialQuote = totalLoadW > 4250;

  return {
    totalLoadW,
    peakSurgeW,
    dailyEnergyWh,
    recommendedInverterW,
    hasHeavySurgeLoads,
    needsCustomCommercialQuote,
    itemCount,
  };
}

export interface SystemPerformance {
  usableWh: number;
  runtimeHours: number;
  loadPercent: number;
  isOverloaded: boolean;
  totalSolarW: number;
  solarChargeHours: number;
  dailySolarYieldWh: number;
  extraPanelCount: number;
  extraPanelsCostNgn: number;
  totalKitPriceNgn: number;
}

export function calculateSystemPerformance(
  sku: SolarSystemSku,
  totalPanelCount: number,
  totalLoadW: number,
  extraPanelPrices: Record<number, number> = DEFAULT_EXTRA_PANEL_PRICES
): SystemPerformance {
  const dod = DOD_BY_CHEMISTRY[sku.chemistry];
  const usableWh = Math.round(sku.batteryWh * dod * INVERTER_EFFICIENCY);
  const runtimeHours = totalLoadW > 0 ? +(usableWh / totalLoadW).toFixed(1) : 0;
  const loadPercent =
    sku.inverterW > 0 ? Math.round((totalLoadW / sku.inverterW) * 100) : 0;
  const isOverloaded = totalLoadW > sku.inverterW * SAFE_LOAD_RATIO;
  const effectivePanels = Math.max(1, Math.min(sku.maxPanelCount, totalPanelCount));
  const totalSolarW = sku.includedPanelW * effectivePanels;
  const solarChargeHours =
    totalSolarW > 0
      ? +(sku.batteryWh / (totalSolarW * SOLAR_EFFICIENCY)).toFixed(1)
      : 0;
  const dailySolarYieldWh = Math.round(
    totalSolarW * SOLAR_EFFICIENCY * NG_PEAK_SUN_HOURS
  );

  const extraPanelCount = Math.max(0, effectivePanels - sku.includedPanelCount);
  const unitPanelPrice =
    extraPanelPrices[sku.includedPanelW] ??
    DEFAULT_EXTRA_PANEL_PRICES[sku.includedPanelW] ??
    95000;
  const extraPanelsCostNgn = extraPanelCount * unitPanelPrice;
  const totalKitPriceNgn = sku.priceNgn + extraPanelsCostNgn;

  return {
    usableWh,
    runtimeHours,
    loadPercent,
    isOverloaded,
    totalSolarW,
    solarChargeHours,
    dailySolarYieldWh,
    extraPanelCount,
    extraPanelsCostNgn,
    totalKitPriceNgn,
  };
}

export type MatchBadgeId =
  | "BEST_OVERALL"
  | "BEST_VALUE_LOCAL"
  | "BEST_BUDGET"
  | "BEST_HEAVY_DUTY";

export interface MatchBadgeMeta {
  id: MatchBadgeId;
  label: string;
  description: string;
}

export const MATCH_BADGE_META: Record<MatchBadgeId, MatchBadgeMeta> = {
  BEST_OVERALL: {
    id: "BEST_OVERALL",
    label: "Best Overall Match",
    description: "Optimal runtime, LiFePO4 longevity & price balance",
  },
  BEST_VALUE_LOCAL: {
    id: "BEST_VALUE_LOCAL",
    label: "Best Value · Local Pick",
    description: "Unbeatable Naira-per-Wh with direct Nigerian warranty",
  },
  BEST_BUDGET: {
    id: "BEST_BUDGET",
    label: "Best Budget Option",
    description: "Lowest upfront Naira cost that safely powers your load",
  },
  BEST_HEAVY_DUTY: {
    id: "BEST_HEAVY_DUTY",
    label: "Best Heavy-Duty / Expansion",
    description: "Highest headroom & fastest solar recharge for growth",
  },
};

export interface RankedSystemMatch {
  sku: SolarSystemSku;
  perf: SystemPerformance;
  score: number;
  badges: MatchBadgeId[];
  meetsTargetHours: boolean;
}

export function rankSystems(
  catalog: SolarSystemSku[],
  totalLoadW: number,
  targetHours: number,
  extraPanelPrices: Record<number, number> = DEFAULT_EXTRA_PANEL_PRICES
): RankedSystemMatch[] {
  const effectiveLoad = Math.max(totalLoadW, 120);

  const scored: RankedSystemMatch[] = catalog.map((sku) => {
    const perf = calculateSystemPerformance(
      sku,
      sku.includedPanelCount,
      effectiveLoad,
      extraPanelPrices
    );
    const meetsTargetHours = perf.runtimeHours >= targetHours * 0.85;

    let score = 50;
    if (!perf.isOverloaded) {
      score += 35;
    } else {
      score -= 60;
    }

    // Runtime proximity reward
    const runtimeRatio = perf.runtimeHours / Math.max(targetHours, 1);
    if (runtimeRatio >= 0.9 && runtimeRatio <= 1.8) {
      score += 24;
    } else if (runtimeRatio > 1.8) {
      score += 14;
    } else {
      score += Math.max(0, runtimeRatio * 20);
    }

    // Chemistry bonus
    if (sku.chemistry === "LIFEPO4") score += 16;
    else if (sku.chemistry === "GEL") score += 5;

    // Local P-TECH bonus when load fits cleanly
    if (sku.isFeaturedLocal && !perf.isOverloaded) {
      score += 10;
    }

    // Price efficiency (usableWh per ₦100k)
    const whPer100k = perf.usableWh / (sku.priceNgn / 100000);
    score += Math.min(18, whPer100k / 25);

    // Penalize massive oversizing for small loads
    if (sku.inverterW > effectiveLoad * 4.5) {
      score -= 12;
    }

    // Stock penalty
    if (!sku.inStock) score -= 25;

    return {
      sku,
      perf,
      score: Math.round(score * 10) / 10,
      badges: [],
      meetsTargetHours,
    };
  });

  const safeMatches = scored.filter((m) => !m.perf.isOverloaded && m.sku.inStock);
  const pool = safeMatches.length > 0 ? safeMatches : scored;

  // 1. Best Value / Local Pick (Prioritize P-TECH AgbaraBox whenever load <= 850W)
  let bestValueLocal: RankedSystemMatch | undefined;
  if (effectiveLoad <= 850) {
    const ptechCandidates = pool
      .filter((m) => m.sku.brandId === "ptech-agbarabox" && !m.perf.isOverloaded)
      .sort((a, b) => {
        const aMeets = a.perf.runtimeHours >= targetHours * 0.75 ? 1 : 0;
        const bMeets = b.perf.runtimeHours >= targetHours * 0.75 ? 1 : 0;
        if (aMeets !== bMeets) return bMeets - aMeets;
        return b.score - a.score;
      });
    bestValueLocal = ptechCandidates[0];
  }
  if (!bestValueLocal) {
    bestValueLocal = [...pool].sort(
      (a, b) =>
        b.perf.usableWh / b.sku.priceNgn - a.perf.usableWh / a.sku.priceNgn
    )[0];
  }
  if (bestValueLocal) bestValueLocal.badges.push("BEST_VALUE_LOCAL");

  // 2. Best Overall Match
  const bestOverall = [...pool].sort((a, b) => b.score - a.score)[0];
  if (bestOverall && !bestOverall.badges.includes("BEST_OVERALL")) {
    bestOverall.badges.push("BEST_OVERALL");
  }

  // 3. Best Budget Option (lowest upfront price that safely handles load)
  const bestBudget = [...pool].sort(
    (a, b) => a.sku.priceNgn - b.sku.priceNgn
  )[0];
  if (bestBudget) bestBudget.badges.push("BEST_BUDGET");

  // 4. Best Heavy-Duty / Expansion Pick
  const bestHeavyDuty = [...pool].sort((a, b) => {
    const aCap =
      a.sku.inverterW * 0.5 +
      a.perf.usableWh * 0.35 +
      a.sku.maxPanelCount * a.sku.includedPanelW * 0.25;
    const bCap =
      b.sku.inverterW * 0.5 +
      b.perf.usableWh * 0.35 +
      b.sku.maxPanelCount * b.sku.includedPanelW * 0.25;
    return bCap - aCap;
  })[0];
  if (bestHeavyDuty) bestHeavyDuty.badges.push("BEST_HEAVY_DUTY");

  // Sort final list: badged & safe first, then by score
  return scored.sort((a, b) => {
    if (a.perf.isOverloaded !== b.perf.isOverloaded) {
      return a.perf.isOverloaded ? 1 : -1;
    }
    if (a.badges.length !== b.badges.length) {
      return b.badges.length - a.badges.length;
    }
    return b.score - a.score;
  });
}

export interface GenPaybackResult {
  dailyFuelLiters: number;
  monthlyFuelCostNgn: number;
  monthlyMaintenanceNgn: number;
  monthlyGenTotalNgn: number;
  paybackMonths: number;
  threeYearSavingsNgn: number;
}

export function calculateGenPayback(
  systemPriceNgn: number,
  totalLoadW: number,
  targetHours: number,
  petrolPricePerLiter = 1050
): GenPaybackResult {
  // Typical Nigerian petrol generator consumption:
  // ~0.7L/hr for "I Better Pass My Neighbour" (<700W), ~1.2L/hr for 2.5kVA, ~2.0L/hr for 5kVA+
  const litersPerHour =
    totalLoadW <= 700 ? 0.7 : totalLoadW <= 1800 ? 1.25 : 2.1;
  const dailyFuelLiters = +(litersPerHour * Math.max(targetHours, 4)).toFixed(1);
  const monthlyFuelCostNgn = Math.round(dailyFuelLiters * petrolPricePerLiter * 30);
  const monthlyMaintenanceNgn = totalLoadW <= 700 ? 12000 : 25000;
  const monthlyGenTotalNgn = monthlyFuelCostNgn + monthlyMaintenanceNgn;
  const paybackMonths =
    monthlyGenTotalNgn > 0
      ? +(systemPriceNgn / monthlyGenTotalNgn).toFixed(1)
      : 0;
  const threeYearSavingsNgn = Math.round(
    monthlyGenTotalNgn * 36 - systemPriceNgn
  );

  return {
    dailyFuelLiters,
    monthlyFuelCostNgn,
    monthlyMaintenanceNgn,
    monthlyGenTotalNgn,
    paybackMonths,
    threeYearSavingsNgn,
  };
}
