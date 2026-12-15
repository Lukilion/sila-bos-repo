"use client";

import React, { useState } from "react";
import { NavIcon } from "@/components/navigation/NavIcon";
import { useNavigation } from "@/components/navigation/NavigationContext";

const COLOR_TOKENS = [
  { name: "Google Blue (Primary)", hex: "#1A73E8", usage: "Primary actions, links, active borders" },
  { name: "Blue Tonal Container", hex: "#E8F0FE", usage: "Active nav pills, tonal buttons, badges" },
  { name: "Page Canvas", hex: "#F8F9FA", usage: "Application workspace background" },
  { name: "Card Surface", hex: "#FFFFFF", usage: "Cards, tables, top app bar, dialogs" },
  { name: "Hairline Border", hex: "#DADCE0", usage: "1px card outlines, inputs, dividers" },
  { name: "Primary Ink", hex: "#202124", usage: "Headings, body values, high-contrast copy" },
  { name: "Secondary Ink", hex: "#5F6368", usage: "Subtitles, metadata, inactive icons" },
  { name: "Success Green", hex: "#137333", usage: "Delivered status, verified invoices, gains" },
  { name: "Warning Amber", hex: "#B06000", usage: "Low stock alerts, pending overrides" },
  { name: "Error Red", hex: "#C5221F", usage: "Over credit limit, destructive alerts" },
];

export default function DesignSystemPage() {
  const { showToast } = useNavigation();
  const [activeTab, setActiveTab] = useState<"components" | "typography" | "tokens">("components");
  const [sampleInput, setSampleInput] = useState("Shah Alami Wholesale Hub");
  const [selectedChip, setSelectedChip] = useState("Wholesale");

  const copyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    showToast(`Copied ${hex} to clipboard`);
  };

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="g-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="g-chip g-chip-blue font-mono">MATERIAL DESIGN 3</span>
            <span className="g-chip g-chip-green">Google Standard UI</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-normal text-[#202124] dark:text-[#E8EAED]">
            Sila BOS Design System
          </h1>
          <p className="text-sm text-[#5F6368] dark:text-[#9AA0A6] leading-relaxed">
            Built to Google Workspace and Material Design 3 standards: Google Sans display headings,
            Roboto body typography, Roboto Mono tabular figures, hairline #DADCE0 containers, and
            accessible light & dark surfaces.
          </p>
        </div>

        {/* Section Tabs */}
        <div className="flex items-center p-1 rounded-full bg-[#F1F3F4] dark:bg-[#292A2D] border border-[#DADCE0] dark:border-[#3C4043] shrink-0 self-start">
          {[
            { id: "components", label: "Components" },
            { id: "typography", label: "Typography" },
            { id: "tokens", label: "Color Tokens" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id as "components" | "typography" | "tokens")}
              className={`px-4 py-1.5 rounded-full text-xs font-display font-medium transition-colors cursor-pointer ${
                activeTab === t.id
                  ? "bg-white dark:bg-[#3C4043] text-[#1A73E8] dark:text-[#8AB4F8] shadow-xs"
                  : "text-[#5F6368] dark:text-[#9AA0A6]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "components" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Buttons */}
          <div className="g-card p-6 space-y-4">
            <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
              Buttons & Actions
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => showToast("Primary filled button clicked")}
                className="g-btn-primary"
              >
                <NavIcon name="Plus" className="w-4 h-4" />
                <span>Filled Primary</span>
              </button>
              <button
                type="button"
                onClick={() => showToast("Tonal button clicked")}
                className="g-btn-tonal"
              >
                <span>Tonal Action</span>
              </button>
              <button
                type="button"
                onClick={() => showToast("Outlined button clicked")}
                className="g-btn-outlined"
              >
                <span>Outlined</span>
              </button>
              <button
                type="button"
                onClick={() => showToast("Neutral button clicked")}
                className="g-btn-neutral"
              >
                <span>Neutral</span>
              </button>
            </div>
          </div>

          {/* Semantic Status Chips */}
          <div className="g-card p-6 space-y-4">
            <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
              Tonal Chips & Filter Pills
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <span className="g-chip g-chip-blue">Info / Active</span>
              <span className="g-chip g-chip-green">Verified / Delivered</span>
              <span className="g-chip g-chip-amber">Pending Override</span>
              <span className="g-chip g-chip-red">Over Credit Cap</span>
              <span className="g-chip g-chip-neutral">Archived</span>
            </div>
            <div className="pt-2 flex flex-wrap gap-2">
              {["Wholesale", "Godowns", "FBR POS", "Khata"].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setSelectedChip(chip)}
                  className={`px-3.5 py-1 rounded-full text-xs font-display font-medium border cursor-pointer transition-colors ${
                    selectedChip === chip
                      ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/20 border-[#D2E3FC] text-[#1967D2] dark:text-[#8AB4F8]"
                      : "border-[#DADCE0] dark:border-[#3C4043] text-[#5F6368] hover:bg-[#F1F3F4]"
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Outlined Inputs */}
          <div className="g-card p-6 space-y-4">
            <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
              Material Outlined Fields
            </h2>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                  Organization Hub
                </label>
                <input
                  type="text"
                  value={sampleInput}
                  onChange={(e) => setSampleInput(e.target.value)}
                  className="g-input"
                />
              </div>
              <div>
                <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                  Search Field
                </label>
                <div className="relative">
                  <NavIcon
                    name="Search"
                    className="w-4 h-4 text-[#5F6368] absolute left-3.5 top-1/2 -translate-y-1/2"
                  />
                  <input
                    type="text"
                    placeholder="Search SKU, invoice, or customer..."
                    className="g-input pl-10 rounded-full bg-[#F1F3F4] dark:bg-[#292A2D] border-transparent focus:bg-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Elevation & Progress */}
          <div className="g-card p-6 space-y-4">
            <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
              Linear Progress & Surface Cards
            </h2>
            <div className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] space-y-2.5">
              <div className="flex justify-between text-xs">
                <span className="font-display font-medium text-[#202124] dark:text-[#E8EAED]">
                  Godown Capacity Utilization
                </span>
                <span className="font-mono text-[#1A73E8] dark:text-[#8AB4F8]">78%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#E8F0FE] dark:bg-[#3C4043] overflow-hidden">
                <div className="h-full rounded-full bg-[#1A73E8] w-[78%]" />
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "typography" && (
        <div className="g-card p-6 sm:p-8 space-y-6 divide-y divide-[#E8EAED] dark:divide-[#3C4043]">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#5F6368]">Display Large • Google Sans 400</span>
            <p className="font-display text-3xl sm:text-4xl font-normal text-[#202124] dark:text-[#E8EAED]">
              Shah Alami Wholesale Business Operating System
            </p>
          </div>
          <div className="pt-5 space-y-1">
            <span className="text-xs font-mono text-[#5F6368]">Headline Medium • Google Sans 500</span>
            <p className="font-display text-xl font-medium text-[#202124] dark:text-[#E8EAED]">
              Multi-Godown Inventory & Real-Time Khata Ledgers
            </p>
          </div>
          <div className="pt-5 space-y-1">
            <span className="text-xs font-mono text-[#5F6368]">Body Medium • Roboto 400 (14px / 1.5)</span>
            <p className="font-sans text-sm text-[#5F6368] dark:text-[#9AA0A6] max-w-2xl leading-relaxed">
              Clean typographic hierarchy prioritizes scanability across dense wholesale order tables,
              FBR digital invoices, and customer receivables without visual clutter.
            </p>
          </div>
          <div className="pt-5 space-y-1">
            <span className="text-xs font-mono text-[#5F6368]">Tabular Numeric • Roboto Mono 500</span>
            <p className="font-mono text-lg font-medium text-[#1A73E8] dark:text-[#8AB4F8] tabular-nums">
              INV-849201 • PKR 1,480,000.00 • SKU: CBL-TC-65W
            </p>
          </div>
          <div className="pt-5 space-y-1.5">
            <span className="text-xs font-mono text-[#5F6368]">Urdu Script • Jameel Noori Nastaleeq</span>
            <p dir="rtl" lang="ur-PK" className="font-nastaleeq text-2xl text-[#202124] dark:text-[#E8EAED] leading-loose">
              شاہ عالمی ہول سیل کاروباری نظام — گودام، کھاتہ لیجر اور ایف بی آر انوائسنگ
            </p>
          </div>
        </div>
      )}

      {activeTab === "tokens" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {COLOR_TOKENS.map((token) => (
            <button
              key={token.name}
              type="button"
              onClick={() => copyHex(token.hex)}
              className="g-card-interactive p-4 flex items-center gap-4 text-start cursor-pointer"
            >
              <div
                className="w-12 h-12 rounded-xl border border-[#DADCE0] shrink-0"
                style={{ backgroundColor: token.hex }}
              />
              <div className="min-w-0">
                <div className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED] truncate">
                  {token.name}
                </div>
                <div className="font-mono text-xs text-[#1A73E8] dark:text-[#8AB4F8]">
                  {token.hex}
                </div>
                <div className="text-xs text-[#5F6368] dark:text-[#9AA0A6] truncate mt-0.5">
                  {token.usage}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
