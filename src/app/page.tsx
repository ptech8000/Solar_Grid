"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Shield, SunMedium } from "lucide-react";
import { BRANDS } from "@/lib/brands";
import { RegistrationStep } from "@/components/onboarding/RegistrationStep";
import { AssessmentStep } from "@/components/onboarding/AssessmentStep";
import { BrandMatchStep } from "@/components/onboarding/BrandMatchStep";
import { StudioStep } from "@/components/configurator/StudioStep";
import { CompareDrawer } from "@/components/configurator/CompareDrawer";
import { FunnelStep, useSolarStudioStore } from "@/store/useSolarStudioStore";

const STEPS: { id: FunnelStep; label: string; short: string }[] = [
  { id: 1, label: "Profile", short: "Profile" },
  { id: 2, label: "Appliances", short: "Loads" },
  { id: 3, label: "Compare Brands", short: "Compare" },
  { id: 4, label: "3D Showroom", short: "3D View" },
];

export default function HomePage() {
  const {
    step,
    setStep,
    fetchCatalog,
    catalog,
    selectSystemForStudio,
  } = useSolarStudioStore();

  useEffect(() => {
    fetchCatalog();
  }, [fetchCatalog]);

  // Deep-link support: ?sku=FEL-3KVA-5KWH&panels=4
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const skuParam = params.get("sku");
    const panelsParam = params.get("panels");
    if (skuParam && catalog.some((c) => c.sku === skuParam)) {
      const parsedPanels = panelsParam ? Number(panelsParam) : undefined;
      selectSystemForStudio(
        skuParam,
        parsedPanels && !Number.isNaN(parsedPanels) ? parsedPanels : undefined
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      {/* Crisp Daylight Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200/90 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          {/* Editorial Brand Mark */}
          <button
            type="button"
            onClick={() => setStep(1)}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-800 text-white shadow-sm">
              <SunMedium className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-black tracking-tight text-stone-900">
                SunGrid <span className="text-emerald-700">NG</span>
              </div>
              <div className="hidden text-[10px] font-medium text-stone-500 sm:block">
                Independent Solar Sizer · {BRANDS.length} Top Brands
              </div>
            </div>
          </button>

          {/* Clean Pill Stepper */}
          <nav
            aria-label="Solar sizing steps"
            className="flex items-center gap-1 rounded-full border border-stone-200 bg-stone-100/90 p-1"
          >
            {STEPS.map((s) => {
              const active = step === s.id;
              const completed = step > s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStep(s.id)}
                  className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-bold transition sm:px-3.5 ${
                    active
                      ? "bg-emerald-800 text-white shadow-sm"
                      : completed
                      ? "text-emerald-800 hover:bg-white"
                      : "text-stone-500 hover:bg-white hover:text-stone-800"
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-extrabold ${
                      active
                        ? "bg-white/20 text-white"
                        : completed
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-stone-200 text-stone-600"
                    }`}
                  >
                    {s.id}
                  </span>
                  <span className="hidden md:inline">{s.label}</span>
                  <span className="md:hidden">{s.short}</span>
                </button>
              );
            })}
          </nav>

          {/* Admin Portal Link */}
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1.5 text-[11px] font-bold text-stone-600 transition hover:border-emerald-700 hover:text-emerald-800"
          >
            <Shield className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Admin</span>
          </Link>
        </div>
      </header>

      {/* Main Active Step */}
      <main className="flex-1">
        {step === 1 && <RegistrationStep />}
        {step === 2 && <AssessmentStep />}
        {step === 3 && <BrandMatchStep />}
        {step === 4 && <StudioStep />}
      </main>

      {/* Global Side-by-Side Comparison Modal */}
      <CompareDrawer />
    </div>
  );
}
