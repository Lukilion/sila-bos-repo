"use client";

import React, { useState } from "react";
import { useNavigation, ROLE_INFO } from "@/components/navigation/NavigationContext";
import { UserRole } from "@/lib/navigation-config";
import { NavIcon } from "@/components/navigation/NavIcon";

export default function SettingsPage() {
  const {
    activeRole,
    setActiveRole,
    locale,
    setLocale,
    isUrdu,
    theme,
    toggleTheme,
    user,
    showToast,
  } = useNavigation();

  const [hubName, setHubName] = useState("Shah Alami Wholesale Hub");
  const [hubCode, setHubCode] = useState("LHR-SA-01");
  const [fbrPosId, setFbrPosId] = useState("SHAH-ALAMI-POS-01");
  const [ntnNumber, setNtnNumber] = useState("4819203-1");
  const [autoFbrSync, setAutoFbrSync] = useState(true);
  const [lowStockAlerts, setLowStockAlerts] = useState(true);

  const handleSaveOrg = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(
      isUrdu
        ? "تنظیم اور ایف بی آر سیٹنگز محفوظ کر لی گئیں"
        : "Workspace & FBR fiscal settings saved."
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="g-card p-6 space-y-1">
        <div className="flex items-center gap-2">
          <span className="g-chip g-chip-blue font-mono">WORKSPACE PREFERENCES</span>
          <span className="g-chip g-chip-green">Synced</span>
        </div>
        <h1 className="font-display text-2xl sm:text-[26px] font-normal text-[#202124] dark:text-[#E8EAED]">
          {isUrdu ? "سسٹم اور اکاؤنٹ سیٹنگز" : "Workspace Settings"}
        </h1>
        <p className="text-sm text-[#5F6368] dark:text-[#9AA0A6]">
          {isUrdu
            ? "اپنے ہول سیل ہب، زبان، تھیم اور ایف بی آر پی او ایس کی ترتیبات کا انتظام کریں۔"
            : "Manage your wholesale hub profile, appearance, language, RBAC role simulation, and FBR POS configuration."}
        </p>
      </div>

      {/* Organization & FBR Settings */}
      <form onSubmit={handleSaveOrg} className="g-card p-6 space-y-5">
        <div className="flex items-center gap-3 pb-3 border-b border-[#E8EAED] dark:border-[#3C4043]">
          <div className="w-9 h-9 rounded-full bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 text-[#1967D2] dark:text-[#8AB4F8] flex items-center justify-center">
            <NavIcon name="Building2" className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
              Organization & FBR Fiscal Profile
            </h2>
            <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">
              Used on B2B Khata statements and FBR Tier-1 POS digital invoices
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
              Hub / Organization Name
            </label>
            <input
              type="text"
              value={hubName}
              onChange={(e) => setHubName(e.target.value)}
              className="g-input"
            />
          </div>
          <div>
            <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
              Hub Code
            </label>
            <input
              type="text"
              value={hubCode}
              onChange={(e) => setHubCode(e.target.value)}
              className="g-input font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
              FBR POS Terminal ID
            </label>
            <input
              type="text"
              value={fbrPosId}
              onChange={(e) => setFbrPosId(e.target.value)}
              className="g-input font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
              NTN / STRN Registration
            </label>
            <input
              type="text"
              value={ntnNumber}
              onChange={(e) => setNtnNumber(e.target.value)}
              className="g-input font-mono"
            />
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button type="submit" className="g-btn-primary">
            <NavIcon name="Check" className="w-4 h-4" />
            <span>Save Changes</span>
          </button>
        </div>
      </form>

      {/* Appearance & Localization */}
      <div className="g-card p-6 space-y-5">
        <div className="flex items-center gap-3 pb-3 border-b border-[#E8EAED] dark:border-[#3C4043]">
          <div className="w-9 h-9 rounded-full bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 text-[#1967D2] dark:text-[#8AB4F8] flex items-center justify-center">
            <NavIcon name="Palette" className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
              Appearance & Localization
            </h2>
            <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">
              Customize display theme and bilingual RTL workspace layout
            </p>
          </div>
        </div>

        <div className="divide-y divide-[#E8EAED] dark:divide-[#3C4043]">
          <div className="py-3.5 flex items-center justify-between gap-4">
            <div>
              <p className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED]">
                Color Theme
              </p>
              <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                Switch between Google Standard Light and Material Dark surfaces
              </p>
            </div>
            <button type="button" onClick={toggleTheme} className="g-btn-outlined h-9 text-xs">
              <NavIcon name={theme === "dark" ? "Sun" : "Moon"} className="w-4 h-4" />
              <span>{theme === "dark" ? "Switch to Light" : "Switch to Dark"}</span>
            </button>
          </div>

          <div className="py-3.5 flex items-center justify-between gap-4">
            <div>
              <p className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED]">
                Interface Language
              </p>
              <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                Toggle English (LTR) or Urdu Nastaleeq (RTL)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLocale("en-US")}
                className={locale === "en-US" ? "g-btn-tonal h-9 text-xs" : "g-btn-neutral h-9 text-xs"}
              >
                English (en-US)
              </button>
              <button
                type="button"
                onClick={() => setLocale("ur-PK")}
                className={locale === "ur-PK" ? "g-btn-tonal h-9 text-xs" : "g-btn-neutral h-9 text-xs"}
              >
                اردو (ur-PK)
              </button>
            </div>
          </div>

          <div className="py-3.5 flex items-center justify-between gap-4">
            <div>
              <p className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED]">
                Automatic FBR POS Fiscalization
              </p>
              <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                Transmit B2B sales invoices in real time on checkout
              </p>
            </div>
            <input
              type="checkbox"
              checked={autoFbrSync}
              onChange={(e) => {
                setAutoFbrSync(e.target.checked);
                showToast(`Auto FBR sync ${e.target.checked ? "enabled" : "paused"}.`);
              }}
              className="w-5 h-5 cursor-pointer"
            />
          </div>

          <div className="py-3.5 flex items-center justify-between gap-4">
            <div>
              <p className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED]">
                Low Stock & Credit Cap Notifications
              </p>
              <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                Surface instant alerts when godown SKU levels drop below MOQ
              </p>
            </div>
            <input
              type="checkbox"
              checked={lowStockAlerts}
              onChange={(e) => {
                setLowStockAlerts(e.target.checked);
                showToast(`Threshold alerts ${e.target.checked ? "enabled" : "muted"}.`);
              }}
              className="w-5 h-5 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Role Access Preview */}
      <div className="g-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
              Workspace Role & Operator Profile
            </h2>
            <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">
              Signed in as {user.name} ({user.email}) — preview RBAC views live
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {(["ADMIN", "WAREHOUSE_MANAGER", "SALES_REP", "SUDO"] as UserRole[]).map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setActiveRole(role)}
              className={`p-3.5 rounded-xl border text-start transition-colors cursor-pointer ${
                activeRole === role
                  ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 border-[#1A73E8] text-[#1967D2] dark:text-[#8AB4F8]"
                  : "bg-[#F8F9FA] dark:bg-[#292A2D] border-[#DADCE0] dark:border-[#3C4043] text-[#3C4043] dark:text-[#BDC1C6] hover:bg-[#F1F3F4]"
              }`}
            >
              <div className="font-display text-sm font-medium">
                {isUrdu ? ROLE_INFO[role].ur : ROLE_INFO[role].en}
              </div>
              <div className="text-[11px] opacity-80 mt-0.5 font-mono">{role}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
