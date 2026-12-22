"use client";

import React, { useState } from "react";
import { Html } from "@react-three/drei";
import { SolarSystemSku } from "@/lib/brands";

interface HotspotsProps {
  sku: SolarSystemSku;
  panelCount: number;
  visible: boolean;
}

interface HotspotItem {
  id: string;
  position: [number, number, number];
  title: string;
  detail: string;
}

export function Hotspots({ sku, panelCount, visible }: HotspotsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  if (!visible) return null;

  const items: HotspotItem[] =
    sku.formFactor === "PORTABLE_BRIEFCASE"
      ? [
          {
            id: "lcd",
            position: [0, 0.9, 0.65],
            title: "Smart LCD & BMS Telemetry",
            detail: `${sku.batteryLabel} (85% Safe DoD) with live voltage & load readout.`,
          },
          {
            id: "ac",
            position: [0.85, 0.8, 0.3],
            title: "Universal AC Output & Rocker",
            detail: `${sku.inverterKvaLabel} Pure Sine Wave output — zero electrician wiring needed.`,
          },
          {
            id: "fan",
            position: [-0.85, 0.6, 0.3],
            title: "DC Terminals & Active Cooling",
            detail: "Dedicated MPPT solar terminals + thermal-regulated fan.",
          },
          {
            id: "pv",
            position: [0, 1.1, -1.65],
            title: `${panelCount}× ${sku.includedPanelW}W Solar Array`,
            detail: `Expandable up to ${sku.maxPanelCount} panels for rapid Nigerian peak-sun charging.`,
          },
        ]
      : sku.formFactor === "ALL_IN_ONE_STATION"
      ? [
          {
            id: "ports",
            position: [0, 0.72, 0.8],
            title: "Multi-Port Front Faceplate",
            detail: `${sku.inverterKvaLabel} AC + USB-C PD + 12V DC ports with backlit LCD.`,
          },
          {
            id: "battery",
            position: [0.88, 0.9, 0.25],
            title: `${sku.batteryLabel}`,
            detail: "Grade-A LiFePO4 cells inside a sleek carry-anywhere chassis.",
          },
          {
            id: "pv",
            position: [0, 1.1, -1.65],
            title: `${panelCount}× ${sku.includedPanelW}W Solar Array`,
            detail: `Total ${panelCount * sku.includedPanelW}W PV array connected via MPPT.`,
          },
        ]
      : sku.formFactor === "WALL_HYBRID"
      ? [
          {
            id: "inv",
            position: [0, 2.2, 0.35],
            title: `${sku.brandName} ${sku.inverterKvaLabel} Hybrid MPPT`,
            detail: "Wall-mount hybrid inverter with AC/PV conduit glands & smart monitoring.",
          },
          {
            id: "lfp",
            position: [0, 0.7, 0.35],
            title: `${sku.batteryLabel} Wall Bank`,
            detail: "85% Safe DoD LiFePO4 pack connected via heavy-gauge DC bus cables.",
          },
          {
            id: "pv",
            position: [0, 1.1, -1.65],
            title: `${panelCount}× ${sku.includedPanelW}W Roof/Ground Array`,
            detail: `${panelCount * sku.includedPanelW}W solar array feeding MPPT controller.`,
          },
        ]
      : [
          {
            id: "inv",
            position: [0, sku.voltageSystem === 48 ? 2.55 : 1.8, 0.55],
            title: `${sku.brandName} ${sku.inverterKvaLabel} Pure Sine Inverter`,
            detail: "Heavy-duty transformer inverter for inductive motor/freezer surges.",
          },
          {
            id: "rack",
            position: [0, 0.65, 0.65],
            title: `${sku.voltageSystem}V ${sku.batteryLabel} Rack`,
            detail: `${sku.chemistry === "TUBULAR" ? "50%" : "60%"} Safe DoD bank on powder-coated steel rack with copper jumpers.`,
          },
          {
            id: "pv",
            position: [0, 1.1, -1.65],
            title: `${panelCount}× ${sku.includedPanelW}W Solar Array`,
            detail: `Expandable up to ${sku.maxPanelCount} panels.`,
          },
        ];

  return (
    <>
      {items.map((spot) => {
        const isOpen = activeId === spot.id;
        return (
          <Html key={spot.id} position={spot.position} center distanceFactor={7}>
            <div className="relative select-none">
              <button
                type="button"
                onClick={() => setActiveId(isOpen ? null : spot.id)}
                className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-emerald-800 text-[10px] font-black text-white shadow-md transition hover:scale-110 hover:bg-orange-600"
                title={spot.title}
              >
                {isOpen ? "×" : "+"}
              </button>
              {isOpen && (
                <div className="absolute left-7 top-0 z-20 w-52 rounded-xl border border-stone-200 bg-white/95 p-2.5 text-left shadow-xl backdrop-blur-md">
                  <div className="text-[11px] font-extrabold text-emerald-900">
                    {spot.title}
                  </div>
                  <p className="mt-0.5 text-[10px] leading-snug text-stone-600">
                    {spot.detail}
                  </p>
                </div>
              )}
            </div>
          </Html>
        );
      })}
    </>
  );
}
