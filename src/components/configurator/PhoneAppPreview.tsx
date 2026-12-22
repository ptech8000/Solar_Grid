"use client";

import React from "react";
import {
  BatteryCharging,
  Power,
  Sun,
  Wifi,
  X,
  Zap,
} from "lucide-react";
import { SolarSystemSku } from "@/lib/brands";
import { SystemPerformance } from "@/lib/sizing";
import { useSolarStudioStore } from "@/store/useSolarStudioStore";

interface PhoneAppPreviewProps {
  sku: SolarSystemSku;
  perf: SystemPerformance;
  totalLoadW: number;
}

export function PhoneAppPreview({
  sku,
  perf,
  totalLoadW,
}: PhoneAppPreviewProps) {
  const { phoneAppOpen, setPhoneAppOpen, acOutputOn, setAcOutputOn } =
    useSolarStudioStore();

  if (!phoneAppOpen) return null;

  const liveSolarInputW = Math.round(perf.totalSolarW * 0.72);
  const liveOutputW = acOutputOn ? totalLoadW : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-[320px] rounded-[2.4rem] border-[6px] border-stone-800 bg-white p-5 shadow-2xl">
        {/* Top Phone Notch */}
        <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-stone-300" />

        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
              <Wifi className="h-3 w-3" /> Connected · Live BMS
            </div>
            <div className="text-sm font-black text-stone-900">
              {sku.brandName} Smart App
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPhoneAppOpen(false)}
            className="rounded-full bg-stone-100 p-1.5 text-stone-600 hover:bg-stone-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Battery Ring */}
        <div className="my-4 flex flex-col items-center justify-center rounded-2xl border border-stone-200 bg-stone-50 p-5">
          <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-emerald-600 bg-emerald-50">
            <BatteryCharging className="h-5 w-5 text-emerald-700" />
            <div className="font-mono text-2xl font-black text-stone-900">
              94%
            </div>
            <div className="text-[10px] font-bold text-emerald-800">
              {perf.runtimeHours}h left
            </div>
          </div>
          <div className="mt-3 text-xs font-bold text-stone-700">
            {sku.modelName} ({sku.voltageSystem}V LiFePO4)
          </div>
        </div>

        {/* Live Power Flow */}
        <div className="grid grid-cols-2 gap-2.5 text-center text-xs">
          <div className="rounded-xl border border-orange-200 bg-orange-50 p-3">
            <Sun className="mx-auto mb-1 h-4 w-4 text-orange-600" />
            <div className="font-mono text-sm font-black text-orange-700">
              +{liveSolarInputW}W
            </div>
            <div className="text-[10px] font-medium text-stone-500">
              Solar PV Input
            </div>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
            <Zap className="mx-auto mb-1 h-4 w-4 text-emerald-700" />
            <div className="font-mono text-sm font-black text-emerald-800">
              {liveOutputW}W
            </div>
            <div className="text-[10px] font-medium text-stone-500">
              Live AC Output
            </div>
          </div>
        </div>

        {/* Remote AC Switch */}
        <button
          type="button"
          onClick={() => setAcOutputOn(!acOutputOn)}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-extrabold transition ${
            acOutputOn
              ? "bg-emerald-800 text-white"
              : "bg-stone-200 text-stone-600"
          }`}
        >
          <Power className="h-4 w-4" />
          Remote AC Output: {acOutputOn ? "ACTIVE" : "OFF"}
        </button>
      </div>
    </div>
  );
}
