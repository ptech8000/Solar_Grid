import { NextRequest, NextResponse } from "next/server";
import {
  getMergedCatalog,
  readCatalogOverrides,
  writeCatalogOverrides,
} from "@/lib/serverStore";

const ADMIN_PIN = process.env.ADMIN_PIN || "2026";

export async function GET() {
  try {
    const data = await getMergedCatalog();
    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    console.error("GET /api/catalog error:", err);
    return NextResponse.json(
      { error: "Failed to load catalog" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const pin = req.headers.get("x-admin-pin");
    if (pin !== ADMIN_PIN) {
      return NextResponse.json({ error: "Unauthorized admin PIN" }, { status: 401 });
    }

    const body = await req.json();
    const current = await readCatalogOverrides();

    if (body.overrides && typeof body.overrides === "object") {
      for (const [sku, entry] of Object.entries(body.overrides)) {
        const e = entry as { priceNgn?: number; inStock?: boolean };
        current.overrides[sku] = {
          ...(current.overrides[sku] ?? {}),
          ...(typeof e.priceNgn === "number" && e.priceNgn > 0
            ? { priceNgn: Math.round(e.priceNgn) }
            : {}),
          ...(typeof e.inStock === "boolean" ? { inStock: e.inStock } : {}),
        };
      }
    }

    if (body.extraPanelPrices && typeof body.extraPanelPrices === "object") {
      for (const [wattKey, price] of Object.entries(body.extraPanelPrices)) {
        const w = Number(wattKey);
        const p = Number(price);
        if (!Number.isNaN(w) && !Number.isNaN(p) && p > 0) {
          current.extraPanelPrices[w] = Math.round(p);
        }
      }
    }

    current.updatedAt = new Date().toISOString();
    await writeCatalogOverrides(current);

    const merged = await getMergedCatalog();
    return NextResponse.json(merged, { status: 200 });
  } catch (err) {
    console.error("PUT /api/catalog error:", err);
    return NextResponse.json(
      { error: "Failed to update catalog" },
      { status: 500 }
    );
  }
}
