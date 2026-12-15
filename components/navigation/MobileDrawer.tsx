"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useNavigation, ROLE_INFO } from "./NavigationContext";
import { NAVIGATION_CONFIG, filterNavItemsByRole, UserRole } from "@/lib/navigation-config";
import { NavIcon } from "./NavIcon";

export function MobileDrawer() {
  const pathname = usePathname();
  const {
    activeRole,
    setActiveRole,
    locale,
    setLocale,
    isUrdu,
    theme,
    toggleTheme,
    isMobileDrawerOpen,
    setIsMobileDrawerOpen,
    user,
    setActiveQuickAction,
  } = useNavigation();

  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    inventory: false,
    orders: false,
    customers: false,
    finance: false,
  });

  const toggleSubmenu = (key: string) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const filteredNavItems = filterNavItemsByRole(NAVIGATION_CONFIG.navItems, activeRole);

  if (!isMobileDrawerOpen) return null;

  return (
    <div
      id="mobile-drawer-root"
      className="md:hidden fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Drawer"
    >
      {/* Scrim */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
        onClick={() => setIsMobileDrawerOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer Sheet */}
      <div
        className={`relative ${
          isUrdu ? "mr-auto rounded-r-2xl" : "ml-auto rounded-l-2xl"
        } w-[88%] max-w-sm bg-white dark:bg-[#202124] h-full flex flex-col shadow-google-lg z-10`}
      >
        {/* Header */}
        <div className="px-4 h-16 border-b border-[#E8EAED] dark:border-[#3C4043] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#1A73E8] text-white flex items-center justify-center font-display font-medium text-sm">
              {NAVIGATION_CONFIG.brand.logoText}
            </div>
            <div>
              <h3 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED] leading-tight">
                Sila BOS
              </h3>
              <span className="text-[11px] text-[#5F6368] dark:text-[#9AA0A6]">
                {NAVIGATION_CONFIG.brand.hubCode} • {isUrdu ? "شاہ عالمی ہب" : "Shah Alami Hub"}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileDrawerOpen(false)}
            className="w-9 h-9 rounded-full text-[#5F6368] dark:text-[#BDC1C6] hover:bg-[#F1F3F4] dark:hover:bg-[#303134] flex items-center justify-center cursor-pointer"
            aria-label="Close navigation menu"
          >
            <NavIcon name="X" className="w-5 h-5" />
          </button>
        </div>

        {/* User Strip */}
        <div className="p-4 border-b border-[#E8EAED] dark:border-[#3C4043]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-[#1A73E8] text-white font-display font-medium text-sm flex items-center justify-center shrink-0">
                {user.avatarText}
              </div>
              <div className="min-w-0">
                <h4 className="font-display text-sm font-medium text-[#202124] dark:text-[#E8EAED] truncate">
                  {user.name}
                </h4>
                <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6] truncate">{user.email}</p>
              </div>
            </div>
            <span className={`g-chip ${ROLE_INFO[activeRole].badgeColor}`}>
              {isUrdu ? ROLE_INFO[activeRole].ur : ROLE_INFO[activeRole].en}
            </span>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-5">
          {/* Quick Actions */}
          <div>
            <div className="px-2 pb-2 text-[11px] font-display font-medium uppercase tracking-wider text-[#5F6368] dark:text-[#9AA0A6]">
              {isUrdu ? "فوری ایکشنز" : "Quick Actions"}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {NAVIGATION_CONFIG.quickCreateActions
                .filter((a) => a.permittedRoles.includes(activeRole))
                .slice(0, 4)
                .map((action) => (
                  <button
                    key={action.id}
                    type="button"
                    onClick={() => {
                      setIsMobileDrawerOpen(false);
                      setActiveQuickAction(action.actionKey);
                    }}
                    className="p-2.5 rounded-xl border border-[#DADCE0] dark:border-[#3C4043] bg-[#F8F9FA] dark:bg-[#292A2D] hover:bg-[#E8F0FE] dark:hover:bg-[#303134] flex items-center gap-2 text-start transition-colors cursor-pointer"
                  >
                    <NavIcon name={action.icon} className="w-4 h-4 text-[#1A73E8] dark:text-[#8AB4F8] shrink-0" />
                    <span className="text-xs font-display font-medium text-[#202124] dark:text-[#E8EAED] truncate">
                      {isUrdu ? action.label.ur : action.label.en}
                    </span>
                  </button>
                ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-0.5">
            <div className="px-2 pb-1.5 text-[11px] font-display font-medium uppercase tracking-wider text-[#5F6368] dark:text-[#9AA0A6]">
              {isUrdu ? "مین مینو" : "Navigation"}
            </div>
            {filteredNavItems.map((item) => {
              const active =
                pathname === `/${locale}${item.href}` ||
                pathname.startsWith(`/${locale}${item.href}/`);
              const hasSubItems = Boolean(item.subItems && item.subItems.length > 0);
              const isExpanded = expandedMenus[item.key];

              return (
                <div key={item.key}>
                  {hasSubItems ? (
                    <div>
                      <div
                        className={`flex items-center rounded-full ${
                          active
                            ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 text-[#1967D2] dark:text-[#8AB4F8]"
                            : "text-[#3C4043] dark:text-[#BDC1C6]"
                        }`}
                      >
                        <Link
                          href={`/${locale}${item.href}`}
                          onClick={() => setIsMobileDrawerOpen(false)}
                          className="flex-1 flex items-center gap-3 px-3.5 py-2.5 text-sm font-display"
                        >
                          <NavIcon name={item.icon} className="w-5 h-5" />
                          <span className={active ? "font-medium" : ""}>
                            {isUrdu ? item.label.ur : item.label.en}
                          </span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleSubmenu(item.key)}
                          className="p-2.5 mr-1 rounded-full hover:bg-black/5 cursor-pointer"
                          aria-expanded={isExpanded}
                        >
                          <NavIcon
                            name="ChevronDown"
                            className={`w-4 h-4 transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>

                      {isExpanded && (
                        <div className="ml-6 pl-3 mt-1 mb-1 border-l border-[#E8EAED] dark:border-[#3C4043] space-y-0.5">
                          {item.subItems?.map((sub) => {
                            const subActive = pathname === `/${locale}${sub.href}`;
                            return (
                              <Link
                                key={sub.key}
                                href={`/${locale}${sub.href}`}
                                onClick={() => setIsMobileDrawerOpen(false)}
                                className={`block px-3 py-2 rounded-full text-[13px] ${
                                  subActive
                                    ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 text-[#1967D2] dark:text-[#8AB4F8] font-medium"
                                    : "text-[#5F6368] dark:text-[#9AA0A6]"
                                }`}
                              >
                                {isUrdu ? sub.label.ur : sub.label.en}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={`/${locale}${item.href}`}
                      onClick={() => setIsMobileDrawerOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-full text-sm font-display ${
                        active
                          ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 text-[#1967D2] dark:text-[#8AB4F8] font-medium"
                          : "text-[#3C4043] dark:text-[#BDC1C6]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <NavIcon name={item.icon} className="w-5 h-5" />
                        <span>{isUrdu ? item.label.ur : item.label.en}</span>
                      </div>
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          {/* Role Switcher */}
          <div>
            <div className="px-2 pb-2 text-[11px] font-display font-medium uppercase tracking-wider text-[#5F6368] dark:text-[#9AA0A6]">
              {isUrdu ? "رول تبدیل کریں" : "Switch Role"}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {(["ADMIN", "WAREHOUSE_MANAGER", "SALES_REP", "SUDO"] as UserRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setActiveRole(r);
                    setIsMobileDrawerOpen(false);
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-display font-medium text-start border transition-colors cursor-pointer ${
                    activeRole === r
                      ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 border-[#1A73E8] text-[#1967D2] dark:text-[#8AB4F8]"
                      : "border-[#DADCE0] dark:border-[#3C4043] text-[#5F6368] dark:text-[#9AA0A6]"
                  }`}
                >
                  {isUrdu ? ROLE_INFO[r].ur : ROLE_INFO[r].en}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Controls */}
        <div className="p-4 border-t border-[#E8EAED] dark:border-[#3C4043] flex items-center justify-between gap-3">
          <div className="flex items-center p-0.5 rounded-full bg-[#F1F3F4] dark:bg-[#292A2D] border border-[#DADCE0] dark:border-[#3C4043]">
            <button
              type="button"
              onClick={() => setLocale("en-US")}
              className={`px-3 py-1 text-xs font-display font-medium rounded-full cursor-pointer ${
                !isUrdu
                  ? "bg-white dark:bg-[#3C4043] text-[#1A73E8] dark:text-[#8AB4F8] shadow-xs"
                  : "text-[#5F6368] dark:text-[#9AA0A6]"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLocale("ur-PK")}
              className={`px-3 py-1 text-xs font-display font-medium rounded-full cursor-pointer ${
                isUrdu
                  ? "bg-white dark:bg-[#3C4043] text-[#1A73E8] dark:text-[#8AB4F8] shadow-xs"
                  : "text-[#5F6368] dark:text-[#9AA0A6]"
              }`}
            >
              اردو
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full border border-[#DADCE0] dark:border-[#3C4043] text-[#5F6368] dark:text-[#E8EAED] flex items-center justify-center cursor-pointer"
            aria-label="Toggle theme"
          >
            <NavIcon name={theme === "dark" ? "Sun" : "Moon"} className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
