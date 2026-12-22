"use client";

import React, { useCallback, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  Lock,
  MessageCircle,
  RefreshCw,
  Save,
  Users,
} from "lucide-react";
import { BRANDS, formatNaira, SolarSystemSku } from "@/lib/brands";

interface AdminLead {
  id: string;
  createdAt: string;
  fullName: string;
  email: string;
  phone: string;
  state: string;
  buyerType: string;
  siteType?: string;
  totalLoadW?: number;
  targetHours?: number;
  selectedSku?: string;
  selectedPanels?: number;
  estimatedPriceNgn?: number;
  status: "new" | "contacted" | "quoted" | "closed";
  notes?: string;
}

export default function AdminPortalPage() {
  const [pin, setPin] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [tab, setTab] = useState<"leads" | "catalog">("leads");

  const [leads, setLeads] = useState<AdminLead[]>([]);
  const [catalog, setCatalog] = useState<SolarSystemSku[]>([]);
  const [extraPanelPrices, setExtraPanelPrices] = useState<Record<number, number>>({});
  const [brandFilter, setBrandFilter] = useState<string>("all");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);

  const loadAdminData = useCallback(async (adminPin: string) => {
    setAuthError(null);
    const [leadsRes, catRes] = await Promise.all([
      fetch("/api/leads", { headers: { "x-admin-pin": adminPin } }),
      fetch("/api/catalog", { cache: "no-store" }),
    ]);

    if (leadsRes.status === 401) {
      setAuthError("Invalid Admin PIN. (Default local PIN: 2026)");
      setAuthenticated(false);
      return;
    }

    if (leadsRes.ok) {
      const lData = await leadsRes.json();
      setLeads(lData.leads ?? []);
    }
    if (catRes.ok) {
      const cData = await catRes.json();
      setCatalog(cData.catalog ?? []);
      setExtraPanelPrices(cData.extraPanelPrices ?? {});
    }
    setAuthenticated(true);
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    await loadAdminData(pin);
  }

  async function handleLeadStatusChange(id: string, status: AdminLead["status"]) {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status } : l))
    );
    await fetch("/api/leads", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-pin": pin,
      },
      body: JSON.stringify({ id, status }),
    });
  }

  function updateLocalSku(
    skuCode: string,
    patch: Partial<Pick<SolarSystemSku, "priceNgn" | "inStock">>
  ) {
    setCatalog((prev) =>
      prev.map((item) => (item.sku === skuCode ? { ...item, ...patch } : item))
    );
  }

  async function handleSaveCatalog() {
    setSaving(true);
    setSaveMsg(null);
    const overrides: Record<string, { priceNgn: number; inStock: boolean }> = {};
    for (const item of catalog) {
      overrides[item.sku] = {
        priceNgn: item.priceNgn,
        inStock: item.inStock,
      };
    }

    const res = await fetch("/api/catalog", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "x-admin-pin": pin,
      },
      body: JSON.stringify({ overrides, extraPanelPrices }),
    });

    setSaving(false);
    if (res.ok) {
      setSaveMsg("Live multi-brand pricing & stock saved!");
      setTimeout(() => setSaveMsg(null), 3000);
    } else {
      setSaveMsg("Failed to save — check PIN.");
    }
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <form
          onSubmit={handleLogin}
          className="studio-card w-full max-w-sm rounded-3xl p-6"
        >
          <div className="mb-4 flex items-center gap-2 text-emerald-800">
            <Lock className="h-5 w-5" />
            <h1 className="text-lg font-black text-stone-900">
              Admin Portal Access
            </h1>
          </div>
          <p className="mb-4 text-xs text-stone-500">
            Manage live multi-brand Naira prices, stock availability, and
            captured Nigerian buyer leads.
          </p>

          {authError && (
            <div className="mb-3 rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-xs font-medium text-rose-700">
              {authError}
            </div>
          )}

          <label className="mb-1.5 block text-xs font-bold text-stone-700">
            Admin PIN
          </label>
          <input
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="Enter PIN (default: 2026)"
            className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-emerald-700 focus:bg-white"
          />

          <button
            type="submit"
            className="mt-4 w-full rounded-xl bg-emerald-800 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700"
          >
            Unlock Portal
          </button>

          <Link
            href="/"
            className="mt-4 flex items-center justify-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-emerald-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to SunGrid Advisor
          </Link>
        </form>
      </div>
    );
  }

  const visibleCatalog =
    brandFilter === "all"
      ? catalog
      : catalog.filter((c) => c.brandId === brandFilter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/"
            className="mb-1 inline-flex items-center gap-1.5 text-xs font-bold text-stone-500 hover:text-emerald-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to SunGrid Advisor
          </Link>
          <h1 className="text-2xl font-black text-stone-900">
            SunGrid NG Admin — CRM &amp; Live Price Manager
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => loadAdminData(pin)}
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-2 text-xs font-bold text-stone-700 hover:border-emerald-700"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
          <button
            type="button"
            onClick={() => setTab("leads")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold ${
              tab === "leads"
                ? "bg-emerald-800 text-white"
                : "border border-stone-200 bg-white text-stone-700"
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            Leads ({leads.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("catalog")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold ${
              tab === "catalog"
                ? "bg-emerald-800 text-white"
                : "border border-stone-200 bg-white text-stone-700"
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            Pricing &amp; Stock ({catalog.length})
          </button>
        </div>
      </div>

      {/* LEADS CRM TAB */}
      {tab === "leads" && (
        <div className="studio-card overflow-hidden rounded-3xl">
          {leads.length === 0 ? (
            <div className="p-10 text-center text-sm text-stone-500">
              No leads captured yet. Complete Step 1 on the main funnel to see
              leads appear here in real time.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-xs">
                <thead className="border-b border-stone-200 bg-stone-50 text-[11px] uppercase text-stone-500">
                  <tr>
                    <th className="px-4 py-3">Buyer</th>
                    <th className="px-4 py-3">Location &amp; Type</th>
                    <th className="px-4 py-3">Load Profile</th>
                    <th className="px-4 py-3">Selected System</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Contact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-stone-50/80">
                      <td className="px-4 py-3">
                        <div className="font-bold text-stone-900">
                          {lead.fullName}
                        </div>
                        <div className="text-[11px] text-stone-500">
                          {lead.phone} · {lead.email || "—"}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-stone-800">
                          {lead.state}
                        </div>
                        <div className="text-[11px] text-stone-500">
                          {lead.buyerType}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono font-semibold text-stone-800">
                        {lead.totalLoadW
                          ? `${lead.totalLoadW}W (${lead.targetHours ?? 6}h)`
                          : "—"}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-bold text-emerald-800">
                          {lead.selectedSku || "Browsing"}
                        </div>
                        {lead.estimatedPriceNgn && (
                          <div className="font-mono text-[11px] text-stone-500">
                            {formatNaira(lead.estimatedPriceNgn)}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={lead.status}
                          onChange={(e) =>
                            handleLeadStatusChange(
                              lead.id,
                              e.target.value as AdminLead["status"]
                            )
                          }
                          className="rounded-lg border border-stone-300 bg-white px-2 py-1 text-xs font-semibold text-stone-800"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="quoted">Quoted</option>
                          <option value="closed">Closed</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <a
                          href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-800 hover:bg-emerald-800 hover:text-white"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          Chat
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* CATALOG PRICING & STOCK MANAGER TAB */}
      {tab === "catalog" && (
        <div className="space-y-5">
          {/* Extra Panel Unit Prices */}
          <div className="studio-card rounded-3xl p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-sm font-extrabold text-stone-900">
                Extra Solar Panel Expansion Unit Prices (₦)
              </h2>
              <button
                type="button"
                disabled={saving}
                onClick={handleSaveCatalog}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-800 px-4 py-2 text-xs font-extrabold text-white hover:bg-emerald-700 disabled:opacity-50"
              >
                <Save className="h-3.5 w-3.5" />
                {saving ? "Saving..." : "Save All Live Prices"}
              </button>
            </div>
            {saveMsg && (
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                {saveMsg}
              </div>
            )}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[200, 330, 450, 550].map((w) => (
                <div key={w}>
                  <label className="mb-1 block text-[11px] font-semibold text-stone-500">
                    {w}W Panel Price (₦)
                  </label>
                  <input
                    type="number"
                    value={extraPanelPrices[w] ?? 0}
                    onChange={(e) =>
                      setExtraPanelPrices((prev) => ({
                        ...prev,
                        [w]: Number(e.target.value),
                      }))
                    }
                    className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 font-mono text-xs font-bold text-stone-900 outline-none focus:border-emerald-700 focus:bg-white"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Brand Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setBrandFilter("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                brandFilter === "all"
                  ? "bg-emerald-800 text-white"
                  : "border border-stone-200 bg-white text-stone-700"
              }`}
            >
              All Brands
            </button>
            {BRANDS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBrandFilter(b.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                  brandFilter === b.id
                    ? "bg-stone-900 text-white"
                    : "border border-stone-200 bg-white text-stone-700"
                }`}
              >
                {b.shortName}
              </button>
            ))}
          </div>

          {/* SKU Table */}
          <div className="studio-card overflow-hidden rounded-3xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] text-left text-xs">
                <thead className="border-b border-stone-200 bg-stone-50 text-[11px] uppercase text-stone-500">
                  <tr>
                    <th className="px-4 py-3">Brand / SKU</th>
                    <th className="px-4 py-3">Specs</th>
                    <th className="px-4 py-3">Base Kit Price (₦)</th>
                    <th className="px-4 py-3">Stock Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {visibleCatalog.map((item) => (
                    <tr key={item.sku} className="hover:bg-stone-50/80">
                      <td className="px-4 py-3">
                        <div className="font-bold text-stone-900">
                          {item.brandName} — {item.modelName}
                        </div>
                        <div className="font-mono text-[10px] text-stone-400">
                          {item.sku}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-stone-600">
                        {item.inverterKvaLabel} · {item.batteryLabel} (
                        {item.chemistry})
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          step={5000}
                          value={item.priceNgn}
                          onChange={(e) =>
                            updateLocalSku(item.sku, {
                              priceNgn: Number(e.target.value),
                            })
                          }
                          className="w-36 rounded-lg border border-stone-300 bg-stone-50 px-2.5 py-1.5 font-mono text-xs font-extrabold text-emerald-800 outline-none focus:border-emerald-700 focus:bg-white"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() =>
                            updateLocalSku(item.sku, { inStock: !item.inStock })
                          }
                          className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                            item.inStock
                              ? "bg-emerald-100 text-emerald-900"
                              : "bg-rose-100 text-rose-700"
                          }`}
                        >
                          {item.inStock ? "In Stock" : "Out of Stock"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
