"use client";

import React, { useState } from "react";
import Link from "next/link";
import { NavIcon } from "@/components/navigation/NavIcon";
import { useNavigation } from "@/components/navigation/NavigationContext";

interface CustomersViewProps {
  locale: string;
  activeTab: "khata" | "profiles" | "credit-limits" | "price-tiers";
}

const TABS = [
  { key: "khata", href: "/customers/khata", en: "Khata Ledger", ur: "کھاتہ و ادھار وصولی" },
  { key: "profiles", href: "/customers/profiles", en: "Directory & NTN", ur: "گاہک ڈائرکٹری اور این ٹی این" },
  { key: "credit-limits", href: "/customers/credit-limits", en: "Credit Limits & Overrides", ur: "ادھار حد و منظوری" },
  { key: "price-tiers", href: "/customers/price-tiers", en: "Wholesale Price Tiers", ur: "مخصوص تھوک قیمتیں" },
] as const;

export function CustomersView({ locale, activeTab }: CustomersViewProps) {
  const isUrdu = locale === "ur-PK";
  const { showToast, setActiveQuickAction } = useNavigation();
  const [search, setSearch] = useState("");
  const [customers, setCustomers] = useState([
    {
      id: "CUST-001",
      name: "Haji Rafiq & Sons",
      market: "Shah Alami Gate 3, Lahore",
      phone: "0300-4829100",
      creditLimit: "PKR 250,000",
      currentBalance: "PKR 184,000",
      utilization: 73,
      status: "Good Standing",
      priceTier: "Tier A (Wholesale Gold)",
      discount: "6.5%",
      ntn: "4819203-1",
    },
    {
      id: "CUST-002",
      name: "Lahore Tech Plaza Distribution",
      market: "Hall Road, Lahore",
      phone: "0321-9988112",
      creditLimit: "PKR 250,000",
      currentBalance: "PKR 312,000",
      utilization: 124,
      status: "Over Limit (Hold)",
      priceTier: "Tier B (Wholesale Standard)",
      discount: "3.5%",
      ntn: "1928374-2",
    },
    {
      id: "CUST-003",
      name: "Faisalabad Electronics Market",
      market: "Katchery Bazar, FSD",
      phone: "0333-5511223",
      creditLimit: "PKR 500,000",
      currentBalance: "PKR 45,000",
      utilization: 9,
      status: "VIP Partner",
      priceTier: "Tier VIP (Max Discount)",
      discount: "10.0%",
      ntn: "8829104-9",
    },
    {
      id: "CUST-004",
      name: "Rawalpindi Mobile Traders",
      market: "Singapore Plaza, Saddar",
      phone: "0345-6677889",
      creditLimit: "PKR 300,000",
      currentBalance: "PKR 120,000",
      utilization: 40,
      status: "Good Standing",
      priceTier: "Tier A (Wholesale Gold)",
      discount: "6.5%",
      ntn: "7728190-3",
    },
  ]);

  const filtered = customers.filter((c) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.market.toLowerCase().includes(q) ||
      c.ntn.includes(q)
    );
  });

  const handleGrantOverride = (id: string, name: string) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, creditLimit: "PKR 400,000", utilization: 78, status: "Override Approved" }
          : c
      )
    );
    showToast(`Credit cap for ${name} raised to PKR 400,000.`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div id="customers-header" className="g-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="g-chip g-chip-blue font-mono">KHATA & RECEIVABLES</span>
            <span className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">
              Customer Directory & Credit Ledger
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-[26px] font-normal text-[#202124] dark:text-[#E8EAED]">
            {isUrdu ? "گاہک ڈائرکٹری اور ادھار کھاتہ لیجر" : "Customers & B2B Khata Ledger"}
          </h1>
          <p className="text-sm text-[#5F6368] dark:text-[#9AA0A6] max-w-2xl">
            {isUrdu
              ? "گاہکوں کا ادھار بیلنس، کریڈٹ لمٹس، این ٹی این ٹیکس پروفائل اور قیمتوں کے درجے۔"
              : "Track customer receivables, credit limits, NTN fiscal profiles, and tiered wholesale pricing."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setActiveQuickAction("khata_entry")}
            className="g-btn-outlined"
          >
            <NavIcon name="ReceiptText" className="w-4 h-4" />
            <span>{isUrdu ? "وصولی درج کریں" : "Record Receipt"}</span>
          </button>
          <Link href={`/${locale}/investor`} className="g-btn-primary">
            <NavIcon name="BookOpenCheck" className="w-4 h-4" />
            <span>{isUrdu ? "انویسٹر والٹ کھاتہ" : "Investor Khata Pool"}</span>
          </Link>
        </div>
      </div>

      {/* Tabbed Card */}
      <div id="customers-table-card" className="g-card overflow-hidden">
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

        <div className="px-6 py-3 border-b border-[#E8EAED] dark:border-[#3C4043] bg-[#F8F9FA]/70 dark:bg-[#292A2D]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-xs font-display text-[#5F6368] dark:text-[#9AA0A6]">
            Showing {filtered.length} wholesale customer accounts
          </span>
          <div className="relative w-full sm:w-72">
            <NavIcon
              name="Search"
              className="w-4 h-4 text-[#5F6368] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customer or NTN..."
              className="g-input h-9 pl-9 text-xs"
            />
          </div>
        </div>

        {/* Tab 1 & 2: Khata Ledger / Directory */}
        {(activeTab === "khata" || activeTab === "profiles") && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-start border-collapse">
              <thead>
                <tr className="g-table-header">
                  <th className="py-3 px-6 text-start">Customer / Shop</th>
                  <th className="py-3 px-4 text-start">Contact & Market</th>
                  <th className="py-3 px-4 text-end">Credit Limit</th>
                  <th className="py-3 px-4 text-end">Khata Balance</th>
                  <th className="py-3 px-4 text-start">Utilization</th>
                  <th className="py-3 px-4 text-start">Price Tier</th>
                  <th className="py-3 px-6 text-end">Standing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EAED] dark:divide-[#3C4043]">
                {filtered.map((c) => {
                  const isOver = c.utilization > 100;
                  return (
                    <tr
                      key={c.id}
                      className="hover:bg-[#F8F9FA] dark:hover:bg-[#292A2D] transition-colors"
                    >
                      <td className="py-3.5 px-6">
                        <div className="font-medium text-[#202124] dark:text-[#E8EAED]">{c.name}</div>
                        <div className="text-xs font-mono text-[#5F6368] dark:text-[#9AA0A6]">
                          NTN: {c.ntn}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="text-sm text-[#202124] dark:text-[#E8EAED]">{c.market}</div>
                        <div className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">{c.phone}</div>
                      </td>
                      <td className="py-3.5 px-4 text-end font-mono text-xs font-medium tabular-nums">
                        {c.creditLimit}
                      </td>
                      <td className="py-3.5 px-4 text-end font-mono text-xs font-medium tabular-nums">
                        <span className={isOver ? "text-[#C5221F] dark:text-[#F28B82]" : "text-[#137333] dark:text-[#81C995]"}>
                          {c.currentBalance}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="w-24 h-1.5 rounded-full bg-[#E8EAED] dark:bg-[#3C4043] overflow-hidden mb-1">
                          <div
                            className={`h-full rounded-full ${
                              isOver
                                ? "bg-[#D93025]"
                                : c.utilization > 70
                                ? "bg-[#F9AB00]"
                                : "bg-[#1E8E3E]"
                            }`}
                            style={{ width: `${Math.min(c.utilization, 100)}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-mono text-[#5F6368] dark:text-[#9AA0A6]">
                          {c.utilization}%
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8]">
                        {c.priceTier}
                      </td>
                      <td className="py-3.5 px-6 text-end">
                        <span className={`g-chip ${isOver ? "g-chip-red" : "g-chip-green"}`}>
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 3: Credit Limits & Overrides */}
        {activeTab === "credit-limits" && (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((c) => {
              const isOver = c.utilization > 100;
              return (
                <div
                  key={c.id}
                  className="p-5 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED]">
                        {c.name}
                      </h3>
                      <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">{c.market}</p>
                    </div>
                    <span className={`g-chip ${isOver ? "g-chip-red" : "g-chip-green"}`}>
                      {c.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#5F6368]">Balance: {c.currentBalance}</span>
                    <span className="text-[#202124] dark:text-[#E8EAED] font-medium">
                      Cap: {c.creditLimit}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#E8EAED] dark:bg-[#3C4043] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${isOver ? "bg-[#D93025]" : "bg-[#1A73E8]"}`}
                      style={{ width: `${Math.min(c.utilization, 100)}%` }}
                    />
                  </div>
                  {isOver && (
                    <div className="pt-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleGrantOverride(c.id, c.name)}
                        className="g-btn-primary h-8 px-4 text-xs"
                      >
                        Approve Credit Override (PKR 400k)
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Tab 4: Wholesale Price Tiers */}
        {activeTab === "price-tiers" && (
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: "Tier VIP (Max Discount)", discount: "10.0%", moq: "500+ units / order", credit: "PKR 500,000 • 45 Days", chip: "g-chip-blue" },
              { name: "Tier A (Wholesale Gold)", discount: "6.5%", moq: "150+ units / order", credit: "PKR 250,000 • 30 Days", chip: "g-chip-green" },
              { name: "Tier B (Wholesale Standard)", discount: "3.5%", moq: "25+ units / order", credit: "PKR 150,000 • 15 Days", chip: "g-chip-neutral" },
            ].map((tier) => (
              <div
                key={tier.name}
                className="p-5 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className={`g-chip ${tier.chip}`}>{tier.discount} Off MSRP</span>
                </div>
                <h3 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
                  {tier.name}
                </h3>
                <div className="space-y-1 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                  <div>MOQ Requirement: <strong className="text-[#202124] dark:text-[#E8EAED]">{tier.moq}</strong></div>
                  <div>Credit Terms: <strong className="text-[#202124] dark:text-[#E8EAED]">{tier.credit}</strong></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
