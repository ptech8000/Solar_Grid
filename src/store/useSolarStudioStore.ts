"use client";

import { create } from "zustand";
import {
  BASE_CATALOG,
  BrandId,
  DEFAULT_EXTRA_PANEL_PRICES,
  SolarSystemSku,
} from "@/lib/brands";
import { CustomLoadItem, SITE_PRESETS, SiteType } from "@/lib/sizing";
import { BuyerProfile } from "@/lib/whatsapp";

export type FunnelStep = 1 | 2 | 3 | 4;

interface SolarStudioState {
  // Navigation
  step: FunnelStep;
  setStep: (step: FunnelStep) => void;

  // Catalog (hydrated from /api/catalog)
  catalog: SolarSystemSku[];
  extraPanelPrices: Record<number, number>;
  catalogLoaded: boolean;
  fetchCatalog: () => Promise<void>;

  // Step 1: Buyer Profile & Lead
  buyer: BuyerProfile;
  leadId: string | null;
  setBuyer: (patch: Partial<BuyerProfile>) => void;
  setLeadId: (id: string | null) => void;

  // Step 2: Site, Target Hours & Appliances
  siteType: SiteType;
  targetHours: number;
  quantities: Record<string, number>;
  customLoads: CustomLoadItem[];
  selectSitePreset: (site: SiteType) => void;
  setTargetHours: (hours: number) => void;
  setApplianceQty: (id: string, qty: number) => void;
  addCustomLoad: (item: Omit<CustomLoadItem, "id">) => void;
  removeCustomLoad: (id: string) => void;

  // Step 3: Filtering & Comparison
  brandFilter: BrandId | "all";
  setBrandFilter: (brand: BrandId | "all") => void;
  compareSkus: string[];
  toggleCompareSku: (sku: string) => void;
  clearCompare: () => void;
  compareDrawerOpen: boolean;
  setCompareDrawerOpen: (open: boolean) => void;
  petrolPriceNgn: number;
  setPetrolPriceNgn: (price: number) => void;

  // Step 4: 3D Studio & Customization
  activeSku: string;
  panelCount: number;
  acOutputOn: boolean;
  autoRotate: boolean;
  lite2DMode: boolean;
  showHotspots: boolean;
  phoneAppOpen: boolean;
  orderDrawerOpen: boolean;
  selectSystemForStudio: (sku: string, customPanels?: number) => void;
  setPanelCount: (count: number) => void;
  setAcOutputOn: (on: boolean) => void;
  setAutoRotate: (rotate: boolean) => void;
  setLite2DMode: (lite: boolean) => void;
  setShowHotspots: (show: boolean) => void;
  setPhoneAppOpen: (open: boolean) => void;
  setOrderDrawerOpen: (open: boolean) => void;
}

const initialPreset = SITE_PRESETS[0]; // 1-2 Bed Flat

export const useSolarStudioStore = create<SolarStudioState>((set, get) => ({
  step: 1,
  setStep: (step) => set({ step }),

  catalog: BASE_CATALOG,
  extraPanelPrices: { ...DEFAULT_EXTRA_PANEL_PRICES },
  catalogLoaded: false,
  fetchCatalog: async () => {
    try {
      const res = await fetch("/api/catalog", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.catalog)) {
        set({
          catalog: data.catalog,
          extraPanelPrices: data.extraPanelPrices ?? DEFAULT_EXTRA_PANEL_PRICES,
          catalogLoaded: true,
        });
      }
    } catch {
      set({ catalogLoaded: true });
    }
  },

  buyer: {
    fullName: "",
    email: "",
    phone: "",
    state: "Lagos",
    buyerType: "Home",
  },
  leadId: null,
  setBuyer: (patch) =>
    set((s) => ({ buyer: { ...s.buyer, ...patch } })),
  setLeadId: (id) => set({ leadId: id }),

  siteType: initialPreset.id,
  targetHours: initialPreset.defaultHours,
  quantities: { ...initialPreset.defaults },
  customLoads: [],
  selectSitePreset: (site) => {
    const preset = SITE_PRESETS.find((p) => p.id === site) ?? SITE_PRESETS[0];
    set({
      siteType: preset.id,
      targetHours: preset.defaultHours,
      quantities: { ...preset.defaults },
    });
  },
  setTargetHours: (hours) => set({ targetHours: hours }),
  setApplianceQty: (id, qty) =>
    set((s) => ({
      quantities: {
        ...s.quantities,
        [id]: Math.max(0, Math.min(20, qty)),
      },
    })),
  addCustomLoad: (item) =>
    set((s) => ({
      customLoads: [
        ...s.customLoads,
        {
          ...item,
          id: `custom_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        },
      ],
    })),
  removeCustomLoad: (id) =>
    set((s) => ({
      customLoads: s.customLoads.filter((c) => c.id !== id),
    })),

  brandFilter: "all",
  setBrandFilter: (brandFilter) => set({ brandFilter }),
  compareSkus: [],
  toggleCompareSku: (sku) =>
    set((s) => {
      if (s.compareSkus.includes(sku)) {
        return { compareSkus: s.compareSkus.filter((id) => id !== sku) };
      }
      if (s.compareSkus.length >= 3) {
        return { compareSkus: [...s.compareSkus.slice(1), sku] };
      }
      return { compareSkus: [...s.compareSkus, sku] };
    }),
  clearCompare: () => set({ compareSkus: [] }),
  compareDrawerOpen: false,
  setCompareDrawerOpen: (compareDrawerOpen) => set({ compareDrawerOpen }),
  petrolPriceNgn: 1050,
  setPetrolPriceNgn: (petrolPriceNgn) => set({ petrolPriceNgn }),

  activeSku: "PTECH-1000W-1500WH",
  panelCount: 2,
  acOutputOn: true,
  autoRotate: true,
  lite2DMode: false,
  showHotspots: true,
  phoneAppOpen: false,
  orderDrawerOpen: false,
  selectSystemForStudio: (sku, customPanels) => {
    const found = get().catalog.find((item) => item.sku === sku);
    const defaultPanels = found ? found.includedPanelCount : 2;
    const clampedPanels = found
      ? Math.max(1, Math.min(found.maxPanelCount, customPanels ?? defaultPanels))
      : customPanels ?? 2;
    set({
      activeSku: sku,
      panelCount: clampedPanels,
      step: 4,
    });
  },
  setPanelCount: (panelCount) => set({ panelCount }),
  setAcOutputOn: (acOutputOn) => set({ acOutputOn }),
  setAutoRotate: (autoRotate) => set({ autoRotate }),
  setLite2DMode: (lite2DMode) => set({ lite2DMode }),
  setShowHotspots: (showHotspots) => set({ showHotspots }),
  setPhoneAppOpen: (phoneAppOpen) => set({ phoneAppOpen }),
  setOrderDrawerOpen: (orderDrawerOpen) => set({ orderDrawerOpen }),
}));
