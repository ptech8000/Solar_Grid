"use client";

import React from "react";
import { Power, Smartphone, Sun } from "lucide-react";
import { BRANDS, formatNaira, SolarSystemSku } from "@/lib/brands";
import { SystemPerformance } from "@/lib/sizing";
import { useSolarStudioStore } from "@/store/useSolarStudioStore";

interface BrandSwitcherProps {
  sku: SolarSystemSku;
  perf: SystemPerformance;
  totalLoadW: number;
}

export function BrandSwitcher({ sku, perf, totalLoadW }: BrandSwitcherProps) {
  const {
    catalog,
    panelCount,
    acOutputOn,
    selectSystemForStudio,
    setPanelCount,
    setAcOutputOn,
    setPhoneAppOpen,
    setOrderDrawerOpen,
  } = useSolarStudioStore();

  const brandSkus = catalog.filter((c) => c.brandId === sku.brandId);

  return (
    <div className="studio-card flex flex-col gap-4 rounded-3xl p-5">
      {/* Compact Brand + Model Selectors */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        <div>
          <label className="mb-1 block text-[11px] font-bold text-stone-500">
            Brand
          </label>
          <select
            value={sku.brandId}
            onChange={(e) => {
              const first = catalog.find((c) => c.brandId === e.target.value);
              if (first) selectSystemForStudio(first.sku);
            }}
            className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-xs font-bold text-stone-900 outline-none focus:border-emerald-700 focus:bg-white"
          >
            {BRANDS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-bold text-stone-500">
            Model
          </label>
          <select
            value={sku.sku}
            onChange={(e) => selectSystemForStudio(e.target.value)}
            className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-xs font-bold text-stone-900 outline-none focus:border-emerald-700 focus:bg-white"
          >
            {brandSkus.map((item) => (
              <option key={item.sku} value={item.sku}>
                {item.modelName} ({formatNaira(item.priceNgn)})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Solar Panel Array Slider */}
      <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-3.5">
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 font-bold text-stone-800">
            <Sun className="h-4 w-4 text-orange-600" />
            Solar Panels
          </span>
          <span className="font-mono font-extrabold text-emerald-800">
            {panelCount} × {sku.includedPanelW}W ({perf.totalSolarW}W)
          </span>
        </div>
        <input
          type="range"
          min={1}
          max={sku.maxPanelCount}
          step={1}
          value={panelCount}
          onChange={(e) => setPanelCount(Number(e.target.value))}
          className="w-full accent-emerald-700"
        />
      </div>

      {/* Compact Hardware Toggles */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setAcOutputOn(!acOutputOn)}
          className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-extrabold transition ${
            acOutputOn
              ? "border-emerald-300 bg-emerald-50 text-emerald-900"
              : "border-stone-200 bg-stone-100 text-stone-500"
          }`}
        >
          <Power className="h-3.5 w-3.5" />
          AC {acOutputOn ? "ON" : "OFF"}
        </button>

        <button
          type="button"
          disabled={!sku.hasMobileApp}
          onClick={() => setPhoneAppOpen(true)}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-white py-2 text-xs font-extrabold text-stone-700 transition hover:border-emerald-700 disabled:opacity-40"
        >
          <Smartphone className="h-3.5 w-3.5" />
          App View
        </button>
      </div>

      {/* Clean 3-Stat Telemetry */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl bg-stone-50 p-3 text-center">
        <div>
          <div className="text-[10px] text-stone-500">Runtime</div>
          <div className="font-mono text-sm font-black text-emerald-700">
            {perf.runtimeHours}h
          </div>
        </div>
        <div>
          <div className="text-[10px] text-stone-500">Charge</div>
          <div className="font-mono text-sm font-black text-orange-600">
            {perf.solarChargeHours}h
          </div>
        </div>
        <div>
          <div className="text-[10px] text-stone-500">Load</div>
          <div className="font-mono text-sm font-black text-stone-900">
            {totalLoadW}W
          </div>
        </div>
      </div>

      {/* Total Price + Order CTA */}
      <div className="flex items-center justify-between border-t border-stone-100 pt-3">
        <div>
          <div className="text-[10px] font-semibold text-stone-500">
            Kit Total
          </div>
          <div className="font-mono text-lg font-black text-emerald-900">
            {formatNaira(perf.totalKitPriceNgn)}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOrderDrawerOpen(true)}
          className="rounded-xl bg-emerald-800 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-emerald-700"
        >
          Quote / Order →
        </button>
      </div>
    </div>
  );
}
