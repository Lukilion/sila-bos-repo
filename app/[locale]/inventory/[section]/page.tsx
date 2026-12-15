import React from "react";
import { InventoryView } from "@/components/modules/InventoryView";
import { loadInventoryData } from "@/lib/inventory-loader";

const VALID_SECTIONS = new Set(["tracking", "transfers", "batches", "adjustments"]);

export default async function InventorySectionPage({
  params,
}: {
  params: Promise<{ locale: string; section: string }>;
}) {
  const { locale, section } = await params;
  const activeTab = (
    VALID_SECTIONS.has(section) ? section : "tracking"
  ) as "tracking" | "transfers" | "batches" | "adjustments";
  const { products, godowns } = await loadInventoryData();

  return (
    <InventoryView
      locale={locale}
      activeTab={activeTab}
      products={products}
      godowns={godowns}
    />
  );
}
