"use client";

import React from "react";
import { BatteryCharging, Cpu, Sun, Zap } from "lucide-react";
import { FORM_FACTOR_LABELS, SolarSystemSku } from "@/lib/brands";
import { SystemPerformance } from "@/lib/sizing";

interface LiteViewer2DProps {
  sku: SolarSystemSku;
  panelCount: number;
  acOutputOn: boolean;
  perf: SystemPerformance;
}

export function LiteViewer2D({
  sku,
  panelCount,
  acOutputOn,
  perf,
}: LiteViewer2DProps) {
  return (
    <div className="flex h-full min-h-[380px] flex-col items-center justify-center bg-[#ECEAE3]/60 p-6 sm:min-h-[520px]">
      <div className="mb-3 rounded-full border border-stone-300 bg-white px-3 py-1 text-[11px] font-bold text-stone-600 shadow-sm">
        Lite 2D Schematic Mode · Low Data / Fast Render
      </div>

      <div className="relative flex w-full max-w-lg flex-col items-center gap-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
        {/* Solar Array Row */}
        <div className="w-full text-center">
          <div className="mb-2 flex items-center justify-center gap-1.5 text-xs font-extrabold text-orange-600">
            <Sun className="h-4 w-4" />
            {panelCount} × {sku.includedPanelW}W Solar Array ({perf.totalSolarW}W)
          </div>
          <div className="flex flex-wrap justify-center gap-1.5">
            {Array.from({ length: panelCount }).map((_, idx) => (
              <div
                key={idx}
                className="flex h-12 w-10 items-center justify-center rounded-md border border-slate-400/60 bg-[#1e3a8a] font-mono text-[9px] font-bold text-sky-100 shadow-inner"
              >
                PV{idx + 1}
              </div>
            ))}
          </div>
        </div>

        {/* Energy Flow Connector */}
        <div className="flex flex-col items-center">
          <div className="h-6 w-0.5 bg-gradient-to-b from-orange-500 to-emerald-600" />
          <span className="rounded-full bg-orange-50 px-3 py-0.5 font-mono text-[10px] font-extrabold text-orange-700">
            MPPT Solar Charge · {perf.solarChargeHours}h full
          </span>
          <div className="h-6 w-0.5 bg-gradient-to-b from-emerald-600 to-stone-300" />
        </div>

        {/* Hardware Diagram Card */}
        <div
          className="w-full rounded-2xl border-2 bg-stone-50/70 p-5"
          style={{ borderColor: sku.brandAccentHex }}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-stone-400">
                {sku.brandName}
              </div>
              <div className="text-lg font-black text-stone-900">
                {sku.modelName}
              </div>
              <div className="text-[11px] text-stone-500">
                {FORM_FACTOR_LABELS[sku.formFactor]}
              </div>
            </div>
            <div
              className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                acOutputOn
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-stone-200 text-stone-500"
              }`}
            >
              AC {acOutputOn ? "ON" : "STANDBY"}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-xl border border-stone-200 bg-white p-2.5">
              <Cpu className="mx-auto mb-1 h-4 w-4 text-emerald-700" />
              <div className="font-bold text-stone-900">
                {sku.inverterKvaLabel}
              </div>
              <div className="text-[10px] text-stone-500">
                {sku.voltageSystem}V Inverter
              </div>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-2.5">
              <BatteryCharging className="mx-auto mb-1 h-4 w-4 text-emerald-700" />
              <div className="font-bold text-stone-900">{sku.batteryLabel}</div>
              <div className="text-[10px] text-stone-500">
                {perf.usableWh}Wh Usable
              </div>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-2.5">
              <Zap className="mx-auto mb-1 h-4 w-4 text-orange-600" />
              <div className="font-bold text-stone-900">
                {perf.runtimeHours}h
              </div>
              <div className="text-[10px] text-stone-500">Est. Runtime</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
