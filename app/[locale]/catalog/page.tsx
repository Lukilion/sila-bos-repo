/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { prisma } from "@/lib/prisma";
import { CatalogView, CatalogItem } from "@/components/modules/CatalogView";

export default async function CatalogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const rawProducts = await prisma.product.findMany({
    include: {
      category: true,
      inventoryBins: true,
    },
    orderBy: { createdAt: "desc" },
  });

  const items: CatalogItem[] = rawProducts.map((item: any) => ({
    id: String(item.id),
    sku: String(item.sku || item.id),
    nameEn: String(item.nameEn || ""),
    nameUr: String(item.nameUr || item.nameEn || ""),
    categoryEn: String(item.category?.nameEn || "General"),
    categoryUr: String(item.category?.nameUr || item.category?.nameEn || "عمومی"),
    bulkPrice: Number(item.bulkPrice || 0),
    salePrice: Number(item.salePrice || 0),
    stockQty: (item.inventoryBins || []).reduce(
      (sum: number, inv: any) => sum + Number(inv.quantity || 0),
      0
    ),
  }));

  return <CatalogView locale={locale} items={items} />;
}
