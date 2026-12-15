"use client";

import React, { useState } from "react";
import Link from "next/link";
import { NavIcon } from "@/components/navigation/NavIcon";
import { useNavigation } from "@/components/navigation/NavigationContext";

export interface SerializedProduct {
  id: string;
  sku: string;
  nameEn: string;
  nameUr: string;
  bulkPrice: number;
  salePrice: number;
  minStockAlert: number;
  categoryName: string;
  stockQty: number;
  primaryWarehouse: string;
  primaryBin: string;
}

export interface SerializedGodown {
  id: string;
  name: string;
  location: string;
  stockQty: number;
  binCount: number;
}

interface InventoryViewProps {
  locale: string;
  activeTab: "tracking" | "transfers" | "batches" | "adjustments";
  products: SerializedProduct[];
  godowns: SerializedGodown[];
}

const TABS = [
  { key: "tracking", href: "/inventory/tracking", en: "Stock Tracking & Bins", ur: "اسٹاک ٹریکنگ اور ریکس" },
  { key: "transfers", href: "/inventory/transfers", en: "Multi-Warehouse Transfers", ur: "گودام در گودام منتقلی" },
  { key: "batches", href: "/inventory/batches", en: "Batch & Expiry Controls", ur: "بیچ نمبر اور ایکسپائری" },
  { key: "adjustments", href: "/inventory/adjustments", en: "Adjustments & Damage", ur: "اسٹاک آڈٹ و ٹوٹ پھوٹ" },
] as const;

export function InventoryView({ locale, activeTab, products, godowns }: InventoryViewProps) {
  const isUrdu = locale === "ur-PK";
  const { showToast, setActiveQuickAction } = useNavigation();
  const [search, setSearch] = useState("");
  const [transfers, setTransfers] = useState([
    {
      id: "TRF-2041",
      item: "Type-C 65W Fast Charging Braided Cable",
      from: "Central Receiving Godown A (Gate 2)",
      to: "Bansanwala Godown B",
      qty: 300,
      status: "Completed",
      time: "Today, 11:20 AM",
    },
    {
      id: "TRF-2040",
      item: "GaN Dual Port Mini Fast Charger 33W",
      from: "Central Receiving Godown A (Gate 2)",
      to: "Rang Mahal Distribution Depot",
      qty: 150,
      status: "In Transit",
      time: "Today, 09:05 AM",
    },
    {
      id: "TRF-2038",
      item: "Original OLED Display Assembly (Pack of 5)",
      from: "Bansanwala Godown B",
      to: "Central Receiving Godown A (Gate 2)",
      qty: 40,
      status: "Completed",
      time: "Yesterday",
    },
  ]);

  const filteredProducts = products.filter((p) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      p.nameEn.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.primaryWarehouse.toLowerCase().includes(q)
    );
  });

  const handleMarkArrived = (id: string) => {
    setTransfers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "Completed" } : t))
    );
    showToast(`Transfer ${id} verified and reconciled into destination bin.`);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div id="inventory-header" className="g-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="g-chip g-chip-blue font-mono">GODOWN OPS</span>
            <span className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">
              Shah Alami Central Storage
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-[26px] font-normal text-[#202124] dark:text-[#E8EAED]">
            {isUrdu ? "انوینٹری و گودام مینیجمنٹ" : "Inventory & Multi-Godown Storage"}
          </h1>
          <p className="text-sm text-[#5F6368] dark:text-[#9AA0A6] max-w-2xl">
            {isUrdu
              ? "اسٹاک لیولز، ریکس ٹریکنگ، بیچ نمبرز اور گودام در گودام منتقلی۔"
              : "Track live SKU stock levels, bin locations, batch lots, and inter-godown transfers."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setActiveQuickAction("stock_transfer")}
            className="g-btn-outlined"
          >
            <NavIcon name="ArrowLeftRight" className="w-4 h-4" />
            <span>{isUrdu ? "اسٹاک منتقلی" : "Transfer Stock"}</span>
          </button>
          <Link href={`/${locale}/sourcing`} className="g-btn-primary">
            <NavIcon name="Plus" className="w-4 h-4" />
            <span>{isUrdu ? "نئی مال لاٹ اندراج" : "New Inward Lot"}</span>
          </Link>
        </div>
      </div>

      {/* Godowns Capacity Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {godowns.map((g) => {
          const capacityPercent = Math.min(Math.round((g.stockQty / 2500) * 100) || 45, 100);
          return (
            <div key={g.id} className="g-card-interactive p-5 space-y-3.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 text-[#1967D2] dark:text-[#8AB4F8] flex items-center justify-center shrink-0">
                    <NavIcon name="Warehouse" className="w-[18px] h-[18px]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED] truncate">
                      {g.name}
                    </h3>
                    <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6] truncate">
                      {g.location}
                    </p>
                  </div>
                </div>
                <span className="g-chip g-chip-green shrink-0">Active</span>
              </div>

              <div className="w-full h-1.5 rounded-full bg-[#E8F0FE] dark:bg-[#3C4043] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#1A73E8] dark:bg-[#8AB4F8]"
                  style={{ width: `${capacityPercent}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                <span>
                  Utilization: {capacityPercent}% ({g.binCount} {g.binCount === 1 ? "bin" : "bins"})
                </span>
                <span className="font-mono font-medium text-[#202124] dark:text-[#E8EAED] tabular-nums whitespace-nowrap">
                  {g.stockQty.toLocaleString()} units
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Google Material Tabs Bar + Active Content Card */}
      <div id="inventory-table-card" className="g-card overflow-hidden">
        <div className="px-6 pt-3 border-b border-[#E8EAED] dark:border-[#3C4043] flex items-center gap-6 overflow-x-auto no-scrollbar">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <Link
                key={tab.key}
                href={`/${locale}${tab.href}`}
                className={`pb-3 text-sm font-display font-medium border-b-2 whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? "border-[#1A73E8] text-[#1A73E8] dark:border-[#8AB4F8] dark:text-[#8AB4F8]"
                    : "border-transparent text-[#5F6368] dark:text-[#9AA0A6] hover:text-[#202124] dark:hover:text-[#E8EAED]"
                }`}
              >
                {isUrdu ? tab.ur : tab.en}
              </Link>
            );
          })}
        </div>

        {activeTab === "tracking" && (
          <div className="px-6 py-3 border-b border-[#E8EAED] dark:border-[#3C4043] bg-[#F8F9FA]/70 dark:bg-[#292A2D]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs font-display text-[#5F6368] dark:text-[#9AA0A6]">
              Showing {filteredProducts.length} of {products.length} tracked SKUs
            </span>
            <div className="w-full sm:w-72 relative">
              <NavIcon
                name="Search"
                className="w-4 h-4 text-[#5F6368] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isUrdu ? "SKU یا نام تلاش کریں..." : "Filter by SKU or product..."}
                className="g-input h-9 pl-9 text-xs"
              />
            </div>
          </div>
        )}

        {/* Tab 1: Stock Tracking & Bins */}
        {activeTab === "tracking" && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-start border-collapse">
              <thead>
                <tr className="g-table-header">
                  <th className="py-3 px-6 text-start">SKU / Product</th>
                  <th className="py-3 px-4 text-start">Godown & Bin</th>
                  <th className="py-3 px-4 text-end">Stock Level</th>
                  <th className="py-3 px-4 text-end">Wholesale / Retail</th>
                  <th className="py-3 px-4 text-start">Status</th>
                  <th className="py-3 px-6 text-end">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EAED] dark:divide-[#3C4043]">
                {filteredProducts.map((p) => {
                  const isLow = p.stockQty < p.minStockAlert;
                  return (
                    <tr
                      key={p.id}
                      className="hover:bg-[#F8F9FA] dark:hover:bg-[#292A2D] transition-colors"
                    >
                      <td className="py-3.5 px-6">
                        <div className="font-medium text-[#202124] dark:text-[#E8EAED]">
                          {isUrdu ? p.nameUr : p.nameEn}
                        </div>
                        <div className="text-xs font-mono text-[#5F6368] dark:text-[#9AA0A6]">
                          {p.sku} • {p.categoryName}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="text-sm text-[#202124] dark:text-[#E8EAED]">
                          {p.primaryWarehouse}
                        </div>
                        <div className="text-xs font-mono text-[#5F6368] dark:text-[#9AA0A6]">
                          {p.primaryBin}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-end font-mono text-xs font-medium tabular-nums whitespace-nowrap">
                        <span className={isLow ? "text-[#B06000]" : "text-[#137333] dark:text-[#81C995]"}>
                          {p.stockQty.toLocaleString()} units
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-end font-mono text-xs tabular-nums whitespace-nowrap">
                        <div className="font-medium text-[#202124] dark:text-[#E8EAED]">
                          PKR {p.bulkPrice.toLocaleString()}
                        </div>
                        <div className="text-[#5F6368] dark:text-[#9AA0A6]">
                          MSRP {p.salePrice.toLocaleString()}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className={`g-chip ${isLow ? "g-chip-amber" : "g-chip-green"}`}>
                          {isLow ? "Low Stock" : "In Stock"}
                        </span>
                      </td>
                      <td className="py-3.5 px-6 text-end whitespace-nowrap">
                        <Link
                          href={`/${locale}/sourcing`}
                          className="g-btn-tonal h-8 px-3 text-xs whitespace-nowrap"
                        >
                          {isUrdu ? "مال منگوائیں" : "Re-order"}
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 2: Multi-Warehouse Transfers */}
        {activeTab === "transfers" && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-start border-collapse">
              <thead>
                <tr className="g-table-header">
                  <th className="py-3 px-6 text-start">Transfer ID</th>
                  <th className="py-3 px-4 text-start">Product Lot</th>
                  <th className="py-3 px-4 text-start">Route (From → To)</th>
                  <th className="py-3 px-4 text-end">Quantity</th>
                  <th className="py-3 px-4 text-start">Status</th>
                  <th className="py-3 px-6 text-end">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EAED] dark:divide-[#3C4043]">
                {transfers.map((trf) => (
                  <tr key={trf.id} className="hover:bg-[#F8F9FA] dark:hover:bg-[#292A2D]">
                    <td className="py-3.5 px-6">
                      <div className="font-mono text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8]">
                        {trf.id}
                      </div>
                      <div className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">{trf.time}</div>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#202124] dark:text-[#E8EAED]">
                      {trf.item}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                      <div>{trf.from}</div>
                      <div className="text-[#1A73E8] dark:text-[#8AB4F8]">→ {trf.to}</div>
                    </td>
                    <td className="py-3.5 px-4 text-end font-mono text-xs font-medium tabular-nums">
                      {trf.qty} units
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`g-chip ${
                          trf.status === "Completed" ? "g-chip-green" : "g-chip-blue"
                        }`}
                      >
                        {trf.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-end">
                      {trf.status !== "Completed" ? (
                        <button
                          type="button"
                          onClick={() => handleMarkArrived(trf.id)}
                          className="g-btn-tonal h-8 px-3 text-xs"
                        >
                          Confirm Receipt
                        </button>
                      ) : (
                        <span className="text-xs text-[#5F6368]">Reconciled</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 3: Batch & Expiry Controls */}
        {activeTab === "batches" && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-start border-collapse">
              <thead>
                <tr className="g-table-header">
                  <th className="py-3 px-6 text-start">Batch / Lot #</th>
                  <th className="py-3 px-4 text-start">Product</th>
                  <th className="py-3 px-4 text-start">Received Date</th>
                  <th className="py-3 px-4 text-start">Warranty / Shelf Life</th>
                  <th className="py-3 px-6 text-end">Audit Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EAED] dark:divide-[#3C4043]">
                {[
                  { lot: "LOT-2026-542", product: "Type-C 65W Braided Cables", date: "Aug 14, 2026", warranty: "12 Months Mill Warranty", status: "QC Passed", chip: "g-chip-green" },
                  { lot: "LOT-2026-539", product: "GaN Dual Port 33W Adapters", date: "Aug 10, 2026", warranty: "18 Months OEM Cover", status: "QC Passed", chip: "g-chip-green" },
                  { lot: "LOT-2026-531", product: "OLED Display Assembly (5-Pack)", date: "Aug 04, 2026", warranty: "6 Months Fragile SLA", status: "Inspection Due", chip: "g-chip-amber" },
                  { lot: "LOT-2026-528", product: "Magnetic Screwdriver 24-in-1", date: "Jul 29, 2026", warranty: "Non-Expiring Hardware", status: "QC Passed", chip: "g-chip-blue" },
                ].map((b) => (
                  <tr key={b.lot} className="hover:bg-[#F8F9FA] dark:hover:bg-[#292A2D]">
                    <td className="py-3.5 px-6 font-mono text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8]">
                      {b.lot}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#202124] dark:text-[#E8EAED]">
                      {b.product}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                      {b.date}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                      {b.warranty}
                    </td>
                    <td className="py-3.5 px-6 text-end">
                      <span className={`g-chip ${b.chip}`}>{b.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 4: Stock Adjustments & Damage */}
        {activeTab === "adjustments" && (
          <div className="p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED]">
                  Damage & Shrinkage Audit Journal
                </h3>
                <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                  All damaged stock write-offs automatically reconcile against vendor claims or OpEx.
                </p>
              </div>
              <button
                type="button"
                onClick={() => showToast("Stock cycle count exported for Shah Alami audit.")}
                className="g-btn-outlined h-9 text-xs"
              >
                <NavIcon name="Download" className="w-4 h-4" />
                <span>Export Audit CSV</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { id: "ADJ-104", item: "OLED Display Panel (Lot #531)", qty: "-2 units", reason: "Transit screen crack — vendor claim filed", loss: "PKR 8,400", chip: "g-chip-red" },
                { id: "ADJ-103", item: "Type-C 65W Cable (Lot #542)", qty: "+15 units", reason: "Over-delivery bonus reconciled at Gate 2", loss: "PKR 0", chip: "g-chip-green" },
                { id: "ADJ-102", item: "GaN 33W Charger (Lot #539)", qty: "-3 units", reason: "Packaging moisture damage in Bay B", loss: "PKR 2,040", chip: "g-chip-amber" },
              ].map((adj) => (
                <div
                  key={adj.id}
                  className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8]">
                      {adj.id}
                    </span>
                    <span className={`g-chip ${adj.chip} font-mono`}>{adj.qty}</span>
                  </div>
                  <p className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED]">
                    {adj.item}
                  </p>
                  <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">{adj.reason}</p>
                  <div className="pt-1 text-xs font-mono text-[#5F6368] dark:text-[#9AA0A6]">
                    Cost impact: <strong className="text-[#202124] dark:text-[#E8EAED]">{adj.loss}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
