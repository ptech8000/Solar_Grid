import * as THREE from "three";
import { SolarSystemSku } from "@/lib/brands";

/**
 * Generates high-resolution, live-hardware-accurate CanvasTextures for each
 * brand's inverter faceplate, portable station front panel, and battery bank.
 * Zero external image CORS issues and instant load on Nigerian 3G/4G networks.
 */

function createCanvas(w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  return { canvas, ctx };
}

function finalizeTexture(canvas: HTMLCanvasElement): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * 1. P-TECH AgbaraBox Off-White Front Cover Faceplate
 */
export function buildAgbaraBoxFaceTexture(
  sku: SolarSystemSku,
  acOn: boolean
): THREE.CanvasTexture {
  const { canvas, ctx } = createCanvas(1024, 740);

  // Off-white industrial cover
  ctx.fillStyle = "#f2f1eb";
  ctx.fillRect(0, 0, 1024, 740);

  // Subtle brushed border bevel
  ctx.strokeStyle = "#d6d3c8";
  ctx.lineWidth = 10;
  ctx.strokeRect(18, 18, 988, 704);

  // Top P-TECH Amber Brand Banner
  ctx.fillStyle = "#FFC233";
  drawRoundedRect(ctx, 110, 62, 804, 86, 12);
  ctx.fill();

  ctx.fillStyle = "#0b1120";
  ctx.font = "900 44px system-ui, sans-serif";
  ctx.fillText("P-TECH  AgbaraBox", 150, 120);
  ctx.font = "700 24px monospace";
  ctx.fillStyle = "#1e293b";
  ctx.fillText(`${sku.inverterKvaLabel} · ${sku.batteryLabel}`, 580, 118);

  // Dark LCD Bezel
  ctx.fillStyle = "#111827";
  drawRoundedRect(ctx, 130, 210, 520, 285, 18);
  ctx.fill();

  // Live Blue Backlit LCD Screen
  ctx.fillStyle = acOn ? "#0b3b60" : "#0f172a";
  drawRoundedRect(ctx, 158, 238, 464, 229, 10);
  ctx.fill();

  if (acOn) {
    ctx.fillStyle = "#7dd3fc";
    ctx.font = "700 22px monospace";
    ctx.fillText("PV SOLAR MPPT: CHG", 184, 282);
    ctx.fillStyle = "#e0f2fe";
    ctx.font = "900 58px monospace";
    ctx.fillText("230V  94%", 184, 362);
    ctx.fillStyle = "#38bdf8";
    ctx.font = "700 24px monospace";
    ctx.fillText(`50Hz  LiFePO4  ${sku.voltageSystem}.8V`, 184, 424);
  } else {
    ctx.fillStyle = "#334155";
    ctx.font = "700 32px monospace";
    ctx.fillText("STANDBY MODE", 250, 362);
  }

  // Right-side LED Legend
  ctx.fillStyle = "#334155";
  ctx.font = "800 20px system-ui, sans-serif";
  ctx.fillText("AC OUTPUT", 725, 290);
  ctx.fillText("FAULT / CHG", 725, 405);

  // Bottom Spec Strip
  ctx.fillStyle = "#475569";
  ctx.font = "700 20px system-ui, sans-serif";
  ctx.fillText("BUILT IN NIGERIA  ·  PURE SINE WAVE  ·  SMART BMS", 230, 625);
  ctx.font = "600 18px monospace";
  ctx.fillStyle = "#64748b";
  ctx.fillText(`MODEL: ${sku.sku}`, 380, 665);

  return finalizeTexture(canvas);
}

/**
 * 2. Wall Hybrid Inverter Front Faceplate (Felicity IVEM / Growatt SPF / itel Hybrid / SMS Hybrid)
 */
export function buildWallInverterTexture(
  sku: SolarSystemSku,
  acOn: boolean
): THREE.CanvasTexture {
  const { canvas, ctx } = createCanvas(768, 860);

  const isFelicity = sku.brandId === "felicity";
  const isGrowatt = sku.brandId === "growatt";
  const isItel = sku.brandId === "itel";
  const isDeye = sku.brandId === "deye";
  const isCworth = sku.brandId === "cworth";
  const isMust = sku.brandId === "must";
  const isSrne = sku.brandId === "srne";
  const isMercury = sku.brandId === "mercury";
  const isLuxwatt = sku.brandId === "luxwatt";
  const isBread = sku.brandId === "bread";
  const isLivoltek = sku.brandId === "livoltek";
  const isBlueCarbon = sku.brandId === "bluecarbon";
  const isEastman = sku.brandId === "eastman";
  const isAfriipower = sku.brandId === "afriipower";

  // Main Chassis Base Color
  ctx.fillStyle =
    isGrowatt
      ? "#eceef0"
      : sku.brandId === "sms"
      ? "#1e293b"
      : "#f8fafc";
  ctx.fillRect(0, 0, 768, 860);

  // Brand Header Accent
  if (isFelicity) {
    ctx.fillStyle = "#f97316";
    ctx.fillRect(0, 0, 768, 22);
    ctx.fillStyle = "#0f172a";
    ctx.font = "900 46px system-ui, sans-serif";
    ctx.fillText("Felicity", 68, 108);
    ctx.fillStyle = "#f97316";
    ctx.fillText("solar", 242, 108);
    ctx.fillStyle = "#64748b";
    ctx.font = "700 22px monospace";
    ctx.fillText(`IVEM ${sku.inverterKvaLabel} HYBRID MPPT`, 68, 146);
  } else if (isLuxwatt) {
    ctx.fillStyle = "#d97706";
    ctx.fillRect(0, 0, 768, 118);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 50px system-ui, sans-serif";
    ctx.fillText("LUXWATT", 64, 80);
    ctx.fillStyle = "#fef3c7";
    ctx.font = "700 22px monospace";
    ctx.fillText(`HYBRID ${sku.inverterKvaLabel}`, 455, 78);
  } else if (isBread) {
    ctx.fillStyle = "#b45309";
    ctx.fillRect(0, 0, 768, 118);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 54px system-ui, sans-serif";
    ctx.fillText("BREAD", 64, 82);
    ctx.fillStyle = "#fde68a";
    ctx.font = "700 22px monospace";
    ctx.fillText(`SOLAR HYBRID · ${sku.inverterKvaLabel}`, 395, 78);
  } else if (isLivoltek) {
    ctx.fillStyle = "#0369a1";
    ctx.fillRect(0, 0, 768, 28);
    ctx.fillStyle = "#0c4a6e";
    ctx.font = "900 48px system-ui, sans-serif";
    ctx.fillText("LIVOLTEK", 68, 112);
    ctx.fillStyle = "#64748b";
    ctx.font = "700 22px monospace";
    ctx.fillText(`HYPER SMART · ${sku.inverterKvaLabel}`, 68, 148);
  } else if (isBlueCarbon) {
    ctx.fillStyle = "#1e40af";
    ctx.fillRect(0, 0, 768, 118);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 44px system-ui, sans-serif";
    ctx.fillText("BLUE CARBON", 64, 80);
    ctx.fillStyle = "#bfdbfe";
    ctx.font = "700 22px monospace";
    ctx.fillText(sku.inverterKvaLabel, 535, 78);
  } else if (isEastman) {
    ctx.fillStyle = "#15803d";
    ctx.fillRect(0, 0, 768, 26);
    ctx.fillStyle = "#14532d";
    ctx.font = "900 48px system-ui, sans-serif";
    ctx.fillText("EASTMAN", 68, 112);
    ctx.fillStyle = "#475569";
    ctx.font = "700 22px monospace";
    ctx.fillText(`SOLAR HYBRID · ${sku.inverterKvaLabel}`, 68, 148);
  } else if (isAfriipower) {
    ctx.fillStyle = "#b91c1c";
    ctx.fillRect(0, 0, 768, 118);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 46px system-ui, sans-serif";
    ctx.fillText("AFRIIPOWER", 64, 80);
    ctx.fillStyle = "#fee2e2";
    ctx.font = "700 22px monospace";
    ctx.fillText(sku.inverterKvaLabel, 530, 78);
  } else if (isDeye) {
    ctx.fillStyle = "#1d4ed8";
    ctx.fillRect(0, 0, 768, 120);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 54px system-ui, sans-serif";
    ctx.fillText("Deye", 68, 82);
    ctx.fillStyle = "#bfdbfe";
    ctx.font = "700 22px monospace";
    ctx.fillText(`IP65 HYBRID · ${sku.inverterKvaLabel}`, 390, 80);
  } else if (isCworth) {
    ctx.fillStyle = "#0d9488";
    ctx.fillRect(0, 0, 768, 26);
    ctx.fillStyle = "#0f766e";
    ctx.font = "900 46px system-ui, sans-serif";
    ctx.fillText("CWORTH", 68, 110);
    ctx.fillStyle = "#475569";
    ctx.font = "700 22px monospace";
    ctx.fillText(`ENERGY HYBRID · ${sku.inverterKvaLabel}`, 68, 148);
  } else if (isMust) {
    ctx.fillStyle = "#ca8a04";
    ctx.fillRect(0, 0, 768, 26);
    ctx.fillStyle = "#111827";
    ctx.font = "900 50px system-ui, sans-serif";
    ctx.fillText("MUST", 68, 112);
    ctx.fillStyle = "#a16207";
    ctx.font = "700 22px monospace";
    ctx.fillText(`PV1800 MPPT · ${sku.inverterKvaLabel}`, 68, 148);
  } else if (isSrne) {
    ctx.fillStyle = "#7c3aed";
    ctx.fillRect(0, 0, 768, 26);
    ctx.fillStyle = "#4c1d95";
    ctx.font = "900 50px system-ui, sans-serif";
    ctx.fillText("SRNE", 68, 112);
    ctx.fillStyle = "#64748b";
    ctx.font = "700 22px monospace";
    ctx.fillText(`HESP SOLAR · ${sku.inverterKvaLabel}`, 68, 148);
  } else if (isMercury) {
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(0, 0, 768, 116);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 48px system-ui, sans-serif";
    ctx.fillText("MERCURY", 68, 80);
    ctx.fillStyle = "#fee2e2";
    ctx.font = "700 22px monospace";
    ctx.fillText(`HYBRID ${sku.inverterKvaLabel}`, 480, 78);
  } else if (isGrowatt) {
    // Growatt SPF: Industrial light gray with signature green/charcoal top band
    ctx.fillStyle = "#16a34a";
    ctx.fillRect(0, 0, 768, 26);
    ctx.fillStyle = "#14532d";
    ctx.font = "900 48px system-ui, sans-serif";
    ctx.fillText("GROWATT", 68, 112);
    ctx.fillStyle = "#475569";
    ctx.font = "700 22px monospace";
    ctx.fillText(`${sku.modelName.split("+")[0].trim()}`, 68, 150);
  } else if (isItel) {
    // itel Energy Hybrid: White chassis + bold crimson top header
    ctx.fillStyle = "#e11d48";
    ctx.fillRect(0, 0, 768, 128);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 50px system-ui, sans-serif";
    ctx.fillText("itel Energy", 64, 84);
    ctx.font = "700 22px monospace";
    ctx.fillStyle = "#ffe4e6";
    ctx.fillText(`HYBRID ${sku.inverterKvaLabel}`, 470, 82);
  } else {
    // SMS Hybrid
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(0, 0, 768, 120);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 50px system-ui, sans-serif";
    ctx.fillText("SMS SOLAR", 64, 82);
    ctx.font = "700 22px monospace";
    ctx.fillStyle = "#dbeafe";
    ctx.fillText(sku.inverterKvaLabel, 540, 80);
  }

  // Central Black Display Bezel
  ctx.fillStyle = "#0f172a";
  drawRoundedRect(ctx, 114, 215, 540, 330, 24);
  ctx.fill();

  // Status LED Indicators Row (Green / Orange / Red)
  const leds = [
    { x: 240, c: acOn ? "#22c55e" : "#14532d", label: "AC/INV" },
    { x: 384, c: acOn ? "#f59e0b" : "#78350f", label: "CHG" },
    { x: 528, c: "#7f1d1d", label: "FAULT" },
  ];
  leds.forEach((l) => {
    ctx.fillStyle = l.c;
    ctx.beginPath();
    ctx.arc(l.x, 260, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#94a3b8";
    ctx.font = "700 15px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(l.label, l.x, 290);
  });
  ctx.textAlign = "left";

  // LCD Screen Window
  ctx.fillStyle = acOn ? (isItel ? "#09152b" : "#0c4a6e") : "#1e293b";
  drawRoundedRect(ctx, 164, 310, 440, 140, 10);
  ctx.fill();

  if (acOn) {
    ctx.fillStyle = isItel ? "#fb7185" : "#7dd3fc";
    ctx.font = "700 20px monospace";
    ctx.fillText("PV -> BATT -> LOAD", 190, 348);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 44px monospace";
    ctx.fillText(`230V  ${sku.voltageSystem}V`, 190, 405);
    ctx.fillStyle = "#38bdf8";
    ctx.font = "700 18px monospace";
    ctx.fillText("MPPT ACTIVE · 50.0Hz", 190, 436);
  }

  // 4 Function Keys Underneath LCD (ESC, UP, DOWN, ENTER)
  const keys = ["ESC", "UP", "DOWN", "ENT"];
  keys.forEach((k, i) => {
    const kx = 175 + i * 112;
    ctx.fillStyle = "#334155";
    drawRoundedRect(ctx, kx, 476, 82, 42, 8);
    ctx.fill();
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "700 16px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(k, kx + 41, 503);
  });
  ctx.textAlign = "left";

  // Bottom Ventilation Louver Slots
  ctx.fillStyle = sku.brandId === "sms" ? "#0f172a" : "#cbd5e1";
  for (let row = 0; row < 5; row++) {
    drawRoundedRect(ctx, 114, 620 + row * 28, 540, 12, 6);
    ctx.fill();
  }

  return finalizeTexture(canvas);
}

/**
 * 3. Wall/Floor LiFePO4 Lithium Battery Pack Faceplate (Felicity LPBF, Growatt, itel, SMS)
 */
export function buildLithiumBatteryTexture(
  sku: SolarSystemSku,
  acOn: boolean
): THREE.CanvasTexture {
  const { canvas, ctx } = createCanvas(768, 768);
  const isFelicity = sku.brandId === "felicity";

  // Clean White Metal Enclosure
  ctx.fillStyle = "#f4f4f0";
  ctx.fillRect(0, 0, 768, 768);

  // Felicity iconic black upper panel + bold orange accent strip
  ctx.fillStyle = "#111827";
  ctx.fillRect(0, 0, 768, 210);

  ctx.fillStyle = sku.brandAccentHex || "#f97316";
  ctx.fillRect(0, 210, 768, 24);

  // Brand Title inside Dark Header
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 42px system-ui, sans-serif";
  ctx.fillText(
    isFelicity ? "Felicitysolar" : sku.brandName,
    56,
    92
  );
  ctx.fillStyle = "#94a3b8";
  ctx.font = "700 22px monospace";
  ctx.fillText(
    `${sku.batteryLabel}  ·  ${sku.voltageSystem}V LiFePO4`,
    56,
    136
  );

  // Small SOC LCD Screen on Right of Header
  ctx.fillStyle = acOn ? "#064e3b" : "#1e293b";
  drawRoundedRect(ctx, 520, 48, 195, 115, 10);
  ctx.fill();
  if (acOn) {
    ctx.fillStyle = "#34d399";
    ctx.font = "900 44px monospace";
    ctx.fillText("94%", 562, 114);
    ctx.font = "700 16px monospace";
    ctx.fillText("BMS OK · 6000 CYC", 536, 146);
  }

  // Subtle Vertical Ribbing on Lower White Body
  ctx.fillStyle = "#e2e8f0";
  for (let i = 0; i < 6; i++) {
    drawRoundedRect(ctx, 72 + i * 112, 310, 62, 350, 12);
    ctx.fill();
  }

  // Bottom Safety Badge
  ctx.fillStyle = "#475569";
  ctx.font = "800 20px system-ui, sans-serif";
  ctx.fillText("GRADE-A LiFePO4 · 85% SAFE DoD · BUILT-IN FIRE GUARD", 92, 718);

  return finalizeTexture(canvas);
}

/**
 * 4. All-in-One Portable Power Station Faceplate (EcoFlow DELTA 2 / RIVER 2 Max & itel PowerTank)
 */
export function buildAllInOneFaceTexture(
  sku: SolarSystemSku,
  acOn: boolean
): THREE.CanvasTexture {
  const { canvas, ctx } = createCanvas(1024, 640);
  const isEcoFlow = sku.brandId === "ecoflow";
  const isBluetti = sku.brandId === "bluetti";

  // Dark Matte Polymer Faceplate
  ctx.fillStyle = isEcoFlow ? "#181a1f" : isBluetti ? "#141b26" : "#1f242d";
  ctx.fillRect(0, 0, 1024, 640);

  // Top Brand & Model Bar
  if (isEcoFlow) {
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "900 34px system-ui, sans-serif";
    ctx.fillText("ECOFLOW", 54, 72);
    ctx.fillStyle = "#06b6d4";
    ctx.font = "800 24px monospace";
    ctx.fillText(sku.modelName.toUpperCase(), 248, 70);
  } else if (isBluetti) {
    ctx.fillStyle = "#0284c7";
    drawRoundedRect(ctx, 48, 34, 210, 50, 10);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px system-ui, sans-serif";
    ctx.fillText("BLUETTI", 80, 70);
    ctx.fillStyle = "#e0f2fe";
    ctx.font = "800 24px monospace";
    ctx.fillText(`${sku.modelName.toUpperCase()} · ${sku.batteryLabel}`, 280, 68);
  } else {
    ctx.fillStyle = "#e11d48";
    drawRoundedRect(ctx, 48, 34, 150, 50, 10);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px system-ui, sans-serif";
    ctx.fillText("itel", 94, 70);
    ctx.fillStyle = "#f1f5f9";
    ctx.font = "800 26px system-ui, sans-serif";
    ctx.fillText(`${sku.modelName} · ${sku.batteryLabel}`, 220, 68);
  }

  // Large Central Smart LCD Display
  ctx.fillStyle = "#05070a";
  drawRoundedRect(ctx, 270, 108, 484, 210, 18);
  ctx.fill();
  ctx.strokeStyle = isEcoFlow ? "#334155" : "#e11d48";
  ctx.lineWidth = 4;
  ctx.stroke();

  if (acOn) {
    // Battery Ring / Percentage
    ctx.fillStyle = "#22c55e";
    ctx.font = "900 72px monospace";
    ctx.fillText("94%", 315, 224);

    ctx.fillStyle = "#38bdf8";
    ctx.font = "700 24px monospace";
    ctx.fillText("IN:  285W", 520, 178);
    ctx.fillStyle = "#fb923c";
    ctx.fillText("OUT: 340W", 520, 224);
    ctx.fillStyle = "#94a3b8";
    ctx.font = "700 20px monospace";
    ctx.fillText("50Hz · LiFePO4", 520, 274);
  } else {
    ctx.fillStyle = "#475569";
    ctx.font = "700 30px monospace";
    ctx.fillText("POWER OFF", 425, 222);
  }

  // Bottom Left: USB-A, Orange Fast Charge USB-A, and USB-C PD 100W Ports
  ctx.fillStyle = "#111318";
  drawRoundedRect(ctx, 54, 360, 420, 220, 18);
  ctx.fill();
  ctx.fillStyle = "#94a3b8";
  ctx.font = "800 18px system-ui, sans-serif";
  ctx.fillText("USB-A / FAST CHARGE / USB-C 100W PD", 78, 396);

  // 4 USB-A slots (2 standard blue/black + 2 orange fast charge for EcoFlow)
  [0, 1, 2, 3].forEach((i) => {
    ctx.fillStyle = i >= 2 ? "#f97316" : "#38bdf8";
    drawRoundedRect(ctx, 84 + i * 76, 426, 52, 24, 4);
    ctx.fill();
  });
  // 2 USB-C PD slots
  [0, 1].forEach((i) => {
    ctx.fillStyle = "#cbd5e1";
    drawRoundedRect(ctx, 110 + i * 120, 488, 66, 22, 11);
    ctx.fill();
  });
  // 12V Car Socket Circle
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(412, 495, 34, 0, Math.PI * 2);
  ctx.stroke();

  // Bottom Right: Universal Grounded AC Output Sockets
  ctx.fillStyle = "#111318";
  drawRoundedRect(ctx, 514, 360, 456, 220, 18);
  ctx.fill();
  ctx.fillStyle = "#94a3b8";
  ctx.font = "800 18px system-ui, sans-serif";
  ctx.fillText(`PURE SINE WAVE AC OUTPUT (${sku.inverterKvaLabel})`, 540, 396);

  // 3 Universal AC Outlet Sockets
  [0, 1, 2].forEach((i) => {
    const sx = 550 + i * 136;
    ctx.fillStyle = "#262b35";
    drawRoundedRect(ctx, sx, 428, 108, 112, 14);
    ctx.fill();
    // Socket pin holes
    ctx.fillStyle = "#05070a";
    ctx.fillRect(sx + 48, 446, 12, 24); // Ground
    ctx.fillRect(sx + 24, 486, 20, 14); // Live
    ctx.fillRect(sx + 64, 486, 20, 14); // Neutral
  });

  return finalizeTexture(canvas);
}

/**
 * 5. Rack-Mounted Pure Sine Wave Inverter Faceplate (Luminous / SMS / Prag)
 */
export function buildRackInverterTexture(
  sku: SolarSystemSku,
  acOn: boolean
): THREE.CanvasTexture {
  const { canvas, ctx } = createCanvas(1024, 480);
  const isLuminous = sku.brandId === "luminous";
  const isPrag = sku.brandId === "prag";

  // Authentic Brand Body Color
  ctx.fillStyle = isLuminous ? "#f1f5f9" : isPrag ? "#e2e8f0" : "#1e293b";
  ctx.fillRect(0, 0, 1024, 480);

  // Brand Accent Top Strip
  ctx.fillStyle = sku.brandAccentHex;
  ctx.fillRect(0, 0, 1024, 34);

  // Brand Logo & Model
  ctx.fillStyle = isLuminous ? "#0369a1" : isPrag ? "#047857" : "#ffffff";
  ctx.font = "900 46px system-ui, sans-serif";
  ctx.fillText(sku.brandName.toUpperCase(), 54, 118);

  ctx.fillStyle = isLuminous || isPrag ? "#475569" : "#94a3b8";
  ctx.font = "700 22px monospace";
  ctx.fillText(`${sku.inverterKvaLabel} PURE SINE WAVE · ${sku.voltageSystem}V`, 54, 158);

  // Central Digital LCD Display
  ctx.fillStyle = "#0f172a";
  drawRoundedRect(ctx, 54, 200, 420, 210, 18);
  ctx.fill();

  ctx.fillStyle = acOn ? "#0c4a6e" : "#1e293b";
  drawRoundedRect(ctx, 82, 228, 364, 154, 10);
  ctx.fill();

  if (acOn) {
    ctx.fillStyle = "#7dd3fc";
    ctx.font = "900 54px monospace";
    ctx.fillText("230V  UPS", 110, 305);
    ctx.fillStyle = "#38bdf8";
    ctx.font = "700 22px monospace";
    ctx.fillText("BATT: 94%  LOAD: OK", 110, 355);
  }

  // Right Side LED Indicator Column (Mains, Charging, Eco/UPS, Overload)
  const indicators = [
    { label: "MAINS ON", active: false, color: "#22c55e" },
    { label: "UPS / INV ON", active: acOn, color: "#22c55e" },
    { label: "CHARGING", active: acOn, color: "#f59e0b" },
    { label: "OVERLOAD", active: false, color: "#ef4444" },
  ];
  indicators.forEach((ind, idx) => {
    const iy = 225 + idx * 48;
    ctx.fillStyle = ind.active ? ind.color : "#64748b";
    ctx.beginPath();
    ctx.arc(545, iy, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isLuminous || isPrag ? "#1e293b" : "#e2e8f0";
    ctx.font = "800 20px system-ui, sans-serif";
    ctx.fillText(ind.label, 574, iy + 7);
  });

  // Front Power / Turbo Switch Badge
  ctx.fillStyle = "#0f172a";
  drawRoundedRect(ctx, 800, 225, 160, 150, 16);
  ctx.fill();
  ctx.fillStyle = acOn ? "#22c55e" : "#475569";
  ctx.beginPath();
  ctx.arc(880, 290, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 18px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("POWER", 880, 356);
  ctx.textAlign = "left";

  return finalizeTexture(canvas);
}

/**
 * 6. Tall 220Ah Tubular / Gel Battery Front Label
 */
export function buildTubularBatteryTexture(
  sku: SolarSystemSku
): THREE.CanvasTexture {
  const { canvas, ctx } = createCanvas(512, 512);
  const isLuminous = sku.brandId === "luminous";
  const isGel = sku.chemistry === "GEL";

  ctx.fillStyle = isGel ? "#272d38" : "#f8fafc";
  ctx.fillRect(0, 0, 512, 512);

  // Brand top stripe (Luminous iconic red-charge / SMS blue / Prag green)
  ctx.fillStyle = isLuminous ? "#dc2626" : sku.brandAccentHex;
  ctx.fillRect(0, 0, 512, 110);

  ctx.fillStyle = "#ffffff";
  ctx.font = "900 40px system-ui, sans-serif";
  ctx.fillText(sku.brandName.toUpperCase(), 34, 72);

  ctx.fillStyle = isGel ? "#f1f5f9" : "#0f172a";
  ctx.font = "900 46px system-ui, sans-serif";
  ctx.fillText(isGel ? "200Ah GEL" : "220Ah", 34, 210);

  ctx.fillStyle = isGel ? "#94a3b8" : "#475569";
  ctx.font = "800 26px system-ui, sans-serif";
  ctx.fillText(isGel ? "DEEP-CYCLE SEALED" : "TALL TUBULAR", 34, 255);

  ctx.fillStyle = isLuminous ? "#dc2626" : sku.brandAccentHex;
  ctx.fillRect(34, 295, 444, 10);

  ctx.fillStyle = isGel ? "#cbd5e1" : "#334155";
  ctx.font = "700 22px monospace";
  ctx.fillText("12V · HEAVY DUTY SOLAR", 34, 350);
  ctx.fillText(
    isGel ? "SAFE DoD: 60%" : "SAFE DoD: 50%",
    34,
    392
  );

  return finalizeTexture(canvas);
}
