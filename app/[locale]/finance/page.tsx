import React from "react";
import { FinanceView } from "@/components/modules/FinanceView";

export default async function FinancePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <FinanceView locale={locale} activeTab="cashbook" />;
}
