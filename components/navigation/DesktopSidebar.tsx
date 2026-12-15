"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useNavigation, ROLE_INFO } from "./NavigationContext";
import { NAVIGATION_CONFIG, NavItem, filterNavItemsByRole } from "@/lib/navigation-config";
import { NavIcon } from "./NavIcon";

export function DesktopSidebar() {
  const pathname = usePathname();
  const {
    activeRole,
    locale,
    isUrdu,
    isSidebarCollapsed,
    pendingApprovalCount,
  } = useNavigation();

  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    inventory: true,
    orders: true,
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

  const sections = [
    {
      id: "core",
      title: { en: "Workspace", ur: "مرکزی ماڈیولز" },
      items: filteredNavItems.filter((i) => i.section === "core"),
    },
    {
      id: "operations",
      title: { en: "Operations", ur: "گودام و آپریشنز" },
      items: filteredNavItems.filter((i) => i.section === "operations"),
    },
    {
      id: "commercial",
      title: { en: "Sales & Khata", ur: "سیلز اور کھاتہ" },
      items: filteredNavItems.filter((i) => i.section === "commercial"),
    },
    {
      id: "financial",
      title: { en: "Finance", ur: "مالیات و کیش فلو" },
      items: filteredNavItems.filter((i) => i.section === "financial"),
    },
    {
      id: "system",
      title: { en: "Administration", ur: "سسٹم کنٹرول" },
      items: filteredNavItems.filter((i) => i.section === "system"),
    },
  ].filter((sec) => sec.items.length > 0);

  const isRouteActive = (itemHref: string) => {
    const localizedHref = `/${locale}${itemHref}`;
    if (itemHref === "/dashboard") {
      return pathname === localizedHref || pathname === `/${locale}` || pathname === `/${locale}/`;
    }
    return pathname === localizedHref || pathname.startsWith(`${localizedHref}/`);
  };

  const badgeClass = (variant: NonNullable<NavItem["badge"]>["variant"]) => {
    switch (variant) {
      case "warning":
        return "bg-[#FEF7E0] text-[#B06000] dark:bg-[#FDD663]/15 dark:text-[#FDD663]";
      case "danger":
        return "bg-[#FCE8E6] text-[#C5221F] dark:bg-[#F28B82]/15 dark:text-[#F28B82]";
      case "success":
        return "bg-[#E6F4EA] text-[#137333] dark:bg-[#81C995]/15 dark:text-[#81C995]";
      case "accent":
        return "bg-[#E8F0FE] text-[#1967D2] dark:bg-[#8AB4F8]/15 dark:text-[#8AB4F8]";
      default:
        return "bg-[#F1F3F4] text-[#5F6368] dark:bg-[#303134] dark:text-[#9AA0A6]";
    }
  };

  return (
    <aside
      id="desktop-google-sidebar"
      className={`hidden md:flex flex-col shrink-0 bg-white dark:bg-[#202124] border-e border-[#E8EAED] dark:border-[#3C4043] transition-[width] duration-200 ease-out relative z-20 ${
        isSidebarCollapsed ? "w-[72px]" : "w-[260px]"
      }`}
      aria-label="Primary navigation"
    >
      {/* Google Drive / Gmail Style Primary Floating Pill CTA */}
      <div className={`pt-4 pb-2 ${isSidebarCollapsed ? "px-2 flex justify-center" : "px-3"}`}>
        <Link
          href={`/${locale}/new-order`}
          id="sidebar-compose-order-btn"
          className={`inline-flex items-center justify-center gap-2.5 bg-white dark:bg-[#292A2D] hover:bg-[#F8FAFD] dark:hover:bg-[#303134] text-[#202124] dark:text-[#E8EAED] border border-[#DADCE0] dark:border-[#3C4043] shadow-google-sm hover:shadow-google-md font-display font-medium text-sm transition-all ${
            isSidebarCollapsed ? "w-12 h-12 rounded-2xl" : "h-12 px-5 rounded-2xl w-full justify-start"
          }`}
          title={isUrdu ? "نیا آرڈر بنائیں" : "New Order"}
        >
          <span className="w-6 h-6 rounded-full bg-[#E8F0FE] dark:bg-[#8AB4F8]/20 text-[#1A73E8] dark:text-[#8AB4F8] flex items-center justify-center shrink-0">
            <NavIcon name="Plus" className="w-4 h-4" />
          </span>
          {!isSidebarCollapsed && (
            <span className="truncate">{isUrdu ? "نیا ہول سیل آرڈر" : "New Order"}</span>
          )}
        </Link>
      </div>

      {/* Navigation Sections */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-2 space-y-4">
        {sections.map((section) => (
          <div key={section.id} className="space-y-0.5">
            {!isSidebarCollapsed ? (
              <div className="px-3.5 pb-1 text-[11px] font-display font-medium uppercase tracking-wider text-[#5F6368] dark:text-[#9AA0A6]">
                {isUrdu ? section.title.ur : section.title.en}
              </div>
            ) : (
              <div className="h-px w-8 mx-auto bg-[#E8EAED] dark:bg-[#3C4043] my-2" />
            )}

            <div className="space-y-0.5">
              {section.items.map((item: NavItem) => {
                const active = isRouteActive(item.href);
                const hasSubItems = Boolean(item.subItems && item.subItems.length > 0);
                const isExpanded = expandedMenus[item.key];

                return (
                  <div key={item.key} className="relative group">
                    {hasSubItems && !isSidebarCollapsed ? (
                      <div>
                        <div
                          className={`flex items-center rounded-full transition-colors ${
                            active
                              ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 text-[#1967D2] dark:text-[#8AB4F8]"
                              : "text-[#3C4043] dark:text-[#BDC1C6] hover:bg-[#F1F3F4] dark:hover:bg-[#303134]"
                          }`}
                        >
                          <Link
                            href={`/${locale}${item.href}`}
                            id={`sidebar-nav-${item.key}`}
                            className="flex-1 flex items-center gap-3 pl-3.5 pr-1 py-2 text-[13.5px] font-display min-w-0"
                          >
                            <NavIcon
                              name={item.icon}
                              className={`w-[18px] h-[18px] shrink-0 ${
                                active
                                  ? "text-[#1967D2] dark:text-[#8AB4F8]"
                                  : "text-[#5F6368] dark:text-[#9AA0A6]"
                              }`}
                            />
                            <span className={`truncate ${active ? "font-medium" : "font-normal"}`}>
                              {isUrdu ? item.label.ur : item.label.en}
                            </span>
                          </Link>

                          {item.badge && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-medium font-mono shrink-0 ${badgeClass(
                                item.badge.variant
                              )}`}
                            >
                              {item.badge.text}
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => toggleSubmenu(item.key)}
                            className="p-2 mr-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                            aria-expanded={isExpanded}
                            aria-label={`Toggle ${item.label.en} submenu`}
                          >
                            <NavIcon
                              name="ChevronDown"
                              className={`w-4 h-4 transition-transform duration-150 ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        </div>

                        {isExpanded && (
                          <div
                            className={`mt-0.5 mb-1 space-y-0.5 ${
                              isUrdu ? "mr-5 border-r pr-2.5" : "ml-5 border-l pl-2.5"
                            } border-[#E8EAED] dark:border-[#3C4043]`}
                          >
                            {item.subItems?.map((sub) => {
                              const subActive = pathname === `/${locale}${sub.href}`;
                              return (
                                <Link
                                  key={sub.key}
                                  id={`sidebar-sub-${sub.key}`}
                                  href={`/${locale}${sub.href}`}
                                  className={`block px-3 py-1.5 rounded-full text-[13px] transition-colors ${
                                    subActive
                                      ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 text-[#1967D2] dark:text-[#8AB4F8] font-medium"
                                      : "text-[#5F6368] dark:text-[#9AA0A6] hover:bg-[#F1F3F4] dark:hover:bg-[#303134] hover:text-[#202124] dark:hover:text-[#E8EAED]"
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
                        id={`sidebar-nav-${item.key}`}
                        className={`flex items-center ${
                          isSidebarCollapsed
                            ? "justify-center w-11 h-11 mx-auto"
                            : "justify-between px-3.5 py-2"
                        } rounded-full text-[13.5px] font-display transition-colors ${
                          active
                            ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 text-[#1967D2] dark:text-[#8AB4F8] font-medium"
                            : "text-[#3C4043] dark:text-[#BDC1C6] hover:bg-[#F1F3F4] dark:hover:bg-[#303134] font-normal"
                        }`}
                        title={
                          isSidebarCollapsed
                            ? isUrdu
                              ? item.label.ur
                              : item.label.en
                            : undefined
                        }
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <NavIcon
                            name={item.icon}
                            className={`w-[18px] h-[18px] shrink-0 ${
                              active
                                ? "text-[#1967D2] dark:text-[#8AB4F8]"
                                : "text-[#5F6368] dark:text-[#9AA0A6]"
                            }`}
                          />
                          {!isSidebarCollapsed && (
                            <span className="truncate">
                              {isUrdu ? item.label.ur : item.label.en}
                            </span>
                          )}
                        </div>

                        {!isSidebarCollapsed && item.badge && (
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-medium font-mono shrink-0 ${badgeClass(
                              item.badge.variant
                            )}`}
                          >
                            {item.badge.text}
                          </span>
                        )}
                      </Link>
                    )}

                    {/* Collapsed Tooltip */}
                    {isSidebarCollapsed && (
                      <div
                        className={`pointer-events-none hidden group-hover:flex items-center gap-2 absolute top-1/2 -translate-y-1/2 ${
                          isUrdu ? "right-full mr-2" : "left-full ml-2"
                        } bg-[#303134] text-[#F8F9FA] text-xs font-display font-medium px-3 py-1.5 rounded-lg whitespace-nowrap shadow-google-md z-50`}
                      >
                        <span>{isUrdu ? item.label.ur : item.label.en}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Clean Hub Status Footer */}
      <div className="p-3 border-t border-[#E8EAED] dark:border-[#3C4043]">
        {!isSidebarCollapsed ? (
          <div className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full bg-[#1E8E3E] shrink-0" />
                <span className="font-display text-xs font-medium text-[#202124] dark:text-[#E8EAED] truncate">
                  {isUrdu ? "شاہ عالمی ہب #01" : "Shah Alami Hub #01"}
                </span>
              </div>
              <Link
                href={`/${locale}/settings`}
                id="sidebar-settings-link"
                className="p-1.5 rounded-full text-[#5F6368] dark:text-[#9AA0A6] hover:bg-[#E8EAED] dark:hover:bg-[#3C4043] transition-colors"
                title="Settings"
              >
                <NavIcon name="Settings" className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#5F6368] dark:text-[#9AA0A6]">
                {isUrdu ? "فعال رول" : "Active role"}
              </span>
              <span className="font-medium text-[#1967D2] dark:text-[#8AB4F8]">
                {isUrdu ? ROLE_INFO[activeRole].ur : ROLE_INFO[activeRole].en}
              </span>
            </div>
            {pendingApprovalCount > 0 && (
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#FEF7E0] dark:bg-[#FDD663]/15 text-[#B06000] dark:text-[#FDD663] text-[11px] font-medium">
                <NavIcon name="AlertTriangle" className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">
                  {isUrdu
                    ? `${pendingApprovalCount} زیر التوا منظوری`
                    : `${pendingApprovalCount} approvals pending`}
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="flex justify-center">
            <Link
              href={`/${locale}/settings`}
              id="sidebar-settings-link-collapsed"
              className="w-10 h-10 rounded-full text-[#5F6368] dark:text-[#9AA0A6] hover:bg-[#F1F3F4] dark:hover:bg-[#303134] flex items-center justify-center transition-colors"
              title="Settings"
            >
              <NavIcon name="Settings" className="w-5 h-5" />
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
}
