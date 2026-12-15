import React from "react";
import { OrdersView } from "@/components/modules/OrdersView";

const VALID_SECTIONS = new Set(["sales", "purchases", "dispatches"]);

export default async function OrdersSectionPage({
  params,
}: {
  params: Promise<{ locale: string; section: string }>;
}) {
  const { locale, section } = await params;
  const activeTab = (
    VALID_SECTIONS.has(section) ? section : "sales"
  ) as "sales" | "purchases" | "dispatches";

  return <OrdersView locale={locale} activeTab={activeTab} />;
}
