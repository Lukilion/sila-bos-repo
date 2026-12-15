import React from "react";
import { FinanceView } from "@/components/modules/FinanceView";

const VALID_SECTIONS = new Set(["cashbook", "invoices", "payables", "reconciliation"]);

export default async function FinanceSectionPage({
  params,
}: {
  params: Promise<{ locale: string; section: string }>;
}) {
  const { locale, section } = await params;
  const activeTab = (
    VALID_SECTIONS.has(section) ? section : "cashbook"
  ) as "cashbook" | "invoices" | "payables" | "reconciliation";

  return <FinanceView locale={locale} activeTab={activeTab} />;
}
