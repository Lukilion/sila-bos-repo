/* eslint-disable @typescript-eslint/no-explicit-any */
import { prisma } from "@/lib/prisma";
import type { SerializedGodown, SerializedProduct } from "@/components/modules/InventoryView";

export async function loadInventoryData(): Promise<{
  products: SerializedProduct[];
  godowns: SerializedGodown[];
}> {
  const [rawProducts, rawGodowns] = await Promise.all([
    prisma.product.findMany({
      include: {
        category: true,
        inventoryBins: {
          include: {
            warehouse: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.warehouse.findMany({
      include: {
        bins: true,
      },
    }),
  ]);

  const products: SerializedProduct[] = rawProducts.map((p: any) => {
    const bins = p.inventoryBins || [];
    const primaryBin = bins[0];
    return {
      id: String(p.id),
      sku: String(p.sku || p.id),
      nameEn: String(p.nameEn || ""),
      nameUr: String(p.nameUr || p.nameEn || ""),
      bulkPrice: Number(p.bulkPrice || 0),
      salePrice: Number(p.salePrice || 0),
      minStockAlert: Number(p.minStockAlert || 30),
      categoryName: String(p.category?.nameEn || "Wholesale"),
      stockQty: bins.reduce((sum: number, b: any) => sum + Number(b.quantity || 0), 0),
      primaryWarehouse: String(primaryBin?.warehouse?.name || "Central Receiving Godown A"),
      primaryBin: String(primaryBin?.binCode || "Zone-A • Bin 01"),
    };
  });

  const godowns: SerializedGodown[] = rawGodowns.map((g: any) => ({
    id: String(g.id),
    name: String(g.name || ""),
    location: String(g.location || "Shah Alami, Lahore"),
    stockQty: (g.bins || []).reduce((sum: number, b: any) => sum + Number(b.quantity || 0), 0),
    binCount: (g.bins || []).length,
  }));

  return { products, godowns };
}
