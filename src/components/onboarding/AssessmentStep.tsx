"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Minus,
  Plus,
  PlusCircle,
  Trash2,
  Zap,
} from "lucide-react";
import {
  APPLIANCES,
  calculateLoadSummary,
  SITE_PRESETS,
} from "@/lib/sizing";
import { BRANDS } from "@/lib/brands";
import { useSolarStudioStore } from "@/store/useSolarStudioStore";

const TARGET_HOURS = [4, 6, 8, 12];

export function AssessmentStep() {
  const {
    siteType,
    targetHours,
    quantities,
    customLoads,
    leadId,
    selectSitePreset,
    setTargetHours,
    setApplianceQty,
    addCustomLoad,
    removeCustomLoad,
    setStep,
  } = useSolarStudioStore();

  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customName, setCustomName] = useState("");
  const [customWatts, setCustomWatts] = useState("");
  const [customQty, setCustomQty] = useState("1");
  const [customSurge, setCustomSurge] = useState(false);

  const summary = useMemo(
    () => calculateLoadSummary(quantities, customLoads, targetHours),
    [quantities, customLoads, targetHours]
  );

  function handleAddCustom(e: React.FormEvent) {
    e.preventDefault();
    const wattsNum = Number(customWatts);
    const qtyNum = Math.max(1, Number(customQty) || 1);
    if (!customName.trim() || Number.isNaN(wattsNum) || wattsNum <= 0) return;

    addCustomLoad({
      name: customName.trim(),
      watts: Math.round(wattsNum),
      qty: qtyNum,
      hasSurge: customSurge,
    });
    setCustomName("");
    setCustomWatts("");
    setCustomQty("1");
    setCustomSurge(false);
  }

  async function handleProceedToMatches() {
    if (leadId) {
      fetch("/api/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: leadId,
          siteType,
          totalLoadW: summary.totalLoadW,
          targetHours,
        }),
      }).catch(() => {});
    }
    setStep(3);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 pb-24">
      {/* Compact Top Controls: Site Preset + Backup Hours */}
      <div className="studio-card mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {SITE_PRESETS.map((preset) => {
            const active = siteType === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => selectSitePreset(preset.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? "bg-emerald-800 text-white"
                    : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-bold text-stone-500">Backup:</span>
          {TARGET_HOURS.map((hrs) => {
            const active = targetHours === hrs;
            return (
              <button
                key={hrs}
                type="button"
                onClick={() => setTargetHours(hrs)}
                className={`rounded-full px-2.5 py-1 text-xs font-extrabold transition ${
                  active
                    ? "bg-orange-600 text-white"
                    : "border border-stone-200 bg-white text-stone-700 hover:border-stone-300"
                }`}
              >
                {hrs}h{hrs === 12 ? "+" : ""}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Appliance Grid */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {APPLIANCES.map((item) => {
          const qty = quantities[item.id] ?? 0;
          const active = qty > 0;
          return (
            <div
              key={item.id}
              className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 transition ${
                active
                  ? "border-emerald-600/60 bg-emerald-50/40"
                  : "border-stone-200 bg-white"
              }`}
            >
              <div className="min-w-0 pr-2">
                <div className="truncate text-xs font-bold text-stone-900">
                  {item.name}
                </div>
                <div className="font-mono text-[11px] font-semibold text-emerald-800">
                  {item.watts}W
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label={`Decrease ${item.name}`}
                  onClick={() => setApplianceQty(item.id, qty - 1)}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600 hover:border-emerald-700"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-5 text-center font-mono text-xs font-extrabold text-stone-900">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label={`Increase ${item.name}`}
                  onClick={() => setApplianceQty(item.id, qty + 1)}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600 hover:border-emerald-700"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Collapsible Custom Load Section */}
      <div className="mt-4">
        <button
          type="button"
          onClick={() => setShowCustomForm(!showCustomForm)}
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800 hover:text-orange-600"
        >
          <PlusCircle className="h-4 w-4" />
          {showCustomForm ? "Hide Custom Load" : "Add Custom Appliance"}
        </button>

        {showCustomForm && (
          <form
            onSubmit={handleAddCustom}
            className="studio-card mt-2.5 grid gap-2.5 rounded-2xl p-4 sm:grid-cols-12 sm:items-end"
          >
            <input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder="Equipment name (e.g. Clipper, DVR)"
              className="rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-xs text-stone-900 outline-none focus:border-emerald-700 focus:bg-white sm:col-span-5"
            />
            <input
              type="number"
              min={5}
              max={10000}
              value={customWatts}
              onChange={(e) => setCustomWatts(e.target.value)}
              placeholder="Watts"
              className="rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-xs text-stone-900 outline-none focus:border-emerald-700 focus:bg-white sm:col-span-2"
            />
            <input
              type="number"
              min={1}
              max={20}
              value={customQty}
              onChange={(e) => setCustomQty(e.target.value)}
              className="rounded-xl border border-stone-300 bg-stone-50 px-2.5 py-2 text-xs text-stone-900 outline-none focus:border-emerald-700 focus:bg-white sm:col-span-1"
            />
            <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-stone-600 sm:col-span-2">
              <input
                type="checkbox"
                checked={customSurge}
                onChange={(e) => setCustomSurge(e.target.checked)}
                className="accent-emerald-700"
              />
              Surge
            </label>
            <button
              type="submit"
              className="rounded-xl bg-emerald-800 px-3 py-2 text-xs font-extrabold text-white hover:bg-emerald-700 sm:col-span-2"
            >
              Add
            </button>
          </form>
        )}

        {customLoads.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {customLoads.map((c) => (
              <div
                key={c.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900"
              >
                <span>
                  {c.qty}× {c.name} ({c.watts}W)
                </span>
                <button
                  type="button"
                  onClick={() => removeCustomLoad(c.id)}
                  className="text-stone-400 hover:text-rose-600"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Slim Sticky Footer */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-1.5 font-mono text-base font-black text-emerald-800">
              <Zap className="h-4 w-4 text-orange-600" />
              {summary.totalLoadW}W
            </div>
            <div className="hidden text-xs font-semibold text-stone-500 sm:block">
              Peak {summary.peakSurgeW}W · {(summary.dailyEnergyWh / 1000).toFixed(2)} kWh ({targetHours}h)
            </div>
          </div>

          <button
            type="button"
            disabled={summary.totalLoadW <= 0}
            onClick={handleProceedToMatches}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-emerald-700 disabled:opacity-50"
          >
            Compare {BRANDS.length} Brands
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
