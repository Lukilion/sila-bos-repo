"use client";

import React from "react";
import Link from "next/link";
import { NavIcon } from "@/components/navigation/NavIcon";
import { useNavigation } from "@/components/navigation/NavigationContext";

interface FinanceViewProps {
  locale: string;
  activeTab: "cashbook" | "invoices" | "payables" | "reconciliation";
}

const TABS = [
  { key: "cashbook", href: "/finance/cashbook", en: "Daily Cash Book (روکڑ)", ur: "روزانہ کیش بک (روکڑ)" },
  { key: "invoices", href: "/finance/invoices", en: "FBR Digital Invoices", ur: "ایف بی آر ڈیجیٹل انوائسز" },
  { key: "payables", href: "/finance/payables", en: "Vendor Payables", ur: "سپلائر ادائیگیاں" },
  { key: "reconciliation", href: "/finance/reconciliation", en: "Bank & Cheques", ur: "بینک اسٹیٹمنٹ و چیکس" },
] as const;

export function FinanceView({ locale, activeTab }: FinanceViewProps) {
  const isUrdu = locale === "ur-PK";
  const { showToast } = useNavigation();

  const entries = [
    { id: "ROK-1092", type: "Credit", description: "Cash Sale (200x Fast Chargers) — Haji Rafiq", amount: "+ PKR 72,000", channel: "Cash Counter (روکڑ)", time: "10:45 AM" },
    { id: "ROK-1091", type: "Debit", description: "Godown Labor & Loading Fleet Charges", amount: "- PKR 4,500", channel: "Petty Cash", time: "09:30 AM" },
    { id: "ROK-1090", type: "Credit", description: "Bank Cheque Receipt #48190 — Faisalabad Wholesalers", amount: "+ PKR 50,000", channel: "Habib Bank Main Account", time: "Yesterday" },
    { id: "ROK-1089", type: "Debit", description: "Inward Lot Clearance (Shenzhen Freight Logistics)", amount: "- PKR 180,000", channel: "Meezan Bank Sourcing", time: "Aug 19, 2026" },
  ];

  const invoices = [
    { id: "INV-849201", posId: "SHAH-ALAMI-POS-01", party: "Haji Rafiq & Sons", net: "PKR 61,017", gst: "PKR 10,983", total: "PKR 72,000", status: "FBR Verified" },
    { id: "INV-849200", posId: "SHAH-ALAMI-POS-01", party: "Lahore Tech Plaza", net: "PKR 72,000", gst: "PKR 12,960", total: "PKR 84,960", status: "FBR Verified" },
    { id: "INV-849198", posId: "SHAH-ALAMI-POS-01", party: "Faisalabad Electronics", net: "PKR 118,644", gst: "PKR 21,356", total: "PKR 140,000", status: "FBR Verified" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div id="finance-header" className="g-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="g-chip g-chip-blue font-mono">CASH FLOW & FISCAL</span>
            <span className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">
              Daily Cash Book & FBR Tax Transmissions
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-[26px] font-normal text-[#202124] dark:text-[#E8EAED]">
            {isUrdu ? "مالیات، کیش بک و ایف بی آر ٹیکس" : "Finance, Cash Book & Invoices"}
          </h1>
          <p className="text-sm text-[#5F6368] dark:text-[#9AA0A6] max-w-2xl">
            {isUrdu
              ? "روزانہ روکڑ کیش بک، بینک اسٹیٹمنٹ، سپلائر ادائیگیاں اور ایف بی آر ڈیجیٹل انوائسز۔"
              : "Monitor cash counters, bank balances, vendor payables, and verified FBR POS fiscal invoices."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link href={`/${locale}/investor`} className="g-btn-outlined">
            <NavIcon name="TrendingUp" className="w-4 h-4" />
            <span>{isUrdu ? "انویسٹر کھاتہ" : "Investor Pool"}</span>
          </Link>
          <Link href={`/${locale}/checkout`} className="g-btn-primary">
            <NavIcon name="ReceiptText" className="w-4 h-4" />
            <span>{isUrdu ? "ایف بی آر انوائس بنائیں" : "Generate FBR Invoice"}</span>
          </Link>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="g-card-interactive p-5 space-y-2">
          <span className="text-xs font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
            {isUrdu ? "نقد رقم (کیش ان ہینڈ)" : "Cash in Hand (Counter)"}
          </span>
          <div className="font-display text-2xl font-normal text-[#137333] dark:text-[#81C995] tabular-nums">
            PKR 485,000
          </div>
          <span className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">Shah Alami Counter #1</span>
        </div>

        <div className="g-card-interactive p-5 space-y-2">
          <span className="text-xs font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
            {isUrdu ? "بینک بیلنس" : "Bank Accounts Total"}
          </span>
          <div className="font-display text-2xl font-normal text-[#1A73E8] dark:text-[#8AB4F8] tabular-nums">
            PKR 3,210,000
          </div>
          <span className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">Meezan + HBL Business Accounts</span>
        </div>

        <div className="g-card-interactive p-5 space-y-2">
          <span className="text-xs font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
            {isUrdu ? "سپلائر واجبات (پے ایبلز)" : "Vendor Payables"}
          </span>
          <div className="font-display text-2xl font-normal text-[#C5221F] dark:text-[#F28B82] tabular-nums">
            PKR 890,000
          </div>
          <span className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">Due within 14 days</span>
        </div>
      </div>

      {/* Tabbed Ledger Card */}
      <div id="finance-journal-card" className="g-card overflow-hidden">
        <div className="px-6 pt-3 border-b border-[#E8EAED] dark:border-[#3C4043] flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 overflow-x-auto">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <Link
                  key={tab.key}
                  href={`/${locale}${tab.href}`}
                  className={`pb-3 text-sm font-display font-medium border-b-2 whitespace-nowrap transition-colors ${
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
        </div>

        {/* Tab 1: Daily Cash Book */}
        {activeTab === "cashbook" && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-start border-collapse">
              <thead>
                <tr className="g-table-header">
                  <th className="py-3 px-6 text-start">Entry ID</th>
                  <th className="py-3 px-4 text-start">Description</th>
                  <th className="py-3 px-4 text-start">Channel / Account</th>
                  <th className="py-3 px-4 text-end">Amount</th>
                  <th className="py-3 px-6 text-end">Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EAED] dark:divide-[#3C4043]">
                {entries.map((e) => (
                  <tr key={e.id} className="hover:bg-[#F8F9FA] dark:hover:bg-[#292A2D]">
                    <td className="py-3.5 px-6">
                      <div className="font-mono text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8]">
                        {e.id}
                      </div>
                      <div className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">{e.time}</div>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#202124] dark:text-[#E8EAED]">
                      {e.description}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                      {e.channel}
                    </td>
                    <td className="py-3.5 px-4 text-end font-mono text-xs font-medium tabular-nums">
                      <span
                        className={
                          e.type === "Credit"
                            ? "text-[#137333] dark:text-[#81C995]"
                            : "text-[#C5221F] dark:text-[#F28B82]"
                        }
                      >
                        {e.amount}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-end">
                      <span className={`g-chip ${e.type === "Credit" ? "g-chip-green" : "g-chip-red"}`}>
                        {e.type}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 2: FBR Digital Invoices */}
        {activeTab === "invoices" && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-start border-collapse">
              <thead>
                <tr className="g-table-header">
                  <th className="py-3 px-6 text-start">FBR Invoice #</th>
                  <th className="py-3 px-4 text-start">B2B Customer</th>
                  <th className="py-3 px-4 text-end">Taxable Net</th>
                  <th className="py-3 px-4 text-end">18% GST</th>
                  <th className="py-3 px-4 text-end">Total Bill</th>
                  <th className="py-3 px-6 text-end">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EAED] dark:divide-[#3C4043]">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-[#F8F9FA] dark:hover:bg-[#292A2D]">
                    <td className="py-3.5 px-6">
                      <div className="font-mono text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8]">
                        {inv.id}
                      </div>
                      <div className="text-[11px] font-mono text-[#5F6368]">{inv.posId}</div>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#202124] dark:text-[#E8EAED]">
                      {inv.party}
                    </td>
                    <td className="py-3.5 px-4 text-end font-mono text-xs tabular-nums">{inv.net}</td>
                    <td className="py-3.5 px-4 text-end font-mono text-xs tabular-nums text-[#5F6368]">
                      {inv.gst}
                    </td>
                    <td className="py-3.5 px-4 text-end font-mono text-xs font-medium tabular-nums">
                      {inv.total}
                    </td>
                    <td className="py-3.5 px-6 text-end">
                      <span className="g-chip g-chip-green">{inv.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 3: Vendor Payables */}
        {activeTab === "payables" && (
          <div className="p-6 space-y-3">
            {[
              { vendor: "Shenzhen Direct Logistics", ref: "PO-2026-081", due: "Due in 6 days", amount: "PKR 560,000", chip: "g-chip-amber" },
              { vendor: "Hall Road OEM Displays", ref: "PO-2026-076", due: "Due in 12 days", amount: "PKR 330,000", chip: "g-chip-blue" },
            ].map((p) => (
              <div
                key={p.ref}
                className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED]">
                      {p.vendor}
                    </h4>
                    <span className={`g-chip ${p.chip}`}>{p.due}</span>
                  </div>
                  <p className="text-xs font-mono text-[#5F6368] mt-0.5">Reference: {p.ref}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-medium text-[#202124] dark:text-[#E8EAED]">
                    {p.amount}
                  </span>
                  <button
                    type="button"
                    onClick={() => showToast(`Payment batch scheduled for ${p.vendor} (${p.amount}).`)}
                    className="g-btn-tonal h-8 px-3 text-xs"
                  >
                    Schedule Payment
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Bank Reconciliation & Cheques */}
        {activeTab === "reconciliation" && (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { bank: "Meezan Bank — Shah Alami Branch", acct: "PK42 MEZN 0002 •••• 8841", balance: "PKR 1,960,000", status: "Reconciled Today" },
              { bank: "Habib Bank (HBL) — Circular Road", acct: "PK19 HABB 0004 •••• 3120", balance: "PKR 1,250,000", status: "1 Cheque Clearing" },
            ].map((b) => (
              <div
                key={b.bank}
                className="p-5 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED]">
                    {b.bank}
                  </h4>
                  <span className="g-chip g-chip-green">{b.status}</span>
                </div>
                <p className="text-xs font-mono text-[#5F6368]">{b.acct}</p>
                <div className="font-display text-xl font-normal text-[#1A73E8] dark:text-[#8AB4F8] pt-1 tabular-nums">
                  {b.balance}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
