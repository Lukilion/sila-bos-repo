"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useNavigation } from "./NavigationContext";
import { NavIcon } from "./NavIcon";

interface SearchIndexItem {
  id: string;
  category: "sku" | "order" | "customer" | "godown" | "nav";
  title: string;
  subtitle: string;
  badge: string;
  href: string;
}

const SEARCH_DATA: SearchIndexItem[] = [
  {
    id: "sku-1",
    category: "sku",
    title: "65W GaN Dual-Port Fast Charger (Lot #CHG-65W)",
    subtitle: "Stock: 650 units in Central Godown A • Wholesale: PKR 850",
    badge: "SKU",
    href: "/catalog",
  },
  {
    id: "sku-2",
    category: "sku",
    title: "Type-C 65W Fast Charging Braided Cable (1.2m)",
    subtitle: "Stock: 2,000 units across 2 Godowns • Wholesale: PKR 360",
    badge: "SKU",
    href: "/inventory/tracking",
  },
  {
    id: "sku-3",
    category: "sku",
    title: "Original OLED Display Assembly (Pack of 5)",
    subtitle: "Stock: 180 units in Godown B • Wholesale: PKR 4,800",
    badge: "SKU",
    href: "/catalog",
  },
  {
    id: "sku-4",
    category: "sku",
    title: "Precision Magnetic Screwdriver Toolkit 24-in-1",
    subtitle: "Stock: 420 units in Rang Mahal Depot • Wholesale: PKR 560",
    badge: "SKU",
    href: "/catalog",
  },
  {
    id: "ord-1",
    category: "order",
    title: "Order #ORD-948104 — Haji Rafiq & Sons",
    subtitle: "200x Fast Chargers • Total: PKR 72,000 • Status: Dispatched",
    badge: "Order",
    href: "/orders/sales",
  },
  {
    id: "ord-2",
    category: "order",
    title: "Order #ORD-948102 — Lahore Tech Plaza",
    subtitle: "50x OLED Displays • Total: PKR 84,960 • Approval Pending",
    badge: "Order",
    href: "/orders/sales",
  },
  {
    id: "ord-3",
    category: "order",
    title: "Purchase Order #PO-2026-081 — Shenzhen Direct Logistics",
    subtitle: "Lot #LOT-5001 Inward Shipment • Total: PKR 420,000",
    badge: "PO",
    href: "/orders/purchases",
  },
  {
    id: "cust-1",
    category: "customer",
    title: "Haji Rafiq & Sons (Shah Alami Gate 3)",
    subtitle: "Khata Balance: PKR 184,000 • Credit Limit: PKR 250,000",
    badge: "Khata",
    href: "/customers/khata",
  },
  {
    id: "cust-2",
    category: "customer",
    title: "Lahore Tech Plaza Distribution Hub",
    subtitle: "Khata Balance: PKR 312,000 (Over Limit) • Cap: PKR 250,000",
    badge: "Khata",
    href: "/customers/credit-limits",
  },
  {
    id: "cust-3",
    category: "customer",
    title: "Faisalabad Electronics Market Retailers",
    subtitle: "Khata Balance: PKR 45,000 • Credit Limit: PKR 500,000",
    badge: "Khata",
    href: "/customers/profiles",
  },
  {
    id: "godown-1",
    category: "godown",
    title: "Central Receiving Godown A (Gate 2)",
    subtitle: "Capacity: 84% • Main Market Gate 2, Shah Alami, Lahore",
    badge: "Godown",
    href: "/inventory/transfers",
  },
  {
    id: "godown-2",
    category: "godown",
    title: "Bansanwala Godown B",
    subtitle: "Capacity: 49% • Bansanwala Bazar, Lahore",
    badge: "Godown",
    href: "/inventory/transfers",
  },
  {
    id: "nav-1",
    category: "nav",
    title: "Daily Cash Book (روکڑ اندراج)",
    subtitle: "Triple-entry verified daily cash & bank ledger",
    badge: "Finance",
    href: "/finance/cashbook",
  },
  {
    id: "nav-2",
    category: "nav",
    title: "FBR Digital Invoices & Sales Tax",
    subtitle: "POS-compliant B2B digital tax invoice generator",
    badge: "Tax",
    href: "/finance/invoices",
  },
  {
    id: "nav-3",
    category: "nav",
    title: "Batch Order Builder (Swiper)",
    subtitle: "Fast multi-item wholesale order creation workflow",
    badge: "Tool",
    href: "/new-order",
  },
  {
    id: "nav-4",
    category: "nav",
    title: "Workspace Settings & FBR Config",
    subtitle: "Configure hub details, language, theme, and roles",
    badge: "Settings",
    href: "/settings",
  },
];

export function GlobalSearchModal() {
  const router = useRouter();
  const { locale, isUrdu, isSearchModalOpen, setIsSearchModalOpen } = useNavigation();

  const [query, setQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filteredResults = useMemo(() => {
    return SEARCH_DATA.filter((item) => {
      if (selectedFilter !== "all" && item.category !== selectedFilter) {
        return false;
      }
      if (!query.trim()) return true;
      const lowerQuery = query.toLowerCase();
      return (
        item.title.toLowerCase().includes(lowerQuery) ||
        item.subtitle.toLowerCase().includes(lowerQuery) ||
        item.badge.toLowerCase().includes(lowerQuery)
      );
    });
  }, [query, selectedFilter]);

  const handleSelect = (item: SearchIndexItem) => {
    setIsSearchModalOpen(false);
    setQuery("");
    router.push(`/${locale}${item.href}`);
  };

  useEffect(() => {
    if (!isSearchModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredResults.length ? (prev + 1) % filteredResults.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredResults.length ? (prev - 1 + filteredResults.length) % filteredResults.length : 0
        );
      } else if (e.key === "Enter" && filteredResults[selectedIndex]) {
        e.preventDefault();
        handleSelect(filteredResults[selectedIndex]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!isSearchModalOpen) return null;

  return (
    <div
      id="global-search-modal-backdrop"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-20 px-4 bg-black/40 backdrop-blur-[2px]"
      onClick={() => setIsSearchModalOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Global workspace search"
    >
      <div
        id="global-search-dialog"
        className="w-full max-w-2xl bg-white dark:bg-[#202124] rounded-3xl border border-[#DADCE0] dark:border-[#3C4043] shadow-google-lg overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Google Search Input Bar */}
        <div className="px-5 py-3.5 border-b border-[#E8EAED] dark:border-[#3C4043] flex items-center gap-3">
          <NavIcon name="Search" className="w-5 h-5 text-[#5F6368] dark:text-[#9AA0A6] shrink-0" />
          <input
            type="text"
            id="global-search-input"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder={
              isUrdu
                ? "تلاش کریں: SKU کوڈ، آرڈر نمبر، گاہک کا نام، گودام..."
                : "Search SKUs, order numbers, customers, godowns, or pages..."
            }
            className="w-full bg-transparent text-[15px] text-[#202124] dark:text-[#E8EAED] placeholder-[#5F6368] dark:placeholder-[#9AA0A6] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="p-1.5 rounded-full text-[#5F6368] hover:bg-[#F1F3F4] dark:hover:bg-[#303134] cursor-pointer"
              aria-label="Clear search"
            >
              <NavIcon name="X" className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex px-2 py-0.5 text-[11px] font-mono text-[#5F6368] dark:text-[#9AA0A6] bg-[#F1F3F4] dark:bg-[#303134] rounded-md">
            ESC
          </kbd>
        </div>

        {/* Material Filter Chips */}
        <div className="px-5 py-2.5 border-b border-[#E8EAED] dark:border-[#3C4043] flex items-center gap-2 overflow-x-auto">
          {[
            { id: "all", labelEn: "All", labelUr: "تمام" },
            { id: "sku", labelEn: "Products", labelUr: "پراڈکٹس" },
            { id: "order", labelEn: "Orders", labelUr: "آرڈرز" },
            { id: "customer", labelEn: "Customers", labelUr: "گاہک" },
            { id: "godown", labelEn: "Godowns", labelUr: "گودام" },
            { id: "nav", labelEn: "Pages", labelUr: "صفحات" },
          ].map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => {
                setSelectedFilter(filter.id);
                setSelectedIndex(0);
              }}
              className={`px-3 py-1 rounded-full text-xs font-display font-medium border transition-colors shrink-0 cursor-pointer ${
                selectedFilter === filter.id
                  ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/20 border-[#D2E3FC] dark:border-[#8AB4F8]/40 text-[#1967D2] dark:text-[#8AB4F8]"
                  : "border-[#DADCE0] dark:border-[#3C4043] text-[#5F6368] dark:text-[#9AA0A6] hover:bg-[#F1F3F4] dark:hover:bg-[#303134]"
              }`}
            >
              {isUrdu ? filter.labelUr : filter.labelEn}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-2 space-y-0.5 max-h-96">
          {filteredResults.length === 0 ? (
            <div className="py-12 text-center text-[#5F6368] dark:text-[#9AA0A6] space-y-2">
              <NavIcon name="PackageSearch" className="w-8 h-8 mx-auto opacity-50" />
              <p className="text-sm">
                {isUrdu
                  ? "کوئی نتیجہ نہیں ملا۔"
                  : "No matching records found in Shah Alami Hub."}
              </p>
            </div>
          ) : (
            filteredResults.map((item, index) => {
              const isSelected = index === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(index)}
                  onClick={() => handleSelect(item)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-start flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/15"
                      : "hover:bg-[#F8F9FA] dark:hover:bg-[#292A2D]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                        isSelected
                          ? "bg-white dark:bg-[#202124] text-[#1A73E8] dark:text-[#8AB4F8]"
                          : "bg-[#F1F3F4] dark:bg-[#292A2D] text-[#5F6368] dark:text-[#9AA0A6]"
                      }`}
                    >
                      <NavIcon
                        name={
                          item.category === "sku"
                            ? "Box"
                            : item.category === "order"
                            ? "ShoppingBag"
                            : item.category === "customer"
                            ? "BookOpenCheck"
                            : item.category === "godown"
                            ? "Warehouse"
                            : "ArrowUpRight"
                        }
                        className="w-4 h-4"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED] truncate">
                          {item.title}
                        </span>
                        <span className="g-chip g-chip-neutral text-[10px] py-0">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6] truncate mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <NavIcon name="ChevronRight" className="w-4 h-4 text-[#5F6368] shrink-0" />
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-2.5 bg-[#F8F9FA] dark:bg-[#292A2D] border-t border-[#E8EAED] dark:border-[#3C4043] flex items-center justify-between text-xs text-[#5F6368] dark:text-[#9AA0A6]">
          <div className="flex items-center gap-4">
            <span>↑↓ Navigate</span>
            <span>↵ Open</span>
            <span>ESC Close</span>
          </div>
          <span className="font-mono text-[11px]">Sila BOS Search</span>
        </div>
      </div>
    </div>
  );
}
