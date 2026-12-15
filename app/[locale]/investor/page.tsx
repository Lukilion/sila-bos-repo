/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { prisma } from "@/lib/prisma";
import { InvestorDividendButton } from "@/components/modules/InvestorDividendButton";

const formatLedgerType = (type: string) =>
  (type || "")
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char: string) => char.toUpperCase());

export default async function InvestorKhataPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isUrdu = locale === "ur-PK";

  const [transactions, investments] = await Promise.all([
    prisma.transactionLedger.findMany({
      take: 15,
      orderBy: { createdAt: "desc" },
      include: { user: true, order: true },
    }),
    prisma.investment.findMany({
      where: { active: true },
      include: { investor: true },
    }),
  ]);

  const inflowTypes: string[] = ["INVESTOR_POOL", "SELLER_INFLOW"];
  const outflowTypes: string[] = [
    "PROCUREMENT_OUTFLOW",
    "OPERATIONAL_EXPENSE",
    "COMMISSION_PAYOUT",
  ];

  const totalInflows = transactions
    .filter((t: any) => inflowTypes.includes(t.type))
    .reduce((sum: number, t: any) => sum + Number(t.credit || 0), 0);

  const totalOutflows = transactions
    .filter((t: any) => outflowTypes.includes(t.type))
    .reduce((sum: number, t: any) => sum + Number(t.debit || 0), 0);

  const netBalance = totalInflows - totalOutflows;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="g-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="g-chip g-chip-blue font-mono">TRIPLE-ENTRY VAULT</span>
            <span className="g-chip g-chip-green">Reconciled</span>
          </div>
          <h1 className="font-display text-2xl sm:text-[26px] font-normal text-[#202124] dark:text-[#E8EAED]">
            {isUrdu ? "کھاتہ اور انویسٹر پول" : "Triple-Entry Khata & Investor Pool"}
          </h1>
          <p className="text-sm text-[#5F6368] dark:text-[#9AA0A6]">
            {isUrdu
              ? "شاہ عالمی کاروباری کھاتہ، منافع کی تقسیم اور ڈیجیٹل آڈٹ ٹریل"
              : "Immutable ledger trail, working capital pools, and automated partner dividend distribution."}
          </p>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="g-card-interactive p-5 space-y-1.5">
          <span className="text-xs font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
            Total Inflow Deposits
          </span>
          <p className="font-display text-2xl font-normal text-[#137333] dark:text-[#81C995] tabular-nums">
            PKR {totalInflows.toLocaleString()}
          </p>
        </div>

        <div className="g-card-interactive p-5 space-y-1.5">
          <span className="text-xs font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
            Procurement & OpEx Outflow
          </span>
          <p className="font-display text-2xl font-normal text-[#C5221F] dark:text-[#F28B82] tabular-nums">
            PKR {totalOutflows.toLocaleString()}
          </p>
        </div>

        <div className="g-card-interactive p-5 space-y-1.5">
          <span className="text-xs font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
            Net Vault Balance
          </span>
          <p className="font-display text-2xl font-normal text-[#1A73E8] dark:text-[#8AB4F8] tabular-nums">
            PKR {netBalance.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Ledger Postings */}
        <div className="g-card overflow-hidden lg:col-span-2">
          <div className="px-6 py-4 border-b border-[#E8EAED] dark:border-[#3C4043]">
            <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
              {isUrdu ? "حالیہ کھاتہ اندراجات" : "Recent Ledger Postings"}
            </h2>
          </div>

          {transactions.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#5F6368]">
              No transactions recorded in this accounting cycle.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-start border-collapse">
                <thead>
                  <tr className="g-table-header">
                    <th className="py-3 px-6 text-start">Type</th>
                    <th className="py-3 px-4 text-start">Details</th>
                    <th className="py-3 px-4 text-end">Debit</th>
                    <th className="py-3 px-4 text-end">Credit</th>
                    <th className="py-3 px-6 text-end">Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EAED] dark:divide-[#3C4043]">
                  {transactions.map((tx: any) => (
                    <tr key={tx.id} className="hover:bg-[#F8F9FA] dark:hover:bg-[#292A2D]">
                      <td className="py-3.5 px-6">
                        <span className="g-chip g-chip-blue">{formatLedgerType(tx.type)}</span>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#5F6368] dark:text-[#9AA0A6] max-w-xs truncate">
                        {tx.description || tx.order?.orderNumber || tx.user?.fullName || "Ledger entry"}
                      </td>
                      <td className="py-3.5 px-4 text-end font-mono text-xs text-[#C5221F] dark:text-[#F28B82] tabular-nums whitespace-nowrap">
                        {Number(tx.debit || 0) > 0 ? `PKR ${Number(tx.debit).toLocaleString()}` : "—"}
                      </td>
                      <td className="py-3.5 px-4 text-end font-mono text-xs text-[#137333] dark:text-[#81C995] tabular-nums whitespace-nowrap">
                        {Number(tx.credit || 0) > 0 ? `PKR ${Number(tx.credit).toLocaleString()}` : "—"}
                      </td>
                      <td className="py-3.5 px-6 text-end font-mono text-xs font-medium text-[#202124] dark:text-[#E8EAED] tabular-nums whitespace-nowrap">
                        PKR {Number(tx.balance || 0).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Active Investor Stakes */}
        <div className="g-card p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
              {isUrdu ? "انویسٹر پارٹنر شپ پول" : "Active Investor Stakes"}
            </h2>
            {investments.length === 0 ? (
              <p className="text-sm text-[#5F6368]">No investor stakes configured.</p>
            ) : (
              <div className="space-y-3">
                {investments.map((inv: any) => (
                  <div
                    key={inv.id}
                    className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED] truncate">
                        {inv.investor?.fullName || "Partner Investor"}
                      </div>
                      <div className="text-xs font-mono text-[#5F6368] dark:text-[#9AA0A6] mt-0.5">
                        Capital: PKR {Number(inv.amount || 0).toLocaleString()}
                      </div>
                    </div>
                    <span className="g-chip g-chip-blue font-mono shrink-0">
                      {Number(inv.profitShare || 0)}%
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <InvestorDividendButton isUrdu={isUrdu} />
        </div>
      </div>
    </div>
  );
}
