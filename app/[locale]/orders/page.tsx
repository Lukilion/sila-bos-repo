import React from "react";
import { OrdersView } from "@/components/modules/OrdersView";

export default async function OrdersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <OrdersView locale={locale} activeTab="sales" />;
}
