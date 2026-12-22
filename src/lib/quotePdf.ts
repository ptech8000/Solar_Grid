import { formatNaira, FORM_FACTOR_LABELS, SolarSystemSku } from "./brands";
import { CHEMISTRY_META, SystemPerformance } from "./sizing";
import { BuyerProfile, SALES_WHATSAPP_DISPLAY } from "./whatsapp";

export function openProformaQuotePdf(params: {
  buyer: BuyerProfile;
  sku: SolarSystemSku;
  panelCount: number;
  perf: SystemPerformance;
  totalLoadW: number;
  targetHours: number;
  siteLabel: string;
}) {
  const { buyer, sku, panelCount, perf, totalLoadW, targetHours, siteLabel } = params;
  const quoteRef = `NSQ-${Date.now().toString().slice(-6)}`;
  const today = new Date().toLocaleDateString("en-NG", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
  const chem = CHEMISTRY_META[sku.chemistry];

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Proforma Quote ${quoteRef} - ${sku.brandName} ${sku.modelName}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #0f172a; background: #fff; padding: 32px; line-height: 1.5; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #0b1120; padding-bottom: 18px; margin-bottom: 24px; }
    .brand-title { font-size: 22px; font-weight: 800; color: #0b1120; letter-spacing: -0.02em; }
    .brand-sub { font-size: 12px; color: #475569; margin-top: 2px; }
    .badge { display: inline-block; background: #FFC233; color: #0b1120; font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 999px; margin-top: 6px; }
    .meta { text-align: right; font-size: 12px; color: #334155; }
    .meta strong { color: #0b1120; font-size: 14px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 22px; }
    .box { border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px; background: #f8fafc; }
    .box h3 { font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; margin-bottom: 8px; }
    .box p { font-size: 13px; color: #1e293b; margin-bottom: 3px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 22px; }
    th { background: #0b1120; color: #fff; text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; padding: 10px 12px; }
    td { padding: 12px; border-bottom: 1px solid #e2e8f0; font-size: 13px; }
    .num { text-align: right; font-variant-numeric: tabular-nums; }
    .total-row td { background: #fffbeb; font-weight: 800; font-size: 15px; border-top: 2px solid #0b1120; color: #0b1120; }
    .perf-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 22px; }
    .perf-card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px; text-align: center; }
    .perf-val { font-size: 16px; font-weight: 800; color: #0b1120; }
    .perf-lbl { font-size: 11px; color: #64748b; }
    .notes { font-size: 12px; color: #475569; border-top: 1px solid #e2e8f0; padding-top: 14px; }
    .notes li { margin-left: 18px; margin-bottom: 4px; }
    .print-bar { margin-bottom: 20px; text-align: right; }
    .print-btn { background: #0b1120; color: #FFC233; border: none; padding: 10px 18px; border-radius: 8px; font-weight: 700; cursor: pointer; font-size: 13px; }
    @media print { .print-bar { display: none; } body { padding: 12px; } }
  </style>
</head>
<body>
  <div class="print-bar">
    <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  </div>

  <div class="header">
    <div>
      <div class="brand-title">NaijaSolar Advisor &amp; P-TECH Energy</div>
      <div class="brand-sub">Official Multi-Brand Solar Proforma Quotation · Nigeria</div>
      <span class="badge">PROFORMA INVOICE · VALID 7 DAYS</span>
    </div>
    <div class="meta">
      <div><strong>Ref: ${quoteRef}</strong></div>
      <div>Date: ${today}</div>
      <div>WhatsApp Sales: ${SALES_WHATSAPP_DISPLAY}</div>
    </div>
  </div>

  <div class="grid">
    <div class="box">
      <h3>Prepared For</h3>
      <p><strong>${buyer.fullName || "Valued Customer"}</strong></p>
      <p>${buyer.buyerType} · ${buyer.state || "Nigeria"}</p>
      <p>Phone: ${buyer.phone || "—"} | Email: ${buyer.email || "—"}</p>
    </div>
    <div class="box">
      <h3>Site &amp; Load Assessment</h3>
      <p><strong>${siteLabel}</strong></p>
      <p>Continuous Load: <strong>${totalLoadW}W</strong> · Target Backup: <strong>${targetHours} hrs</strong></p>
      <p>Form Factor: ${FORM_FACTOR_LABELS[sku.formFactor]}</p>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th>Item &amp; Specification</th>
        <th class="num">Qty</th>
        <th class="num">Unit Price</th>
        <th class="num">Line Total</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>
          <strong>${sku.brandName} — ${sku.modelName}</strong> (${sku.sku})<br/>
          <span style="color:#475569;font-size:12px;">
            ${sku.inverterKvaLabel} Inverter · ${sku.batteryLabel} (${chem.label}, ${chem.dodPercent}% Safe DoD) · Includes ${sku.includedPanelCount}× ${sku.includedPanelW}W Solar Panel(s) · ${sku.warrantyMonths}-Month Warranty
          </span>
        </td>
        <td class="num">1</td>
        <td class="num">${formatNaira(sku.priceNgn)}</td>
        <td class="num">${formatNaira(sku.priceNgn)}</td>
      </tr>
      ${
        perf.extraPanelCount > 0
          ? `<tr>
        <td>
          <strong>Additional ${sku.includedPanelW}W Monocrystalline Solar Panel</strong><br/>
          <span style="color:#475569;font-size:12px;">Array expansion for faster Nigerian peak-sun recharge</span>
        </td>
        <td class="num">${perf.extraPanelCount}</td>
        <td class="num">${formatNaira(perf.extraPanelsCostNgn / perf.extraPanelCount)}</td>
        <td class="num">${formatNaira(perf.extraPanelsCostNgn)}</td>
      </tr>`
          : ""
      }
      <tr class="total-row">
        <td colspan="3">TOTAL ESTIMATED HARDWARE KIT PRICE</td>
        <td class="num">${formatNaira(perf.totalKitPriceNgn)}</td>
      </tr>
    </tbody>
  </table>

  <div class="perf-grid">
    <div class="perf-card">
      <div class="perf-val">${perf.runtimeHours} hrs</div>
      <div class="perf-lbl">Est. Real Runtime @ ${totalLoadW}W</div>
    </div>
    <div class="perf-card">
      <div class="perf-val">${perf.usableWh.toLocaleString()} Wh</div>
      <div class="perf-lbl">Usable Energy (${chem.dodPercent}% DoD)</div>
    </div>
    <div class="perf-card">
      <div class="perf-val">${panelCount} × ${sku.includedPanelW}W</div>
      <div class="perf-lbl">${perf.totalSolarW}W Total Solar Array</div>
    </div>
    <div class="perf-card">
      <div class="perf-val">${perf.solarChargeHours} hrs</div>
      <div class="perf-lbl">Est. Full Solar Recharge</div>
    </div>
  </div>

  <div class="notes">
    <strong>Terms &amp; Engineering Notes:</strong>
    <ul>
      <li>Runtime is computed transparently using ${chem.label} safe depth of discharge (${chem.dodPercent}%) and 88% inverter conversion efficiency.</li>
      <li>Portable units (P-TECH AgbaraBox / itel / EcoFlow) require zero installation fees. Wall-mount &amp; rack systems may incur site-specific cabling/mounting costs depending on distance to roof.</li>
      <li>Prices are subject to FX market stability after 7 days. Confirm stock &amp; dispatch via WhatsApp: <strong>${SALES_WHATSAPP_DISPLAY}</strong>.</li>
    </ul>
  </div>
</body>
</html>`;

  const win = window.open("", "_blank", "width=900,height=780");
  if (!win) {
    alert("Please allow pop-ups in your browser to open the printable PDF Proforma Quote.");
    return;
  }
  win.document.open();
  win.document.write(html);
  win.document.close();
}
