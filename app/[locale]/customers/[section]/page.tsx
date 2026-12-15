import React from "react";
import { CustomersView } from "@/components/modules/CustomersView";

const VALID_SECTIONS = new Set(["khata", "profiles", "credit-limits", "price-tiers"]);

export default async function CustomersSectionPage({
  params,
}: {
  params: Promise<{ locale: string; section: string }>;
}) {
  const { locale, section } = await params;
  const activeTab = (
    VALID_SECTIONS.has(section) ? section : "khata"
  ) as "khata" | "profiles" | "credit-limits" | "price-tiers";

  return <CustomersView locale={locale} activeTab={activeTab} />;
}
