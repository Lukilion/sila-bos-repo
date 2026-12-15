import React from "react";
import { CustomersView } from "@/components/modules/CustomersView";

export default async function CustomersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <CustomersView locale={locale} activeTab="khata" />;
}
