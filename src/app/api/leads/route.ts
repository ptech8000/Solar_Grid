import { NextRequest, NextResponse } from "next/server";
import {
  LeadRecord,
  readLeads,
  sendTelegramLeadAlert,
  writeLeads,
} from "@/lib/serverStore";

const ADMIN_PIN = process.env.ADMIN_PIN || "2026";

export async function GET(req: NextRequest) {
  try {
    const pin = req.headers.get("x-admin-pin");
    if (pin !== ADMIN_PIN) {
      return NextResponse.json({ error: "Unauthorized admin PIN" }, { status: 401 });
    }
    const leads = await readLeads();
    return NextResponse.json({ leads }, { status: 200 });
  } catch (err) {
    console.error("GET /api/leads error:", err);
    return NextResponse.json({ error: "Failed to load leads" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const fullName = String(body.fullName ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = String(body.email ?? "").trim();
    const state = String(body.state ?? "Lagos").trim();
    const buyerType =
      body.buyerType === "Business/Farm" || body.buyerType === "Installer/Reseller"
        ? body.buyerType
        : "Home";

    if (!fullName || !phone) {
      return NextResponse.json(
        { error: "Full name and phone/WhatsApp number are required." },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const newLead: LeadRecord = {
      id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      createdAt: now,
      updatedAt: now,
      fullName,
      email,
      phone,
      state,
      buyerType,
      siteType: body.siteType ? String(body.siteType) : undefined,
      totalLoadW: typeof body.totalLoadW === "number" ? body.totalLoadW : undefined,
      targetHours: typeof body.targetHours === "number" ? body.targetHours : undefined,
      selectedSku: body.selectedSku ? String(body.selectedSku) : undefined,
      selectedPanels:
        typeof body.selectedPanels === "number" ? body.selectedPanels : undefined,
      estimatedPriceNgn:
        typeof body.estimatedPriceNgn === "number"
          ? body.estimatedPriceNgn
          : undefined,
      status: "new",
    };

    const leads = await readLeads();
    leads.unshift(newLead);
    await writeLeads(leads);

    // Fire-and-forget Telegram alert if configured
    sendTelegramLeadAlert(newLead).catch(() => {});

    return NextResponse.json({ lead: newLead }, { status: 201 });
  } catch (err) {
    console.error("POST /api/leads error:", err);
    return NextResponse.json({ error: "Failed to save lead" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const id = String(body.id ?? "").trim();
    if (!id) {
      return NextResponse.json({ error: "Lead id is required" }, { status: 400 });
    }

    const leads = await readLeads();
    const idx = leads.findIndex((l) => l.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    const pin = req.headers.get("x-admin-pin");
    const isAdmin = pin === ADMIN_PIN;

    const existing = leads[idx];
    const updated: LeadRecord = {
      ...existing,
      updatedAt: new Date().toISOString(),
      ...(body.siteType !== undefined ? { siteType: String(body.siteType) } : {}),
      ...(typeof body.totalLoadW === "number" ? { totalLoadW: body.totalLoadW } : {}),
      ...(typeof body.targetHours === "number" ? { targetHours: body.targetHours } : {}),
      ...(body.selectedSku !== undefined ? { selectedSku: String(body.selectedSku) } : {}),
      ...(typeof body.selectedPanels === "number"
        ? { selectedPanels: body.selectedPanels }
        : {}),
      ...(typeof body.estimatedPriceNgn === "number"
        ? { estimatedPriceNgn: body.estimatedPriceNgn }
        : {}),
      ...(isAdmin &&
      ["new", "contacted", "quoted", "closed"].includes(body.status)
        ? { status: body.status }
        : {}),
      ...(isAdmin && body.notes !== undefined ? { notes: String(body.notes) } : {}),
    };

    leads[idx] = updated;
    await writeLeads(leads);
    return NextResponse.json({ lead: updated }, { status: 200 });
  } catch (err) {
    console.error("PATCH /api/leads error:", err);
    return NextResponse.json({ error: "Failed to update lead" }, { status: 500 });
  }
}
