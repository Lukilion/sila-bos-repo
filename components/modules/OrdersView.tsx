"use client";

import React, { useState } from "react";
import Link from "next/link";
import { NavIcon } from "@/components/navigation/NavIcon";
import { useNavigation } from "@/components/navigation/NavigationContext";

interface OrdersViewProps {
  locale: string;
  activeTab: "sales" | "purchases" | "dispatches";
}

const TABS = [
  { key: "sales", href: "/orders/sales", en: "Bulk Sales Orders", ur: "ہول سیل سیلز آرڈرز" },
  { key: "purchases", href: "/orders/purchases", en: "Purchase Orders (Lots)", ur: "خریداری لاٹس (پی او)" },
  { key: "dispatches", href: "/orders/dispatches", en: "Dispatch & Delivery Fleet", ur: "ڈسپیچ اور ڈیلیوری ٹریکنگ" },
] as const;

export function OrdersView({ locale, activeTab }: OrdersViewProps) {
  const isUrdu = locale === "ur-PK";
  const { showToast } = useNavigation();
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const [orders, setOrders] = useState([
    {
      id: "ORD-948104",
      customer: "Haji Rafiq & Sons",
      location: "Shah Alami Gate 3, Lahore",
      items: "200x Fast Chargers (Lot #CHG-65W)",
      amount: "PKR 72,000",
      status: "Dispatched",
      tier: "Wholesale Tier A",
      date: "Today, 10:30 AM",
      rider: "Suzuki Pickup #LX-482",
    },
    {
      id: "ORD-948102",
      customer: "Lahore Tech Plaza",
      location: "Hall Road, Lahore",
      items: "50x OLED Displays (Lot #OLED-120)",
      amount: "PKR 84,960",
      status: "Approval Pending",
      tier: "Wholesale Tier B",
      date: "Today, 09:15 AM",
      rider: "Pending Override",
    },
    {
      id: "ORD-948098",
      customer: "Faisalabad Electronics",
      location: "Katchery Bazar, FSD",
      items: "500x Type-C Braided Cables",
      amount: "PKR 140,000",
      status: "Delivered",
      tier: "Bulk Tier VIP",
      date: "Yesterday",
      rider: "Daewoo Cargo #DW-901",
    },
    {
      id: "ORD-948095",
      customer: "Rawalpindi Mobile Hub",
      location: "Singapore Plaza, RWP",
      items: "100x TWS ANC Earbuds",
      amount: "PKR 210,000",
      status: "Delivered",
      tier: "Wholesale Tier A",
      date: "Aug 19, 2026",
      rider: "TCS Freight #TC-881",
    },
  ]);

  const purchaseOrders = [
    { id: "PO-2026-081", vendor: "Shenzhen Direct Logistics", lot: "LOT-5001 • 2,000x Fast Cables", godown: "Central Receiving Godown A", amount: "PKR 560,000", eta: "Arriving Tomorrow", status: "In Customs", chip: "g-chip-blue" },
    { id: "PO-2026-079", vendor: "Guangzhou GaN Electronics", lot: "LOT-4998 • 800x 33W Adapters", godown: "Central Receiving Godown A", amount: "PKR 544,000", eta: "Delivered Aug 18", status: "Received", chip: "g-chip-green" },
    { id: "PO-2026-076", vendor: "Hall Road OEM Displays", lot: "LOT-4992 • 200x OLED Panels", godown: "Bansanwala Godown B", amount: "PKR 840,000", eta: "Delivered Aug 14", status: "QC Verified", chip: "g-chip-green" },
  ];

  const filteredOrders = orders.filter((o) => {
    if (statusFilter !== "all" && o.status !== statusFilter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      o.id.toLowerCase().includes(q) ||
      o.customer.toLowerCase().includes(q) ||
      o.items.toLowerCase().includes(q)
    );
  });

  const handleApproveOrder = (id: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id ? { ...o, status: "Dispatched", rider: "Shah Alami Van #LX-904" } : o
      )
    );
    showToast(`Order ${id} approved and assigned to dispatch fleet.`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div id="orders-header" className="g-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="g-chip g-chip-blue font-mono">B2B DISPATCH & SALES</span>
            <span className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">Order Management System</span>
          </div>
          <h1 className="font-display text-2xl sm:text-[26px] font-normal text-[#202124] dark:text-[#E8EAED]">
            {isUrdu ? "تھوک آرڈرز اور ڈسپیچ ٹریکنگ" : "B2B Orders & Fulfillment"}
          </h1>
          <p className="text-sm text-[#5F6368] dark:text-[#9AA0A6] max-w-2xl">
            {isUrdu
              ? "ہول سیل بلک آرڈرز، ڈیلیوری گاڑیاں اور کسٹم پرائس ٹائرز۔"
              : "Manage bulk sales orders, vendor purchase lots, fleet dispatches, and credit approvals."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link href={`/${locale}/checkout`} className="g-btn-outlined">
            <NavIcon name="ReceiptText" className="w-4 h-4" />
            <span>{isUrdu ? "ٹیکس انوائس" : "FBR Checkout"}</span>
          </Link>
          <Link href={`/${locale}/new-order`} id="orders-new-order-btn" className="g-btn-primary">
            <NavIcon name="Plus" className="w-4 h-4" />
            <span>{isUrdu ? "نیا آرڈر بنائیں" : "New Order"}</span>
          </Link>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="g-card p-5">
          <span className="text-xs font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
            Active Sales Volume
          </span>
          <div className="font-display text-2xl font-normal text-[#202124] dark:text-[#E8EAED] mt-2 tabular-nums">
            PKR 506,960
          </div>
          <span className="text-xs text-[#137333] dark:text-[#81C995] mt-1 inline-block">
            4 active orders in pipeline
          </span>
        </div>
        <div className="g-card p-5">
          <span className="text-xs font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
            Inward Purchase Lots
          </span>
          <div className="font-display text-2xl font-normal text-[#202124] dark:text-[#E8EAED] mt-2 tabular-nums">
            PKR 1,944,000
          </div>
          <span className="text-xs text-[#1A73E8] dark:text-[#8AB4F8] mt-1 inline-block">
            1 lot arriving tomorrow
          </span>
        </div>
        <div className="g-card p-5">
          <span className="text-xs font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
            Fleet On-Time Rate
          </span>
          <div className="font-display text-2xl font-normal text-[#202124] dark:text-[#E8EAED] mt-2 tabular-nums">
            96.4%
          </div>
          <span className="text-xs text-[#5F6368] dark:text-[#9AA0A6] mt-1 inline-block">
            Lahore, FSD, RWP cargo corridors
          </span>
        </div>
      </div>

      {/* Tabbed Orders Container */}
      <div id="orders-table-card" className="g-card overflow-hidden">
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

        {activeTab === "sales" && (
          <div className="px-6 py-3 border-b border-[#E8EAED] dark:border-[#3C4043] bg-[#F8F9FA]/70 dark:bg-[#292A2D]/50 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {["all", "Dispatched", "Approval Pending", "Delivered"].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1 rounded-full text-xs font-display font-medium border cursor-pointer transition-colors whitespace-nowrap ${
                    statusFilter === st
                      ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/20 border-[#D2E3FC] text-[#1967D2] dark:text-[#8AB4F8]"
                      : "border-[#DADCE0] dark:border-[#3C4043] text-[#5F6368] dark:text-[#9AA0A6] hover:bg-[#F1F3F4] dark:hover:bg-[#303134]"
                  }`}
                >
                  {st === "all" ? "All" : st}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-72">
              <NavIcon
                name="Search"
                className="w-4 h-4 text-[#5F6368] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search order or party..."
                className="g-input h-9 pl-9 text-xs"
              />
            </div>
          </div>
        )}

        {/* Tab 1: Bulk Sales Orders */}
        {activeTab === "sales" && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-start border-collapse">
              <thead>
                <tr className="g-table-header">
                  <th className="py-3 px-6 text-start">Order ID</th>
                  <th className="py-3 px-4 text-start">Customer & Location</th>
                  <th className="py-3 px-4 text-start">Items & Tier</th>
                  <th className="py-3 px-4 text-end">Amount</th>
                  <th className="py-3 px-4 text-start">Fleet / Dispatch</th>
                  <th className="py-3 px-6 text-end">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EAED] dark:divide-[#3C4043]">
                {filteredOrders.map((ord) => (
                  <tr
                    key={ord.id}
                    className="hover:bg-[#F8F9FA] dark:hover:bg-[#292A2D] transition-colors"
                  >
                    <td className="py-3.5 px-6">
                      <div className="font-mono text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8]">
                        {ord.id}
                      </div>
                      <div className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">{ord.date}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-[#202124] dark:text-[#E8EAED]">
                        {ord.customer}
                      </div>
                      <div className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">{ord.location}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="text-sm text-[#202124] dark:text-[#E8EAED]">{ord.items}</div>
                      <div className="text-xs text-[#1A73E8] dark:text-[#8AB4F8]">{ord.tier}</div>
                    </td>
                    <td className="py-3.5 px-4 text-end font-mono text-xs font-medium text-[#202124] dark:text-[#E8EAED] whitespace-nowrap tabular-nums">
                      {ord.amount}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                      <div className="flex items-center gap-1.5">
                        <NavIcon name="Truck" className="w-3.5 h-3.5 shrink-0" />
                        <span>{ord.rider}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-6 text-end whitespace-nowrap">
                      {ord.status === "Approval Pending" ? (
                        <button
                          type="button"
                          onClick={() => handleApproveOrder(ord.id)}
                          className="g-btn-tonal h-7 px-3 text-xs whitespace-nowrap"
                        >
                          Approve & Dispatch
                        </button>
                      ) : (
                        <span
                          className={`g-chip ${
                            ord.status === "Delivered" ? "g-chip-green" : "g-chip-blue"
                          }`}
                        >
                          {ord.status}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 2: Purchase Orders */}
        {activeTab === "purchases" && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-start border-collapse">
              <thead>
                <tr className="g-table-header">
                  <th className="py-3 px-6 text-start">PO Number</th>
                  <th className="py-3 px-4 text-start">Vendor / Supplier</th>
                  <th className="py-3 px-4 text-start">Lot Specification</th>
                  <th className="py-3 px-4 text-start">Destination Godown</th>
                  <th className="py-3 px-4 text-end">Value</th>
                  <th className="py-3 px-6 text-end">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EAED] dark:divide-[#3C4043]">
                {purchaseOrders.map((po) => (
                  <tr key={po.id} className="hover:bg-[#F8F9FA] dark:hover:bg-[#292A2D]">
                    <td className="py-3.5 px-6">
                      <div className="font-mono text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8]">
                        {po.id}
                      </div>
                      <div className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">{po.eta}</div>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#202124] dark:text-[#E8EAED]">
                      {po.vendor}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                      {po.lot}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                      {po.godown}
                    </td>
                    <td className="py-3.5 px-4 text-end font-mono text-xs font-medium tabular-nums">
                      {po.amount}
                    </td>
                    <td className="py-3.5 px-6 text-end">
                      <span className={`g-chip ${po.chip}`}>{po.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 3: Dispatch & Delivery Fleet */}
        {activeTab === "dispatches" && (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8]">
                      {ord.id}
                    </span>
                    <span
                      className={`g-chip ${
                        ord.status === "Delivered"
                          ? "g-chip-green"
                          : ord.status === "Dispatched"
                          ? "g-chip-blue"
                          : "g-chip-amber"
                      }`}
                    >
                      {ord.status}
                    </span>
                  </div>
                  <p className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED]">
                    {ord.customer}
                  </p>
                  <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">{ord.location}</p>
                  <div className="pt-1 flex items-center gap-1.5 text-xs text-[#3C4043] dark:text-[#BDC1C6]">
                    <NavIcon name="Truck" className="w-3.5 h-3.5 text-[#1A73E8]" />
                    <span>{ord.rider}</span>
                  </div>
                </div>
                <span className="font-mono text-xs font-medium text-[#202124] dark:text-[#E8EAED] shrink-0">
                  {ord.amount}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
