import { promises as fs } from "fs";
import path from "path";
import {
  BASE_CATALOG,
  DEFAULT_EXTRA_PANEL_PRICES,
  SolarSystemSku,
} from "./brands";

const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");
const OVERRIDES_FILE = path.join(DATA_DIR, "catalog-overrides.json");

export interface LeadRecord {
  id: string;
  createdAt: string;
  updatedAt: string;
  fullName: string;
  email: string;
  phone: string;
  state: string;
  buyerType: "Home" | "Business/Farm" | "Installer/Reseller";
  siteType?: string;
  totalLoadW?: number;
  targetHours?: number;
  selectedSku?: string;
  selectedPanels?: number;
  estimatedPriceNgn?: number;
  status: "new" | "contacted" | "quoted" | "closed";
  notes?: string;
}

export interface CatalogOverrideEntry {
  priceNgn?: number;
  inStock?: boolean;
}

export interface CatalogOverridesFile {
  overrides: Record<string, CatalogOverrideEntry>;
  extraPanelPrices: Record<number, number>;
  updatedAt: string | null;
}

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function readLeads(): Promise<LeadRecord[]> {
  try {
    const raw = await fs.readFile(LEADS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function writeLeads(leads: LeadRecord[]): Promise<void> {
  await ensureDataDir();
  await fs.writeFile(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
}

export async function readCatalogOverrides(): Promise<CatalogOverridesFile> {
  try {
    const raw = await fs.readFile(OVERRIDES_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return {
      overrides: parsed.overrides ?? {},
      extraPanelPrices: {
        ...DEFAULT_EXTRA_PANEL_PRICES,
        ...(parsed.extraPanelPrices ?? {}),
      },
      updatedAt: parsed.updatedAt ?? null,
    };
  } catch {
    return {
      overrides: {},
      extraPanelPrices: { ...DEFAULT_EXTRA_PANEL_PRICES },
      updatedAt: null,
    };
  }
}

export async function writeCatalogOverrides(
  data: CatalogOverridesFile
): Promise<void> {
  await ensureDataDir();
  await fs.writeFile(OVERRIDES_FILE, JSON.stringify(data, null, 2), "utf-8");
}

export async function getMergedCatalog(): Promise<{
  catalog: SolarSystemSku[];
  extraPanelPrices: Record<number, number>;
  updatedAt: string | null;
}> {
  const file = await readCatalogOverrides();
  const catalog = BASE_CATALOG.map((item) => {
    const ov = file.overrides[item.sku];
    if (!ov) return item;
    return {
      ...item,
      priceNgn: typeof ov.priceNgn === "number" ? ov.priceNgn : item.priceNgn,
      inStock: typeof ov.inStock === "boolean" ? ov.inStock : item.inStock,
    };
  });
  return {
    catalog,
    extraPanelPrices: file.extraPanelPrices,
    updatedAt: file.updatedAt,
  };
}

export async function sendTelegramLeadAlert(lead: LeadRecord): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const text = [
    `☀️ *New NaijaSolar Lead*`,
    `• Name: ${lead.fullName}`,
    `• Phone: ${lead.phone}`,
    `• State: ${lead.state} (${lead.buyerType})`,
    lead.totalLoadW ? `• Load: ${lead.totalLoadW}W (${lead.targetHours ?? 6}h)` : null,
    lead.selectedSku ? `• System: ${lead.selectedSku}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "Markdown",
      }),
    });
  } catch {
    // Non-blocking alert failure
  }
}
