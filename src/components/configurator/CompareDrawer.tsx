"use client";

import React, { useMemo } from "react";
import { Box, FileText, Scale, Trash2, X } from "lucide-react";
import { formatNaira, FORM_FACTOR_LABELS } from "@/lib/brands";
import { openProformaQuotePdf } from "@/lib/quotePdf";
import {
  calculateLoadSummary,
  calculateSystemPerformance,
  CHEMISTRY_META,
  SITE_PRESETS,
} from "@/lib/sizing";
import { useSolarStudioStore } from "@/store/useSolarStudioStore";

export function CompareDrawer() {
  const {
    catalog,
    extraPanelPrices,
    buyer,
    siteType,
    targetHours,
    quantities,
    customLoads,
    compareSkus,
    toggleCompareSku,
    clearCompare,
    compareDrawerOpen,
    setCompareDrawerOpen,
    selectSystemForStudio,
  } = useSolarStudioStore();

  const loadSummary = useMemo(
    () => calculateLoadSummary(quantities, customLoads, targetHours),
    [quantities, customLoads, targetHours]
  );

  const siteLabel =
    SITE_PRESETS.find((s) => s.id === siteType)?.label ?? "Home";

  if (!compareDrawerOpen) return null;

  const items = compareSkus
    .map((id) => catalog.find((c) => c.sku === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map((sku) => ({
      sku,
      perf: calculateSystemPerformance(
        sku,
        sku.includedPanelCount,
        Math.max(loadSummary.totalLoadW, 120),
        extraPanelPrices
      ),
    }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4 backdrop-blur-sm">
      <div className="studio-card flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl">
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-emerald-700" />
            <h3 className="text-base font-black text-stone-900">
              Side-by-Side System Comparison ({items.length}/3)
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={clearCompare}
              className="rounded-lg px-2.5 py-1.5 text-xs font-bold text-stone-500 hover:text-rose-600"
            >
              Clear All
            </button>
            <button
              type="button"
              onClick={() => setCompareDrawerOpen(false)}
              className="rounded-full bg-stone-100 p-1.5 text-stone-600 hover:bg-stone-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-auto p-5">
          {items.length === 0 ? (
            <p className="py-10 text-center text-sm text-stone-500">
              Pin up to 3 solar systems from Step 3 to compare them side-by-side.
            </p>
          ) : (
            <table className="w-full min-w-[600px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-stone-200">
                  <th className="w-40 py-3 pr-3 font-bold text-stone-500">
                    Specification
                  </th>
                  {items.map(({ sku }) => (
                    <th key={sku.sku} className="px-3 py-3 align-top">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span
                            className="mr-1.5 inline-block h-2 w-2 rounded-full"
                            style={{ backgroundColor: sku.brandAccentHex }}
                          />
                          <span className="text-[11px] font-bold uppercase text-stone-400">
                            {sku.brandName}
                          </span>
                          <div className="mt-0.5 text-sm font-black text-stone-900">
                            {sku.modelName}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleCompareSku(sku.sku)}
                          className="text-stone-400 hover:text-rose-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                <tr>
                  <td className="py-3 pr-3 font-semibold text-stone-500">
                    Kit Price
                  </td>
                  {items.map(({ sku, perf }) => (
                    <td
                      key={sku.sku}
                      className="px-3 py-3 font-mono text-sm font-black text-emerald-800"
                    >
                      {formatNaira(perf.totalKitPriceNgn)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-3 font-semibold text-stone-500">
                    Real Runtime
                  </td>
                  {items.map(({ sku, perf }) => (
                    <td
                      key={sku.sku}
                      className="px-3 py-3 font-mono text-sm font-extrabold text-orange-600"
                    >
                      {perf.runtimeHours} hrs @ {loadSummary.totalLoadW}W
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-3 font-semibold text-stone-500">
                    Battery Chemistry
                  </td>
                  {items.map(({ sku }) => {
                    const chem = CHEMISTRY_META[sku.chemistry];
                    return (
                      <td key={sku.sku} className="px-3 py-3 text-stone-800">
                        <div className="font-bold">{chem.label}</div>
                        <div className="text-[11px] text-stone-500">
                          {chem.dodPercent}% Safe DoD · {chem.lifespan}
                        </div>
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="py-3 pr-3 font-semibold text-stone-500">
                    Nominal vs Usable Wh
                  </td>
                  {items.map(({ sku, perf }) => (
                    <td key={sku.sku} className="px-3 py-3 text-stone-800">
                      <span className="font-mono font-bold text-stone-900">
                        {perf.usableWh.toLocaleString()}Wh
                      </span>{" "}
                      <span className="text-stone-500">
                        / {sku.batteryWh.toLocaleString()}Wh nominal
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-3 font-semibold text-stone-500">
                    Inverter &amp; Load %
                  </td>
                  {items.map(({ sku, perf }) => (
                    <td key={sku.sku} className="px-3 py-3 text-stone-800">
                      {sku.inverterKvaLabel} ({sku.voltageSystem}V) ·{" "}
                      <span
                        className={
                          perf.isOverloaded
                            ? "font-bold text-rose-600"
                            : "font-bold text-emerald-700"
                        }
                      >
                        {perf.loadPercent}% load
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-3 font-semibold text-stone-500">
                    Included Solar Array
                  </td>
                  {items.map(({ sku, perf }) => (
                    <td key={sku.sku} className="px-3 py-3 text-stone-800">
                      {sku.includedPanelCount}× {sku.includedPanelW}W (
                      {perf.totalSolarW}W) · {perf.solarChargeHours}h charge
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-3 font-semibold text-stone-500">
                    Form Factor
                  </td>
                  {items.map(({ sku }) => (
                    <td key={sku.sku} className="px-3 py-3 text-stone-600">
                      {FORM_FACTOR_LABELS[sku.formFactor]}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-3 font-semibold text-stone-500">
                    Warranty &amp; App
                  </td>
                  {items.map(({ sku }) => (
                    <td key={sku.sku} className="px-3 py-3 text-stone-600">
                      {sku.warrantyMonths} months ·{" "}
                      {sku.hasMobileApp ? "Mobile App" : "LCD Only"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-4 pr-3 font-semibold text-stone-500">
                    Actions
                  </td>
                  {items.map(({ sku, perf }) => (
                    <td key={sku.sku} className="px-3 py-4">
                      <div className="flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setCompareDrawerOpen(false);
                            selectSystemForStudio(sku.sku);
                          }}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-800 px-3 py-2 text-xs font-extrabold text-white hover:bg-emerald-700"
                        >
                          <Box className="h-3.5 w-3.5" />
                          Open in 3D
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
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-bold text-stone-700 hover:border-emerald-700 hover:text-emerald-800"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          PDF Quote
                        </button>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
