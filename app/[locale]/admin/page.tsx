/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { NavIcon } from "@/components/navigation/NavIcon";

export default async function AdminDashboard({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isUrdu = locale === "ur-PK";

  const [products, warehouses, orders] = await Promise.all([
    prisma.product.findMany({ include: { inventoryBins: true } }),
    prisma.warehouse.findMany({ include: { bins: true } }),
    prisma.order.findMany({ take: 5, orderBy: { createdAt: "desc" }, include: { seller: true } }),
  ]);

  const totalStock = products.reduce(
    (sum: number, p: any) =>
      sum + (p.inventoryBins || []).reduce((iSum: number, inv: any) => iSum + (inv.quantity || 0), 0),
    0
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="g-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="g-chip g-chip-blue font-mono">OPERATIONS CONSOLE</span>
            <span className="g-chip g-chip-green">Live Sync</span>
          </div>
          <h1 className="font-display text-2xl sm:text-[26px] font-normal text-[#202124] dark:text-[#E8EAED]">
            {isUrdu ? "ایڈمن و گودام کنٹرول" : "Operations & Warehouse Admin"}
          </h1>
          <p className="text-sm text-[#5F6368] dark:text-[#9AA0A6]">
            Godown inventory controls, stock allotments, and wholesale order fulfillment oversight.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link href={`/${locale}/inventory`} className="g-btn-outlined">
            <NavIcon name="Warehouse" className="w-4 h-4" />
            <span>Manage Bins</span>
          </Link>
          <Link href={`/${locale}/sudo`} className="g-btn-primary">
            <NavIcon name="ShieldAlert" className="w-4 h-4" />
            <span>IAM Governance</span>
          </Link>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="g-card-interactive p-5 space-y-1.5">
          <span className="text-xs font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
            Managed Godowns
          </span>
          <p className="font-display text-2xl font-normal text-[#202124] dark:text-[#E8EAED] tabular-nums">
            {warehouses.length}
          </p>
        </div>

        <div className="g-card-interactive p-5 space-y-1.5">
          <span className="text-xs font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
            Total Stock Units
          </span>
          <p className="font-display text-2xl font-normal text-[#137333] dark:text-[#81C995] tabular-nums">
            {totalStock.toLocaleString()}
          </p>
        </div>

        <div className="g-card-interactive p-5 space-y-1.5">
          <span className="text-xs font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
            Active Catalog SKUs
          </span>
          <p className="font-display text-2xl font-normal text-[#1A73E8] dark:text-[#8AB4F8] tabular-nums">
            {products.length}
          </p>
        </div>
      </div>

      {/* Detail Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="g-card p-6 space-y-4">
          <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
            Godowns Overview
          </h2>
          <div className="space-y-3">
            {warehouses.map((w: any) => {
              const count = (w.bins || []).reduce((s: number, i: any) => s + (i.quantity || 0), 0);
              return (
                <div
                  key={w.id}
                  className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED]">
                      {w.name}
                    </div>
                    <div className="text-xs text-[#5F6368] dark:text-[#9AA0A6] mt-0.5">
                      {w.location}
                    </div>
                  </div>
                  <span className="g-chip g-chip-blue font-mono shrink-0">
                    {count.toLocaleString()} units
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="g-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
              Latest Wholesale Orders
            </h2>
            <Link
              href={`/${locale}/orders`}
              className="text-xs font-display font-medium text-[#1A73E8] dark:text-[#8AB4F8] hover:underline"
            >
              View all
            </Link>
          </div>
          {orders.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#5F6368] bg-[#F8F9FA] dark:bg-[#292A2D] rounded-xl">
              No orders placed yet.
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((o: any) => (
                <div
                  key={o.id}
                  className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED]">
                      {o.seller?.fullName || "Wholesale Buyer"}
                    </div>
                    <div className="text-xs font-mono text-[#5F6368] dark:text-[#9AA0A6] mt-0.5">
                      {o.orderNumber || `ID: ${String(o.id).slice(-6)}`}
                    </div>
                  </div>
                  <div className="text-end">
                    <div className="font-mono text-sm font-medium text-[#137333] dark:text-[#81C995] tabular-nums">
                      PKR {Number(o.totalAmount || 0).toLocaleString()}
                    </div>
                    <span className="g-chip g-chip-blue mt-1">{o.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
