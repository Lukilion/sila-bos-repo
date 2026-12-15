"use client";

import React, { useState } from "react";
import Link from "next/link";
import { NavIcon } from "@/components/navigation/NavIcon";
import { useNavigation } from "@/components/navigation/NavigationContext";

export interface CatalogItem {
  id: string;
  sku: string;
  nameEn: string;
  nameUr: string;
  categoryEn: string;
  categoryUr: string;
  bulkPrice: number;
  salePrice: number;
  stockQty: number;
}

export function CatalogView({ locale, items }: { locale: string; items: CatalogItem[] }) {
  const isUrdu = locale === "ur-PK";
  const { showToast } = useNavigation();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [basket, setBasket] = useState<Record<string, number>>({});

  const categories = Array.from(new Set(items.map((i) => i.categoryEn)));

  const filtered = items.filter((item) => {
    if (selectedCategory !== "all" && item.categoryEn !== selectedCategory) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      item.nameEn.toLowerCase().includes(q) ||
      item.sku.toLowerCase().includes(q) ||
      item.categoryEn.toLowerCase().includes(q)
    );
  });

  const totalBasketItems = Object.values(basket).reduce((s, n) => s + n, 0);

  const handleAddToBasket = (item: CatalogItem) => {
    setBasket((prev) => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }));
    showToast(
      isUrdu
        ? `${item.nameUr} باسکٹ میں شامل کر دیا گیا`
        : `Added ${item.nameEn} to wholesale basket`
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div id="catalog-header" className="g-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="g-chip g-chip-blue font-mono">BULK CATALOG</span>
            <span className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">
              Shah Alami Market Real-Time Rates
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-[26px] font-normal text-[#202124] dark:text-[#E8EAED]">
            {isUrdu ? "تھوک پروڈکٹ کیٹلاگ" : "Wholesale Product Catalog"}
          </h1>
          <p className="text-sm text-[#5F6368] dark:text-[#9AA0A6] max-w-2xl">
            {isUrdu
              ? "شاہ عالمی مارکیٹ کی براہ راست دوہری قیمتیں، منافع اور اسٹاک کی دستیابی۔"
              : "Live bulk pricing, dual wholesale tiers, seller margins, and real-time godown stock."}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link href={`/${locale}/checkout`} className="g-btn-primary">
            <NavIcon name="ShoppingBag" className="w-4 h-4" />
            <span>
              {isUrdu ? "کارٹ دیکھیں" : "Checkout"}
              {totalBasketItems > 0 ? ` (${totalBasketItems})` : ""}
            </span>
          </Link>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-display font-medium border cursor-pointer transition-colors shrink-0 ${
              selectedCategory === "all"
                ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/20 border-[#D2E3FC] text-[#1967D2] dark:text-[#8AB4F8]"
                : "bg-white dark:bg-[#202124] border-[#DADCE0] dark:border-[#3C4043] text-[#5F6368] hover:bg-[#F1F3F4]"
            }`}
          >
            All Categories ({items.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-display font-medium border cursor-pointer transition-colors shrink-0 ${
                selectedCategory === cat
                  ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/20 border-[#D2E3FC] text-[#1967D2] dark:text-[#8AB4F8]"
                  : "bg-white dark:bg-[#202124] border-[#DADCE0] dark:border-[#3C4043] text-[#5F6368] hover:bg-[#F1F3F4]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64 shrink-0">
          <NavIcon
            name="Search"
            className="w-4 h-4 text-[#5F6368] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search SKU or title..."
            className="g-input h-9 pl-9 text-xs"
          />
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="g-card p-12 text-center text-sm text-[#5F6368] dark:text-[#9AA0A6]">
          No products match your filter criteria.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => {
            const margin = item.salePrice - item.bulkPrice;
            const inBasket = basket[item.id] || 0;
            return (
              <div
                key={item.id}
                className="g-card-interactive p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="g-chip g-chip-blue">
                      {isUrdu ? item.categoryUr : item.categoryEn}
                    </span>
                    <span
                      className={`g-chip ${
                        item.stockQty > 0 ? "g-chip-green" : "g-chip-red"
                      } font-mono`}
                    >
                      {item.stockQty > 0 ? `${item.stockQty.toLocaleString()} in stock` : "Out of stock"}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED] leading-snug">
                    {isUrdu ? item.nameUr : item.nameEn}
                  </h3>
                  <p className="text-xs font-mono text-[#5F6368] dark:text-[#9AA0A6]">{item.sku}</p>
                </div>

                {/* Pricing Surface */}
                <div className="p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#5F6368] dark:text-[#9AA0A6]">Wholesale Rate</span>
                    <span className="font-mono font-medium text-[#202124] dark:text-[#E8EAED]">
                      PKR {item.bulkPrice.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5F6368] dark:text-[#9AA0A6]">Recommended Retail</span>
                    <span className="font-mono text-[#5F6368] dark:text-[#9AA0A6]">
                      PKR {item.salePrice.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1.5 border-t border-[#E8EAED] dark:border-[#3C4043] font-medium text-[#137333] dark:text-[#81C995]">
                    <span>Seller Margin</span>
                    <span className="font-mono">+ PKR {margin.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={item.stockQty <= 0}
                  onClick={() => handleAddToBasket(item)}
                  className={inBasket > 0 ? "g-btn-tonal w-full" : "g-btn-primary w-full"}
                >
                  <NavIcon name={inBasket > 0 ? "Check" : "ShoppingBag"} className="w-4 h-4" />
                  <span>
                    {inBasket > 0
                      ? isUrdu
                        ? `باسکٹ میں شامل (${inBasket})`
                        : `In Basket (${inBasket}) — Add More`
                      : isUrdu
                      ? "آرڈر میں شامل کریں"
                      : "Add to Wholesale Basket"}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
