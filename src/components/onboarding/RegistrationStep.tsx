"use client";

import React, { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { BRANDS } from "@/lib/brands";
import { NIGERIAN_STATES } from "@/lib/sizing";
import { useSolarStudioStore } from "@/store/useSolarStudioStore";

const BUYER_TYPES = ["Home", "Business/Farm", "Installer/Reseller"] as const;

export function RegistrationStep() {
  const { buyer, setBuyer, setLeadId, setStep } = useSolarStudioStore();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!buyer.fullName.trim() || !buyer.phone.trim()) {
      setError("Please enter your full name and WhatsApp / phone number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buyer),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.lead?.id) setLeadId(data.lead.id);
      }
    } catch {
      // Proceed on slow networks
    } finally {
      setSubmitting(false);
      setStep(2);
    }
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-10 sm:py-14">
      <div className="mb-7 text-center">
        <h1 className="text-3xl font-black tracking-tight text-stone-900 sm:text-4xl">
          Size &amp; Compare{" "}
          <span className="text-emerald-800">{BRANDS.length} Solar Brands</span>
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Real LiFePO4 vs Tubular runtime math, live Nigerian prices, and 3D hardware showroom.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="studio-card rounded-3xl p-6 sm:p-7"
      >
        {error && (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-stone-700">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={buyer.fullName}
                onChange={(e) => setBuyer({ fullName: e.target.value })}
                placeholder="e.g. Amina Bello"
                className="w-full rounded-xl border border-stone-300 bg-stone-50/50 px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-400 outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-stone-700">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={buyer.phone}
                onChange={(e) => setBuyer({ phone: e.target.value })}
                placeholder="0803 123 4567"
                className="w-full rounded-xl border border-stone-300 bg-stone-50/50 px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-400 outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="mb-1 flex items-center gap-1 text-xs font-bold text-stone-700">
                <MapPin className="h-3.5 w-3.5 text-orange-600" />
                State *
              </label>
              <select
                value={buyer.state}
                onChange={(e) => setBuyer({ state: e.target.value })}
                className="w-full rounded-xl border border-stone-300 bg-stone-50/50 px-3 py-2.5 text-sm font-medium text-stone-900 outline-none focus:border-emerald-700 focus:bg-white"
              >
                {NIGERIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-stone-700">
                Email (Optional)
              </label>
              <input
                type="email"
                value={buyer.email}
                onChange={(e) => setBuyer({ email: e.target.value })}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-stone-300 bg-stone-50/50 px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-400 outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            {BUYER_TYPES.map((type) => {
              const active = buyer.buyerType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setBuyer({ buyerType: type })}
                  className={`rounded-xl border px-2 py-2 text-xs font-bold transition ${
                    active
                      ? "border-emerald-700 bg-emerald-50 text-emerald-900"
                      : "border-stone-200 bg-stone-50/60 text-stone-600 hover:bg-white"
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-emerald-700 disabled:opacity-60"
        >
          {submitting ? "Saving..." : "Start Sizing"}
          <ArrowRight className="h-4 w-4" />
        </button>

        <div className="mt-3 text-center">
          <button
            type="button"
            onClick={() => setStep(2)}
            className="text-xs font-bold text-stone-500 hover:text-emerald-800"
          >
            Skip to Sizing →
          </button>
        </div>
      </form>
    </div>
  );
}
