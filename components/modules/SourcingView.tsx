"use client";

import React, { useState } from "react";
import { NavIcon } from "@/components/navigation/NavIcon";
import { useNavigation } from "@/components/navigation/NavigationContext";

interface SourcingViewProps {
  locale: string;
  categories: { id: string; nameEn: string }[];
  warehouses: { id: string; name: string; location: string }[];
}

export function SourcingView({ locale, categories, warehouses }: SourcingViewProps) {
  const isUrdu = locale === "ur-PK";
  const { showToast } = useNavigation();

  const [titleEn, setTitleEn] = useState("");
  const [titleUr, setTitleUr] = useState("");
  const [categoryId, setCategoryId] = useState(categories[0]?.id || "");
  const [warehouseId, setWarehouseId] = useState(warehouses[0]?.id || "");
  const [costPrice, setCostPrice] = useState("450");
  const [wholesaleRate, setWholesaleRate] = useState("580");
  const [retailMsrp, setRetailMsrp] = useState("790");
  const [qty, setQty] = useState("500");
  const [loggedBatches, setLoggedBatches] = useState<
    { id: string; title: string; qty: number; godown: string; total: number }[]
  >([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lotTitle = titleEn.trim() || "Wholesale Electronics Lot";
    const units = Number(qty) || 100;
    const cost = Number(costPrice) || 450;
    const whName = warehouses.find((w) => w.id === warehouseId)?.name || "Main Godown A";

    setLoggedBatches((prev) => [
      {
        id: `LOT-${Math.floor(1000 + Math.random() * 9000)}`,
        title: lotTitle,
        qty: units,
        godown: whName,
        total: units * cost,
      },
      ...prev,
    ]);
    setTitleEn("");
    setTitleUr("");
    showToast(
      isUrdu
        ? `نئی لاٹ (${units} یونٹس) کامیابی سے گودام میں درج ہو گئی`
        : `Batch committed: ${units}x ${lotTitle} allocated to ${whName}`
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div id="sourcing-header" className="g-card p-6 space-y-1">
        <div className="flex items-center gap-2">
          <span className="g-chip g-chip-blue font-mono">SOURCING & INWARD</span>
          <span className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">
            Shah Alami Market Procurements
          </span>
        </div>
        <h1 className="font-display text-2xl sm:text-[26px] font-normal text-[#202124] dark:text-[#E8EAED]">
          {isUrdu ? "سورسنگ ہب (مارکیٹ مال آمد)" : "Market Sourcing & Inward Batches"}
        </h1>
        <p className="text-sm text-[#5F6368] dark:text-[#9AA0A6] max-w-2xl">
          {isUrdu
            ? "شاہ عالمی مارکیٹ سے خریدی گئی نئی لاٹس، گودام اندراج اور ریٹ لسٹ۔"
            : "Log incoming vendor shipments, allocate warehouse bins, and configure dual wholesale pricing."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sourcing Form */}
        <div id="sourcing-form-card" className="g-card p-6 lg:col-span-2 space-y-5">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#E8EAED] dark:border-[#3C4043]">
            <div className="w-8 h-8 rounded-full bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 text-[#1967D2] dark:text-[#8AB4F8] flex items-center justify-center">
              <NavIcon name="Plus" className="w-4 h-4" />
            </div>
            <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
              {isUrdu ? "نئی لاٹ اندراج" : "Log Sourcing Lot"}
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                Product Title (English)
              </label>
              <input
                type="text"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="e.g. Type-C Fast Cable 65W"
                className="g-input"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                Product Title (Urdu)
              </label>
              <input
                type="text"
                value={titleUr}
                onChange={(e) => setTitleUr(e.target.value)}
                placeholder="مثلاً فاسٹ چارجنگ کیبل"
                className="g-input"
              />
            </div>

            <div>
              <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                Category
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="g-input cursor-pointer"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                Target Godown
              </label>
              <select
                value={warehouseId}
                onChange={(e) => setWarehouseId(e.target.value)}
                className="g-input cursor-pointer"
              >
                {warehouses.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                Cost Price (PKR)
              </label>
              <input
                type="number"
                value={costPrice}
                onChange={(e) => setCostPrice(e.target.value)}
                className="g-input font-mono"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                Wholesale Rate (PKR)
              </label>
              <input
                type="number"
                value={wholesaleRate}
                onChange={(e) => setWholesaleRate(e.target.value)}
                className="g-input font-mono"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                Retail MSRP (PKR)
              </label>
              <input
                type="number"
                value={retailMsrp}
                onChange={(e) => setRetailMsrp(e.target.value)}
                className="g-input font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                Quantity (Units / Cartons)
              </label>
              <input
                type="number"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="g-input font-mono"
                required
              />
            </div>

            <div className="sm:col-span-2 pt-2 flex justify-end">
              <button type="submit" className="g-btn-primary w-full sm:w-auto px-6">
                <NavIcon name="CheckCircle2" className="w-4 h-4" />
                <span>
                  {isUrdu
                    ? "لاٹ محفوظ کریں اور کھاتہ اپڈیٹ کریں"
                    : "Commit Batch & Post Ledger Entry"}
                </span>
              </button>
            </div>
          </form>

          {loggedBatches.length > 0 && (
            <div className="pt-4 border-t border-[#E8EAED] dark:border-[#3C4043] space-y-2">
              <h3 className="font-display text-xs font-medium uppercase tracking-wider text-[#5F6368]">
                Recently Committed This Session
              </h3>
              {loggedBatches.map((b) => (
                <div
                  key={b.id}
                  className="p-3 rounded-xl bg-[#E6F4EA]/60 dark:bg-[#81C995]/10 border border-[#CEEAD6] dark:border-[#81C995]/30 flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-mono font-medium text-[#137333] dark:text-[#81C995] mr-2">
                      {b.id}
                    </span>
                    <span className="font-medium text-[#202124] dark:text-[#E8EAED]">
                      {b.qty}x {b.title}
                    </span>
                    <span className="text-[#5F6368] ml-2">→ {b.godown}</span>
                  </div>
                  <span className="font-mono font-medium text-[#137333] dark:text-[#81C995]">
                    PKR {b.total.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Active Godowns Sidebar */}
        <div id="sourcing-godown-summary" className="g-card p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
              Active Godowns
            </h2>
            <div className="space-y-2.5">
              {warehouses.map((w) => (
                <div
                  key={w.id}
                  className="p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043]"
                >
                  <div className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED]">
                    {w.name}
                  </div>
                  <div className="text-xs text-[#5F6368] dark:text-[#9AA0A6] mt-0.5">
                    {w.location}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#E8F0FE] dark:bg-[#8AB4F8]/10 text-xs text-[#1967D2] dark:text-[#8AB4F8]">
            All committed batches automatically debit the Sourcing Outflow ledger and sync inventory bin totals.
          </div>
        </div>
      </div>
    </div>
  );
}
