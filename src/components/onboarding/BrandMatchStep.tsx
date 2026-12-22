"use client";

import React, { useMemo, useState } from "react";
import {
  Award,
  BatteryCharging,
  Box,
  FileText,
  Fuel,
  MessageCircle,
  Scale,
  Sun,
} from "lucide-react";
import { BRANDS, formatNaira } from "@/lib/brands";
import { openProformaQuotePdf } from "@/lib/quotePdf";
import {
  calculateGenPayback,
  calculateLoadSummary,
  CHEMISTRY_META,
  MATCH_BADGE_META,
  rankSystems,
  SITE_PRESETS,
} from "@/lib/sizing";
import {
  buildCustomCommercialWhatsAppUrl,
  buildWhatsAppOrderUrl,
} from "@/lib/whatsapp";
import { useSolarStudioStore } from "@/store/useSolarStudioStore";

export function BrandMatchStep() {
  const {
    catalog,
    extraPanelPrices,
    buyer,
    siteType,
    targetHours,
    quantities,
    customLoads,
    brandFilter,
    setBrandFilter,
    compareSkus,
    toggleCompareSku,
    setCompareDrawerOpen,
    petrolPriceNgn,
    setPetrolPriceNgn,
    selectSystemForStudio,
  } = useSolarStudioStore();

  const [showOverloaded, setShowOverloaded] = useState(false);
  const [openTool, setOpenTool] = useState<"none" | "payback" | "chem">("none");

  const siteLabel =
    SITE_PRESETS.find((s) => s.id === siteType)?.label ?? "Home";

  const loadSummary = useMemo(
    () => calculateLoadSummary(quantities, customLoads, targetHours),
    [quantities, customLoads, targetHours]
  );

  const ranked = useMemo(
    () =>
      rankSystems(
        catalog,
        loadSummary.totalLoadW,
        targetHours,
        extraPanelPrices
      ),
    [catalog, loadSummary.totalLoadW, targetHours, extraPanelPrices]
  );

  const filtered = useMemo(() => {
    return ranked.filter((m) => {
      if (brandFilter !== "all" && m.sku.brandId !== brandFilter) return false;
      if (!showOverloaded && m.perf.isOverloaded) return false;
      return true;
    });
  }, [ranked, brandFilter, showOverloaded]);

  const topMatch = ranked.find((r) => !r.perf.isOverloaded) ?? ranked[0];
  const payback = useMemo(
    () =>
      topMatch
        ? calculateGenPayback(
            topMatch.perf.totalKitPriceNgn,
            Math.max(loadSummary.totalLoadW, 150),
            targetHours,
            petrolPriceNgn
          )
        : null,
    [topMatch, loadSummary.totalLoadW, targetHours, petrolPriceNgn]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 pb-24">
      {/* Compact Toolbar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm font-extrabold text-stone-900">
          {filtered.length} Matches{" "}
          <span className="font-normal text-stone-500">
            for {loadSummary.totalLoadW}W · {targetHours}h ({siteLabel})
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setOpenTool(openTool === "payback" ? "none" : "payback")
            }
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
              openTool === "payback"
                ? "border-orange-500 bg-orange-600 text-white"
                : "border-stone-200 bg-white text-stone-700 hover:border-orange-400"
            }`}
          >
            <Fuel className="h-3.5 w-3.5" />
            Gen Payback
          </button>

          <button
            type="button"
            onClick={() => setOpenTool(openTool === "chem" ? "none" : "chem")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
              openTool === "chem"
                ? "border-emerald-700 bg-emerald-800 text-white"
                : "border-stone-200 bg-white text-stone-700 hover:border-emerald-600"
            }`}
          >
            <BatteryCharging className="h-3.5 w-3.5" />
            LiFePO4 vs Tubular
          </button>

          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-600">
            <input
              type="checkbox"
              checked={showOverloaded}
              onChange={(e) => setShowOverloaded(e.target.checked)}
              className="accent-emerald-700"
            />
            Undersized
          </label>
        </div>
      </div>

      {/* On-Demand Tool Drawer (Hidden by Default for Clean Look) */}
      {openTool === "payback" && payback && (
        <div className="studio-card mb-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-stone-700">
              Petrol {formatNaira(petrolPriceNgn)}/L
            </span>
            <input
              type="range"
              min={850}
              max={1400}
              step={50}
              value={petrolPriceNgn}
              onChange={(e) => setPetrolPriceNgn(Number(e.target.value))}
              className="w-24 accent-orange-600"
            />
          </div>
          <div className="flex flex-wrap gap-5 font-mono">
            <span>
              Gen/Mo:{" "}
              <strong className="text-rose-700">
                {formatNaira(payback.monthlyGenTotalNgn)}
              </strong>
            </span>
            <span>
              Payback:{" "}
              <strong className="text-orange-700">
                {payback.paybackMonths} mos
              </strong>
            </span>
            <span>
              3-Yr Savings:{" "}
              <strong className="text-emerald-800">
                {payback.threeYearSavingsNgn > 0
                  ? formatNaira(payback.threeYearSavingsNgn)
                  : "—"}
              </strong>
            </span>
          </div>
        </div>
      )}

      {openTool === "chem" && (
        <div className="studio-card mb-4 grid gap-3 rounded-2xl p-4 text-xs sm:grid-cols-2">
          <div>
            <strong className="text-emerald-900">LiFePO4 Lithium (85% DoD):</strong>{" "}
            <span className="text-stone-600">
              8–12 yr lifespan, deep discharge, zero maintenance. 1.5kWh gives ~1,122Wh usable.
            </span>
          </div>
          <div>
            <strong className="text-stone-800">Tubular Lead-Acid (50% DoD):</strong>{" "}
            <span className="text-stone-600">
              2–4 yr lifespan, needs distilled water. Heavy 2.64kWh (220Ah) gives ~1,162Wh usable.
            </span>
          </div>
        </div>
      )}

      {/* Custom 5kVA+ Commercial Banner */}
      {loadSummary.needsCustomCommercialQuote && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-orange-300 bg-orange-50 px-4 py-3 text-xs">
          <span className="font-bold text-orange-950">
            Load ({loadSummary.totalLoadW}W) needs a custom 8kVA–20kVA system.
          </span>
          <a
            href={buildCustomCommercialWhatsAppUrl({
              buyer,
              totalLoadW: loadSummary.totalLoadW,
              targetHours,
              siteLabel,
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-emerald-800 px-3.5 py-2 font-extrabold text-white hover:bg-emerald-700"
          >
            Request Custom Quote
          </a>
        </div>
      )}

      {/* Single-Line Brand Filter Bar */}
      <div className="mb-5 flex items-center gap-1.5 overflow-x-auto pb-1.5">
        <button
          type="button"
          onClick={() => setBrandFilter("all")}
          className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
            brandFilter === "all"
              ? "bg-emerald-800 text-white"
              : "border border-stone-200 bg-white text-stone-700"
          }`}
        >
          All
        </button>
        {BRANDS.map((b) => {
          const active = brandFilter === b.id;
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => setBrandFilter(b.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                active
                  ? "bg-stone-900 text-white"
                  : "border border-stone-200 bg-white text-stone-700 hover:border-stone-300"
              }`}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: b.accentHex }}
              />
              {b.shortName}
            </button>
          );
        })}
      </div>

      {/* Clean, Lean Match Cards */}
      {filtered.length === 0 ? (
        <div className="studio-card rounded-2xl p-8 text-center text-sm text-stone-500">
          No systems in this brand safely handle {loadSummary.totalLoadW}W.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((match) => {
            const { sku, perf, badges } = match;
            const isCompared = compareSkus.includes(sku.sku);
            const chem = CHEMISTRY_META[sku.chemistry];
            const topBadge = badges[0];

            return (
              <div
                key={sku.sku}
                className={`flex flex-col justify-between overflow-hidden rounded-2xl transition ${
                  topBadge ? "studio-card-featured" : "studio-card"
                } ${perf.isOverloaded ? "opacity-75" : ""}`}
              >
                <div
                  className="h-1 w-full"
                  style={{ backgroundColor: sku.brandAccentHex }}
                />

                <div className="flex flex-1 flex-col p-4">
                  {/* Top Row: Brand/Model + Price */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400">
                          {sku.brandName}
                        </span>
                        {topBadge && (
                          <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-800 px-2 py-0.5 text-[9px] font-extrabold text-white">
                            <Award className="h-2.5 w-2.5" />
                            {MATCH_BADGE_META[topBadge].label}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-0.5 truncate text-base font-black text-stone-900">
                        {sku.modelName}
                      </h3>
                      <div className="mt-0.5 text-[11px] font-medium text-stone-500">
                        {sku.inverterKvaLabel} · {sku.batteryLabel} ({chem.dodPercent}% DoD)
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-mono text-base font-black text-emerald-800">
                        {formatNaira(perf.totalKitPriceNgn)}
                      </div>
                      <div className="text-[10px] text-stone-400">
                        {sku.includedPanelCount}×{sku.includedPanelW}W
                      </div>
                    </div>
                  </div>

                  {/* Compact 3-Stat Strip */}
                  <div className="mt-3.5 grid grid-cols-3 gap-2 rounded-xl bg-stone-50 px-2 py-2.5 text-center">
                    <div>
                      <div className="text-[10px] text-stone-500">Runtime</div>
                      <div
                        className={`font-mono text-sm font-black ${
                          perf.runtimeHours >= targetHours
                            ? "text-emerald-700"
                            : "text-orange-600"
                        }`}
                      >
                        {perf.runtimeHours}h
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-stone-500">Load</div>
                      <div
                        className={`font-mono text-sm font-black ${
                          perf.isOverloaded ? "text-rose-600" : "text-stone-900"
                        }`}
                      >
                        {perf.loadPercent}%
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-stone-500">Solar</div>
                      <div className="flex items-center justify-center gap-0.5 font-mono text-sm font-black text-orange-600">
                        <Sun className="h-3 w-3" />
                        {perf.solarChargeHours}h
                      </div>
                    </div>
                  </div>

                  {/* Clean Actions */}
                  <div className="mt-3.5 space-y-2">
                    <button
                      type="button"
                      onClick={() => selectSystemForStudio(sku.sku)}
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-800 px-3 py-2 text-xs font-extrabold text-white transition hover:bg-emerald-700"
                    >
                      <Box className="h-3.5 w-3.5" />
                      3D Showroom →
                    </button>

                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleCompareSku(sku.sku)}
                        className={`inline-flex items-center justify-center gap-1 rounded-lg border py-1.5 text-[11px] font-bold ${
                          isCompared
                            ? "border-emerald-700 bg-emerald-50 text-emerald-900"
                            : "border-stone-200 bg-white text-stone-600"
                        }`}
                      >
                        <Scale className="h-3 w-3" />
                        {isCompared ? "Pinned" : "Compare"}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          openProformaQuotePdf({
                            buyer,
                            sku,
                            panelCount: sku.includedPanelCount,
                            perf,
                            totalLoadW: loadSummary.totalLoadW,
                            targetHours,
                            siteLabel,
                          })
                        }
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-stone-200 bg-white py-1.5 text-[11px] font-bold text-stone-700 hover:border-emerald-700"
                      >
                        <FileText className="h-3 w-3" />
                        PDF
                      </button>

                      <a
                        href={buildWhatsAppOrderUrl({
                          buyer,
                          sku,
                          panelCount: sku.includedPanelCount,
                          perf,
                          totalLoadW: loadSummary.totalLoadW,
                          targetHours,
                          siteLabel,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-orange-200 bg-orange-50 py-1.5 text-[11px] font-bold text-orange-700 hover:bg-orange-600 hover:text-white"
                      >
                        <MessageCircle className="h-3 w-3" />
                        Order
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Floating Compare Bar */}
      {compareSkus.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-emerald-200 bg-white/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
            <span className="text-xs font-bold text-stone-700">
              <strong className="text-emerald-800">{compareSkus.length}/3</strong> pinned
            </span>
            <button
              type="button"
              onClick={() => setCompareDrawerOpen(true)}
              className="rounded-xl bg-emerald-800 px-4 py-2 text-xs font-extrabold text-white hover:bg-emerald-700"
            >
              Compare Side-by-Side →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
