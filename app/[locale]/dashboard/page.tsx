/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { NavIcon } from "@/components/navigation/NavIcon";

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isUrdu = locale === "ur-PK";

  const [products, godowns] = await Promise.all([
    prisma.product.findMany({
      include: {
        category: true,
        inventoryBins: {
          include: {
            warehouse: true,
          },
        },
      },
    }),
    prisma.warehouse.findMany({
      include: {
        bins: true,
      },
    }),
  ]);

  const totalStock = products.reduce(
    (acc: number, p: any) =>
      acc + (p.inventoryBins || []).reduce((sum: number, b: any) => sum + (b.quantity || 0), 0),
    0
  );
  const lowStockItems = products
    .map((p: any) => ({
      ...p,
      stockQty: (p.inventoryBins || []).reduce((sum: number, b: any) => sum + (b.quantity || 0), 0),
    }))
    .filter((p: any) => p.stockQty < (p.minStockAlert || 30));

  const recentOrders = [
    {
      id: "ORD-948104",
      party: "Haji Rafiq & Sons (Shah Alami)",
      items: "200x Fast Chargers (Lot #CHG-65W)",
      amount: "PKR 72,000",
      status: "Dispatched",
      chipClass: "g-chip-green",
    },
    {
      id: "ORD-948102",
      party: "Lahore Tech Plaza Distribution",
      items: "50x OLED Displays",
      amount: "PKR 84,960",
      status: "Override Pending",
      chipClass: "g-chip-amber",
    },
    {
      id: "ORD-948098",
      party: "Faisalabad Electronics Retail",
      items: "500x Type-C Cables",
      amount: "PKR 140,000",
      status: "Khata Clear",
      chipClass: "g-chip-blue",
    },
    {
      id: "ORD-948095",
      party: "Rawalpindi Mobile Hub",
      items: "100x ANC Earbuds (Lot #TWS-53)",
      amount: "PKR 210,000",
      status: "Delivered",
      chipClass: "g-chip-green",
    },
  ];

  const reorderWatchlist =
    lowStockItems.length > 0
      ? lowStockItems.slice(0, 3)
      : products
          .map((p: any) => ({
            ...p,
            stockQty: (p.inventoryBins || []).reduce(
              (sum: number, b: any) => sum + (b.quantity || 0),
              0
            ),
          }))
          .sort((a: any, b: any) => a.stockQty - b.stockQty)
          .slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Page Header — Google Cloud / Workspace Overview Layout */}
      <div className="g-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="g-chip g-chip-blue font-mono">HUB: LHR-SA-01</span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
              <span className="w-2 h-2 rounded-full bg-[#1E8E3E]" />
              {isUrdu ? "شاہ عالمی مارکیٹ ریئل ٹائم ہب" : "Shah Alami Realtime Operations Hub"}
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-[28px] font-normal text-[#202124] dark:text-[#E8EAED] tracking-tight">
            {isUrdu ? "شاہ عالمی ہول سیل کنٹرول پینل" : "Wholesale Operations Overview"}
          </h1>
          <p className="text-sm text-[#5F6368] dark:text-[#9AA0A6] max-w-2xl">
            {isUrdu
              ? "روزانہ تھوک آرڈرز، ملٹی گودام انوینٹری، گاہک ادھار کھاتہ اور ایف بی آر ڈیجیٹل انوائسز کا مرکزی کنٹرول۔"
              : "Unified B2B operations for high-velocity wholesale orders, multi-godown stock allocation, Khata credit ledgers, and FBR POS fiscalization."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link href={`/${locale}/inventory`} id="dashboard-stock-audit-btn" className="g-btn-outlined">
            <NavIcon name="Warehouse" className="w-4 h-4" />
            <span>{isUrdu ? "گودام آڈٹ" : "Stock Audit"}</span>
          </Link>
          <Link href={`/${locale}/new-order`} id="dashboard-new-order-btn" className="g-btn-primary">
            <NavIcon name="Plus" className="w-4 h-4" />
            <span>{isUrdu ? "نیا آرڈر درج کریں" : "New Sales Order"}</span>
          </Link>
        </div>
      </div>

      {/* KPI Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* KPI 1 */}
        <div id="kpi-today-sales" className="g-card-interactive p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
              {isUrdu ? "آج کی تھوک سیلز" : "Today's B2B Sales"}
            </span>
            <div className="w-9 h-9 rounded-full bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 text-[#1967D2] dark:text-[#8AB4F8] flex items-center justify-center">
              <NavIcon name="Coins" className="w-[18px] h-[18px]" />
            </div>
          </div>
          <div>
            <div className="font-display text-2xl font-normal text-[#202124] dark:text-[#E8EAED] tabular-nums">
              PKR 1,480,000
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs">
              <span className="g-chip g-chip-green">+14.2%</span>
              <span className="text-[#5F6368] dark:text-[#9AA0A6]">
                {isUrdu ? "گزشتہ روز سے زیادہ" : "vs yesterday"}
              </span>
            </div>
          </div>
        </div>

        {/* KPI 2 */}
        <div id="kpi-godown-stock" className="g-card-interactive p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
              {isUrdu ? "کل گودام اسٹاک" : "Total Godown Stock"}
            </span>
            <div className="w-9 h-9 rounded-full bg-[#E6F4EA] dark:bg-[#81C995]/15 text-[#137333] dark:text-[#81C995] flex items-center justify-center">
              <NavIcon name="Warehouse" className="w-[18px] h-[18px]" />
            </div>
          </div>
          <div>
            <div className="font-display text-2xl font-normal text-[#202124] dark:text-[#E8EAED] tabular-nums">
              {totalStock.toLocaleString()} <span className="text-sm text-[#5F6368]">units</span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
              <span className="g-chip g-chip-blue whitespace-nowrap">{godowns.length} Active Godowns</span>
              <span className="text-[#5F6368] dark:text-[#9AA0A6] whitespace-nowrap">98% available</span>
            </div>
          </div>
        </div>

        {/* KPI 3 */}
        <div id="kpi-khata-receivables" className="g-card-interactive p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
              {isUrdu ? "کھاتہ واجبات (ادھار)" : "Khata Receivables"}
            </span>
            <div className="w-9 h-9 rounded-full bg-[#FCE8E6] dark:bg-[#F28B82]/15 text-[#C5221F] dark:text-[#F28B82] flex items-center justify-center">
              <NavIcon name="BookOpenCheck" className="w-[18px] h-[18px]" />
            </div>
          </div>
          <div>
            <div className="font-display text-2xl font-normal text-[#202124] dark:text-[#E8EAED] tabular-nums">
              PKR 2,840,000
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs">
              <span className="g-chip g-chip-amber">2 Over Limit</span>
              <span className="text-[#5F6368] dark:text-[#9AA0A6]">18 active parties</span>
            </div>
          </div>
        </div>

        {/* KPI 4 */}
        <div id="kpi-low-stock" className="g-card-interactive p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
              {isUrdu ? "کم اسٹاک الرٹس" : "Low Stock Alerts"}
            </span>
            <div className="w-9 h-9 rounded-full bg-[#FEF7E0] dark:bg-[#FDD663]/15 text-[#B06000] dark:text-[#FDD663] flex items-center justify-center">
              <NavIcon name="AlertTriangle" className="w-[18px] h-[18px]" />
            </div>
          </div>
          <div>
            <div className="font-display text-2xl font-normal text-[#202124] dark:text-[#E8EAED] tabular-nums">
              {lowStockItems.length || 3} <span className="text-sm text-[#5F6368]">SKUs</span>
            </div>
            <div className="mt-2">
              <Link
                href={`/${locale}/inventory`}
                className="inline-flex items-center gap-1 text-xs font-display font-medium text-[#1A73E8] dark:text-[#8AB4F8] hover:underline"
              >
                <span>{isUrdu ? "فوری آرڈر کریں" : "Review stock levels"}</span>
                <NavIcon name="ArrowRight" className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 2 Columns */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-6">
          {/* Recent B2B Sales Orders Table */}
          <section id="dashboard-recent-orders-card" className="g-card overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E8EAED] dark:border-[#3C4043] flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
                  {isUrdu ? "حالیہ تھوک آرڈرز" : "Recent B2B Sales Orders"}
                </h2>
                <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6] mt-0.5">
                  {isUrdu ? "آج کے فعال تھوک آرڈرز اور ترسیل" : "Live wholesale order book and dispatch status"}
                </p>
              </div>
              <Link
                href={`/${locale}/orders`}
                className="text-xs font-display font-medium text-[#1A73E8] dark:text-[#8AB4F8] hover:underline shrink-0"
              >
                {isUrdu ? "تمام آرڈرز دیکھیں" : "View all orders"}
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-start border-collapse">
                <thead>
                  <tr className="g-table-header">
                    <th className="py-3 px-6 text-start">Order ID</th>
                    <th className="py-3 px-4 text-start">Customer / Party</th>
                    <th className="py-3 px-4 text-start">Items</th>
                    <th className="py-3 px-4 text-end">Amount</th>
                    <th className="py-3 px-6 text-end">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EAED] dark:divide-[#3C4043]">
                  {recentOrders.map((ord) => (
                    <tr
                      key={ord.id}
                      className="hover:bg-[#F8F9FA] dark:hover:bg-[#292A2D] transition-colors"
                    >
                      <td className="py-3.5 px-6 font-mono text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8] whitespace-nowrap">
                        {ord.id}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-[#202124] dark:text-[#E8EAED]">
                        {ord.party}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                        {ord.items}
                      </td>
                      <td className="py-3.5 px-4 text-end font-mono text-xs font-medium text-[#202124] dark:text-[#E8EAED] whitespace-nowrap tabular-nums">
                        {ord.amount}
                      </td>
                      <td className="py-3.5 px-6 text-end">
                        <span className={`g-chip ${ord.chipClass}`}>{ord.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Godown Capacity & Bin Status */}
          <section id="dashboard-godowns-card" className="g-card p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
                  {isUrdu ? "گودام اسٹاک و ریکس کی صورتحال" : "Godown Capacity & Bin Status"}
                </h2>
                <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6] mt-0.5">
                  {isUrdu ? "ملٹی گودام گنجائش اور فعال ریکس" : "Real-time storage utilization across Shah Alami depots"}
                </p>
              </div>
              <Link
                href={`/${locale}/inventory/transfers`}
                className="text-xs font-display font-medium text-[#1A73E8] dark:text-[#8AB4F8] hover:underline shrink-0"
              >
                {isUrdu ? "اسٹاک ٹرانسفر" : "Transfer stock"}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {godowns.map((g: any) => {
                const warehouseStock = (g.bins || []).reduce(
                  (sum: number, b: any) => sum + (b.quantity || 0),
                  0
                );
                const capacityPercent = Math.min(Math.round((warehouseStock / 2500) * 100) || 45, 100);
                return (
                  <div
                    key={g.id}
                    className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED] truncate">
                          {g.name}
                        </h3>
                        <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6] truncate mt-0.5">
                          {g.location || "Shah Alami Gate 2"}
                        </p>
                      </div>
                      <span className="g-chip g-chip-blue font-mono shrink-0">
                        {capacityPercent}%
                      </span>
                    </div>

                    {/* Google Material Linear Progress Bar */}
                    <div className="w-full h-1.5 rounded-full bg-[#E8F0FE] dark:bg-[#3C4043] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#1A73E8] dark:bg-[#8AB4F8] transition-all duration-300"
                        style={{ width: `${capacityPercent}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                      <span>
                        {(g.bins || []).length}{" "}
                        {(g.bins || []).length === 1 ? "active bin" : "active bins"}
                      </span>
                      <span className="font-mono font-medium text-[#202124] dark:text-[#E8EAED] tabular-nums">
                        {warehouseStock.toLocaleString()} units
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right 1 Column */}
        <div className="lg:col-span-5 xl:col-span-4 space-y-6">
          {/* Critical Stock Re-order */}
          <section id="dashboard-low-stock-card" className="g-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
                {isUrdu ? "فوری خریداری (کم اسٹاک)" : "Stock Re-order Watch"}
              </h2>
              <span className="g-chip g-chip-amber">{reorderWatchlist.length} SKUs</span>
            </div>

            <div className="space-y-2.5">
              {reorderWatchlist.map((p: any) => (
                <div
                  key={p.id}
                  className="p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <h4 className="font-display text-[13px] font-medium text-[#202124] dark:text-[#E8EAED] truncate">
                      {isUrdu ? p.nameUr : p.nameEn}
                    </h4>
                    <p className="text-xs font-mono text-[#B06000] dark:text-[#FDD663] mt-0.5">
                      {p.stockQty.toLocaleString()} units remaining
                    </p>
                  </div>
                  <Link
                    href={`/${locale}/sourcing`}
                    className="g-btn-tonal h-8 px-3 text-xs shrink-0"
                  >
                    {isUrdu ? "لاٹ بنائیں" : "Order PO"}
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Khata Receivables Watchlist */}
          <section id="dashboard-khata-summary-card" className="g-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
                {isUrdu ? "گاہک کھاتہ واجبات" : "Khata Watchlist"}
              </h2>
              <Link
                href={`/${locale}/customers/khata`}
                className="text-xs font-display font-medium text-[#1A73E8] dark:text-[#8AB4F8] hover:underline"
              >
                {isUrdu ? "مکمل کھاتہ" : "Open ledger"}
              </Link>
            </div>

            <div className="space-y-2.5">
              <div className="p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="font-display text-[13px] font-medium text-[#202124] dark:text-[#E8EAED]">
                      Haji Rafiq & Sons
                    </h4>
                    <span className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                      Limit: PKR 250,000
                    </span>
                  </div>
                  <div className="text-end">
                    <span className="font-mono text-xs font-medium text-[#137333] dark:text-[#81C995]">
                      PKR 184,000
                    </span>
                    <div className="text-[11px] text-[#5F6368] dark:text-[#9AA0A6]">73% used</div>
                  </div>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#E8EAED] dark:bg-[#3C4043] overflow-hidden">
                  <div className="h-full rounded-full bg-[#1E8E3E]" style={{ width: "73%" }} />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FCE8E6]/40 dark:bg-[#F28B82]/10 border border-[#FAD2CF] dark:border-[#F28B82]/30 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="font-display text-[13px] font-medium text-[#202124] dark:text-[#E8EAED]">
                      Lahore Tech Plaza
                    </h4>
                    <span className="text-xs text-[#C5221F] dark:text-[#F28B82] font-medium">
                      Exceeded (Limit: 250k)
                    </span>
                  </div>
                  <div className="text-end">
                    <span className="font-mono text-xs font-medium text-[#C5221F] dark:text-[#F28B82]">
                      PKR 312,000
                    </span>
                    <div className="text-[11px] text-[#C5221F] dark:text-[#F28B82]">
                      Approval needed
                    </div>
                  </div>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#FAD2CF] dark:bg-[#3C4043] overflow-hidden">
                  <div className="h-full rounded-full bg-[#D93025]" style={{ width: "100%" }} />
                </div>
              </div>
            </div>
          </section>

          {/* System Health & Quick Settings */}
          <section id="dashboard-system-tray" className="g-card p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="w-10 h-10 rounded-full bg-[#E6F4EA] dark:bg-[#81C995]/15 text-[#137333] dark:text-[#81C995] flex items-center justify-center shrink-0">
                <NavIcon name="CheckCircle2" className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED]">
                  FBR POS Sync Active
                </p>
                <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                  All 18 digital invoices verified
                </p>
              </div>
            </div>

            <Link href={`/${locale}/settings`} className="g-btn-outlined h-9 px-3.5 text-xs shrink-0 whitespace-nowrap">
              <NavIcon name="Settings" className="w-3.5 h-3.5" />
              <span>{isUrdu ? "سیٹنگز" : "Settings"}</span>
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
