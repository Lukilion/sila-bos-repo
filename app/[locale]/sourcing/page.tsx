/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { prisma } from "@/lib/prisma";
import { SourcingView } from "@/components/modules/SourcingView";

export default async function SourcingHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const [rawWarehouses, rawCategories] = await Promise.all([
    prisma.warehouse.findMany(),
    prisma.category.findMany(),
  ]);

  const warehouses = rawWarehouses.map((w: any) => ({
    id: String(w.id),
    name: String(w.name || ""),
    location: String(w.location || "Shah Alami, Lahore"),
  }));

  const categories = rawCategories.map((c: any) => ({
    id: String(c.id),
    nameEn: String(c.nameEn || ""),
  }));

  return <SourcingView locale={locale} categories={categories} warehouses={warehouses} />;
}
