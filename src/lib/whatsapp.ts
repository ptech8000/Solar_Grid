import { formatNaira, SolarSystemSku } from "./brands";
import { SystemPerformance } from "./sizing";

export const SALES_WHATSAPP_NUMBER = "2349121134682";
export const SALES_WHATSAPP_DISPLAY = "+234 912 113 4682";

export interface BuyerProfile {
  fullName: string;
  email: string;
  phone: string;
  state: string;
  buyerType: "Home" | "Business/Farm" | "Installer/Reseller";
}

export function buildWhatsAppOrderUrl(params: {
  buyer: BuyerProfile;
  sku: SolarSystemSku;
  panelCount: number;
  perf: SystemPerformance;
  totalLoadW: number;
  targetHours: number;
  siteLabel: string;
}): string {
  const { buyer, sku, panelCount, perf, totalLoadW, targetHours, siteLabel } = params;
  const lines = [
    `Hello NaijaSolar / P-TECH Team!`,
    `I just sized my solar system on the Multi-Brand 3D Solar Advisor and would like to order / request installation:`,
    ``,
    `*Selected System:* ${sku.brandName} — ${sku.modelName} (${sku.sku})`,
    `*Inverter & Battery:* ${sku.inverterKvaLabel} | ${sku.batteryLabel} (${sku.chemistry})`,
    `*Solar Array:* ${panelCount} × ${sku.includedPanelW}W (${perf.totalSolarW}W total)`,
    `*Estimated Kit Price:* ${formatNaira(perf.totalKitPriceNgn)}`,
    ``,
    `*My Load Profile:*`,
    `• Site: ${siteLabel}`,
    `• Continuous Load: ${totalLoadW}W (Target: ${targetHours} hrs/day)`,
    `• Est. Real Runtime: ${perf.runtimeHours} hrs (${perf.usableWh}Wh usable)`,
    ``,
    `*Buyer Details:*`,
    `• Name: ${buyer.fullName || "Not provided"}`,
    `• State: ${buyer.state || "Nigeria"}`,
    `• Category: ${buyer.buyerType}`,
    `• Phone: ${buyer.phone || "Not provided"}`,
    ``,
    `Please confirm current availability & delivery timeline to ${buyer.state || "my location"}.`,
  ];

  return `https://wa.me/${SALES_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildCustomCommercialWhatsAppUrl(params: {
  buyer: BuyerProfile;
  totalLoadW: number;
  targetHours: number;
  siteLabel: string;
}): string {
  const { buyer, totalLoadW, targetHours, siteLabel } = params;
  const lines = [
    `Hello NaijaSolar Engineering Team!`,
    `I need a custom 5kVA+ / Commercial Solar Engineering Quote:`,
    ``,
    `• Site Type: ${siteLabel}`,
    `• Estimated Total Load: ${totalLoadW}W`,
    `• Target Backup: ${targetHours} hours/day`,
    `• Name: ${buyer.fullName || "Not provided"}`,
    `• State: ${buyer.state || "Nigeria"}`,
    `• Phone: ${buyer.phone || "Not provided"}`,
    ``,
    `Please advise on a 5kVA–20kVA lithium/hybrid system quote.`,
  ];

  return `https://wa.me/${SALES_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}
