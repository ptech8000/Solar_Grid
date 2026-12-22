"use client";

import React, { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  ArrowLeft,
  Camera,
  Check,
  Eye,
  Layers,
  RotateCw,
  Share2,
} from "lucide-react";
import {
  calculateLoadSummary,
  calculateSystemPerformance,
} from "@/lib/sizing";
import { useSolarStudioStore } from "@/store/useSolarStudioStore";
import { LiteViewer2D } from "@/components/fallback/LiteViewer2D";
import type { CameraPreset } from "@/components/three/SolarStudioCanvas";
import { BrandSwitcher } from "./BrandSwitcher";
import { OrderDrawer } from "./OrderDrawer";
import { PhoneAppPreview } from "./PhoneAppPreview";

const SolarStudioCanvas = dynamic(
  () =>
    import("@/components/three/SolarStudioCanvas").then(
      (m) => m.SolarStudioCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[400px] items-center justify-center bg-[#E8E5DD] text-xs font-semibold text-stone-500 sm:min-h-[540px]">
        Loading architectural 3D showroom...
      </div>
    ),
  }
);

const CAMERA_VIEWS: { id: CameraPreset; label: string }[] = [
  { id: "hero", label: "Hero 3/4" },
  { id: "front", label: "Front LCD" },
  { id: "side", label: "Side Ports" },
  { id: "solar", label: "Solar Array" },
];

export function StudioStep() {
  const {
    catalog,
    extraPanelPrices,
    quantities,
    customLoads,
    targetHours,
    activeSku,
    panelCount,
    acOutputOn,
    autoRotate,
    lite2DMode,
    showHotspots,
    setAutoRotate,
    setLite2DMode,
    setShowHotspots,
    setStep,
  } = useSolarStudioStore();

  const [copied, setCopied] = useState(false);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("hero");

  const sku = useMemo(
    () => catalog.find((c) => c.sku === activeSku) ?? catalog[0],
    [catalog, activeSku]
  );

  const loadSummary = useMemo(
    () => calculateLoadSummary(quantities, customLoads, targetHours),
    [quantities, customLoads, targetHours]
  );

  const effectiveLoad = Math.max(loadSummary.totalLoadW, 120);

  const perf = useMemo(
    () =>
      calculateSystemPerformance(
        sku,
        panelCount,
        effectiveLoad,
        extraPanelPrices
      ),
    [sku, panelCount, effectiveLoad, extraPanelPrices]
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("sku", sku.sku);
    url.searchParams.set("panels", String(panelCount));
    window.history.replaceState({}, "", url.toString());
  }, [sku.sku, panelCount]);

  function handleCopyShareUrl() {
    if (typeof window === "undefined") return;
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={() => setStep(3)}
            className="mb-1 inline-flex items-center gap-1.5 text-xs font-bold text-stone-500 hover:text-emerald-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Brand Matches
          </button>
          <h2 className="text-xl font-black tracking-tight text-stone-900 sm:text-2xl">
            3D Product Showroom —{" "}
            <span className="text-emerald-800">
              {sku.brandName} {sku.modelName}
            </span>
          </h2>
        </div>

        <button
          type="button"
          onClick={handleCopyShareUrl}
          className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-4 py-2 text-xs font-bold text-stone-700 shadow-sm transition hover:border-emerald-700 hover:text-emerald-800"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-700" />
              Share Link Copied!
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5" />
              Copy Shareable URL
            </>
          )}
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: Upgraded Architectural 3D / Lite 2D Viewport */}
        <div className="studio-card relative overflow-hidden rounded-3xl lg:col-span-8">
          {/* Viewport Top Overlay Controls */}
          <div className="pointer-events-none absolute left-3 right-3 top-3 z-20 flex flex-wrap items-center justify-between gap-2">
            <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-stone-200/90 bg-white/90 px-3.5 py-1.5 text-[11px] font-extrabold text-stone-800 shadow-sm backdrop-blur-md">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: sku.brandAccentHex }}
              />
              {sku.brandName} · {sku.inverterKvaLabel}
            </div>

            <div className="pointer-events-auto flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setAutoRotate(!autoRotate)}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-sm backdrop-blur-md transition ${
                  autoRotate
                    ? "border-emerald-700 bg-emerald-800 text-white"
                    : "border-stone-200 bg-white/90 text-stone-700"
                }`}
              >
                <RotateCw className="h-3.5 w-3.5" />
                360°
              </button>

              <button
                type="button"
                onClick={() => setShowHotspots(!showHotspots)}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-sm backdrop-blur-md transition ${
                  showHotspots
                    ? "border-orange-500 bg-orange-600 text-white"
                    : "border-stone-200 bg-white/90 text-stone-700"
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                Hotspots
              </button>

              <button
                type="button"
                onClick={() => setLite2DMode(!lite2DMode)}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-sm backdrop-blur-md transition ${
                  lite2DMode
                    ? "border-stone-900 bg-stone-900 text-white"
                    : "border-stone-200 bg-white/90 text-stone-700"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                {lite2DMode ? "Switch to 3D" : "Lite 2D"}
              </button>
            </div>
          </div>

          {lite2DMode ? (
            <LiteViewer2D
              sku={sku}
              panelCount={panelCount}
              acOutputOn={acOutputOn}
              perf={perf}
            />
          ) : (
            <SolarStudioCanvas
              sku={sku}
              panelCount={panelCount}
              acOutputOn={acOutputOn}
              autoRotate={autoRotate}
              showHotspots={showHotspots}
              cameraPreset={cameraPreset}
            />
          )}

          {/* Bottom Camera Viewpoint Switcher Bar */}
          {!lite2DMode && (
            <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2">
              <div className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-stone-200/90 bg-white/90 p-1 shadow-sm backdrop-blur-md">
                <Camera className="ml-2 mr-1 h-3.5 w-3.5 text-stone-400" />
                {CAMERA_VIEWS.map((view) => {
                  const active = cameraPreset === view.id;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => {
                        setCameraPreset(view.id);
                        if (view.id !== "hero") setAutoRotate(false);
                      }}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold transition ${
                        active
                          ? "bg-emerald-800 text-white"
                          : "text-stone-600 hover:bg-stone-100"
                      }`}
                    >
                      {view.label}
                    </button>
                  );
                })}
              </div>

              <div className="hidden rounded-full border border-stone-200/80 bg-white/85 px-3 py-1 text-[10px] font-semibold text-stone-500 backdrop-blur-sm sm:block">
                Drag to orbit · Scroll to zoom
              </div>
            </div>
          )}
        </div>

        {/* Right: Live Brand & Panel Configurator */}
        <div className="lg:col-span-4">
          <BrandSwitcher sku={sku} perf={perf} totalLoadW={effectiveLoad} />
        </div>
      </div>

      <PhoneAppPreview sku={sku} perf={perf} totalLoadW={effectiveLoad} />
      <OrderDrawer sku={sku} perf={perf} totalLoadW={effectiveLoad} />
    </div>
  );
}
