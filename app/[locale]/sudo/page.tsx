/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { prisma } from "@/lib/prisma";
import { changeUserRole } from "@/actions/sudo";

export default async function SudoDashboard({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isUrdu = locale === "ur-PK";

  const [tenants, users, totalTransactions] = await Promise.all([
    prisma.tenant.findMany({ include: { users: true, warehouses: true } }),
    prisma.user.findMany({ include: { tenant: true }, orderBy: { createdAt: "desc" } }),
    prisma.transactionLedger.count(),
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="g-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="g-chip g-chip-red font-mono">IAM & ROOT GOVERNANCE</span>
            <span className="g-chip g-chip-green">Audit Logging On</span>
          </div>
          <h1 className="font-display text-2xl sm:text-[26px] font-normal text-[#202124] dark:text-[#E8EAED]">
            {isUrdu ? "سوڈو کنٹرول پینل" : "IAM & System Governance"}
          </h1>
          <p className="text-sm text-[#5F6368] dark:text-[#9AA0A6]">
            Multi-tenant authority matrix, RBAC policy controls, and compliance guardrails.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="g-card-interactive p-5 space-y-1.5">
          <span className="text-xs font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
            Active Tenant Hubs
          </span>
          <p className="font-display text-2xl font-normal text-[#202124] dark:text-[#E8EAED] tabular-nums">
            {tenants.length}
          </p>
        </div>
        <div className="g-card-interactive p-5 space-y-1.5">
          <span className="text-xs font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
            Platform Directory Users
          </span>
          <p className="font-display text-2xl font-normal text-[#1A73E8] dark:text-[#8AB4F8] tabular-nums">
            {users.length}
          </p>
        </div>
        <div className="g-card-interactive p-5 space-y-1.5">
          <span className="text-xs font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
            Immutable Ledger Entries
          </span>
          <p className="font-display text-2xl font-normal text-[#137333] dark:text-[#81C995] tabular-nums">
            {totalTransactions}
          </p>
        </div>
      </div>

      {/* User Authority Matrix */}
      <div className="g-card overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E8EAED] dark:border-[#3C4043]">
          <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
            User Authority Matrix (RBAC)
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-start border-collapse">
            <thead>
              <tr className="g-table-header">
                <th className="py-3 px-6 text-start">User</th>
                <th className="py-3 px-4 text-start">Phone</th>
                <th className="py-3 px-4 text-start">Tenant Hub</th>
                <th className="py-3 px-4 text-start">Assigned Role</th>
                <th className="py-3 px-6 text-end">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8EAED] dark:divide-[#3C4043]">
              {users.map((u: any) => (
                <tr key={u.id} className="hover:bg-[#F8F9FA] dark:hover:bg-[#292A2D]">
                  <td className="py-3.5 px-6">
                    <div className="font-medium text-[#202124] dark:text-[#E8EAED]">{u.fullName}</div>
                    <div className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">{u.email}</div>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                    {u.phone}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                    {u.tenant?.name || "Shah Alami Hub"}
                  </td>
                  <td className="py-3.5 px-4">
                    <form action={changeUserRole} className="flex items-center gap-2">
                      <input type="hidden" name="userId" value={u.id} />
                      <input type="hidden" name="locale" value={locale} />
                      <select
                        name="newRole"
                        defaultValue={u.role}
                        className="g-input h-8 w-40 text-xs cursor-pointer"
                      >
                        <option value="SUDO">Super Admin</option>
                        <option value="ADMIN">Admin</option>
                        <option value="INVESTOR">Investor</option>
                        <option value="SOURCING_AGENT">Sourcing Agent</option>
                        <option value="SELLER">Seller</option>
                      </select>
                      <button type="submit" className="g-btn-outlined h-8 px-3 text-xs">
                        Update
                      </button>
                    </form>
                  </td>
                  <td className="py-3.5 px-6 text-end">
                    <span className={`g-chip ${u.isActive ? "g-chip-green" : "g-chip-red"}`}>
                      {u.isActive ? "Active" : "Disabled"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Governance Policies */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          {
            title: "Identity & Access Policies (IAM)",
            badge: "Policy Enforced",
            chip: "g-chip-blue",
            bullets: [
              "Granular RBAC across Sudo, Admin, Warehouse, Sales, and Investor tiers.",
              "Audit-logged role elevations with tenant isolation boundaries.",
              "Configurable session expiry and FBR POS operator binding.",
            ],
          },
          {
            title: "Financial & Fiscal Controls",
            badge: "FBR Compliant",
            chip: "g-chip-green",
            bullets: [
              "Immutable triple-entry ledger preventing silent balance edits.",
              "Supervisor approval workflow for B2B credit limit overrides.",
              "Automated 18% GST calculation and QR fiscal hash verification.",
            ],
          },
          {
            title: "Data Governance & Backups",
            badge: "Resilient Mode",
            chip: "g-chip-blue",
            bullets: [
              "PostgreSQL primary storage with automatic zero-downtime fallback.",
              "Localized dual-language schema supporting English and Urdu RTL.",
              "CSV/JSON journal export for external accounting audits.",
            ],
          },
          {
            title: "Security & Compliance Guardrails",
            badge: "Protected",
            chip: "g-chip-amber",
            bullets: [
              "OS-level operations strictly prohibited from web interface.",
              "Server-side JWT signature verification on privileged mutations.",
              "Continuous audit trail for financial and inventory adjustments.",
            ],
          },
        ].map((card) => (
          <div key={card.title} className="g-card p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
                {card.title}
              </h3>
              <span className={`g-chip ${card.chip}`}>{card.badge}</span>
            </div>
            <ul className="space-y-1.5 text-sm text-[#5F6368] dark:text-[#9AA0A6] list-disc list-inside">
              {card.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
