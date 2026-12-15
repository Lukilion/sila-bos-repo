import React from "react";
import { InventoryView } from "@/components/modules/InventoryView";
import { loadInventoryData } from "@/lib/inventory-loader";

export default async function InventoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { products, godowns } = await loadInventoryData();

  return (
    <InventoryView
      locale={locale}
      activeTab="tracking"
      products={products}
      godowns={godowns}
    />
  );
}
