"use client";

import React from "react";
import { CheckCircle2, FileText, MessageCircle, X } from "lucide-react";
import { formatNaira, FORM_FACTOR_LABELS, SolarSystemSku } from "@/lib/brands";
import { openProformaQuotePdf } from "@/lib/quotePdf";
import { CHEMISTRY_META, SITE_PRESETS, SystemPerformance } from "@/lib/sizing";
import {
  buildWhatsAppOrderUrl,
  SALES_WHATSAPP_DISPLAY,
} from "@/lib/whatsapp";
import { useSolarStudioStore } from "@/store/useSolarStudioStore";

interface OrderDrawerProps {
  sku: SolarSystemSku;
  perf: SystemPerformance;
  totalLoadW: number;
}

export function OrderDrawer({ sku, perf, totalLoadW }: OrderDrawerProps) {
  const {
    buyer,
    leadId,
    siteType,
    targetHours,
    panelCount,
    orderDrawerOpen,
    setOrderDrawerOpen,
  } = useSolarStudioStore();

  if (!orderDrawerOpen) return null;

  const siteLabel =
    SITE_PRESETS.find((s) => s.id === siteType)?.label ?? "Home";
  const chem = CHEMISTRY_META[sku.chemistry];

  function syncLeadSelection() {
    if (!leadId) return;
    fetch("/api/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: leadId,
        selectedSku: sku.sku,
        selectedPanels: panelCount,
        estimatedPriceNgn: perf.totalKitPriceNgn,
      }),
    }).catch(() => {});
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-stone-950/50 p-4 backdrop-blur-sm sm:items-center">
      <div className="studio-card w-full max-w-lg rounded-3xl p-6">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
              Ready to Order or Quote
            </div>
            <h3 className="text-xl font-black text-stone-900">
              {sku.brandName} — {sku.modelName}
            </h3>
            <p className="text-xs text-stone-500">
              {FORM_FACTOR_LABELS[sku.formFactor]} · {chem.label}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOrderDrawerOpen(false)}
            className="rounded-full bg-stone-100 p-1.5 text-stone-600 hover:bg-stone-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-2 rounded-2xl border border-stone-200 bg-stone-50 p-4 text-xs">
          <div className="flex justify-between">
            <span className="text-stone-600">
              Base Kit ({sku.includedPanelCount}×{sku.includedPanelW}W)
            </span>
            <span className="font-mono font-bold text-stone-900">
              {formatNaira(sku.priceNgn)}
            </span>
          </div>
          {perf.extraPanelCount > 0 && (
            <div className="flex justify-between">
              <span className="text-stone-600">
                +{perf.extraPanelCount} Extra {sku.includedPanelW}W Panel(s)
              </span>
              <span className="font-mono font-bold text-stone-900">
                {formatNaira(perf.extraPanelsCostNgn)}
              </span>
            </div>
          )}
          <div className="flex justify-between border-t border-stone-200 pt-2 text-sm">
            <span className="font-extrabold text-stone-800">
              Estimated Total
            </span>
            <span className="font-mono font-black text-emerald-800">
              {formatNaira(perf.totalKitPriceNgn)}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 text-[11px] text-stone-600">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
          <span>
            Includes {sku.warrantyMonths}-month warranty &amp; dispatch
            coordination to{" "}
            <strong className="text-stone-900">
              {buyer.state || "your state"}
            </strong>
            .
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => {
              syncLeadSelection();
              openProformaQuotePdf({
                buyer,
                sku,
                panelCount,
                perf,
                totalLoadW,
                targetHours,
                siteLabel,
              });
            }}
            className="flex items-center justify-center gap-2 rounded-xl border border-emerald-700 bg-emerald-50 px-4 py-3 text-xs font-extrabold text-emerald-900 transition hover:bg-emerald-800 hover:text-white"
          >
            <FileText className="h-4 w-4" />
            Download PDF Proforma
          </button>

          <a
            href={buildWhatsAppOrderUrl({
              buyer,
              sku,
              panelCount,
              perf,
              totalLoadW,
              targetHours,
              siteLabel,
            })}
            onClick={syncLeadSelection}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-3 text-xs font-extrabold text-white shadow-md shadow-orange-600/20 transition hover:bg-orange-500"
          >
            <MessageCircle className="h-4 w-4" />
            Order via WhatsApp
          </a>
        </div>

        <p className="mt-3 text-center text-[11px] text-stone-400">
          Direct Sales &amp; Engineering Desk: {SALES_WHATSAPP_DISPLAY}
        </p>
      </div>
    </div>
  );
}
