"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useNavigation } from "./NavigationContext";
import { NAVIGATION_CONFIG } from "@/lib/navigation-config";
import { NavIcon } from "./NavIcon";

export function MobileBottomTabBar() {
  const pathname = usePathname();
  const {
    activeRole,
    locale,
    isUrdu,
    toggleMobileDrawer,
    isMobileDrawerOpen,
    unreadNotificationCount,
  } = useNavigation();

  const isTabActive = (itemHref: string) => {
    if (itemHref === "#") return isMobileDrawerOpen;
    const localizedHref = `/${locale}${itemHref}`;
    if (itemHref === "/dashboard") {
      return (pathname === localizedHref || pathname === `/${locale}`) && !isMobileDrawerOpen;
    }
    return pathname.startsWith(localizedHref) && !isMobileDrawerOpen;
  };

  const tabs = NAVIGATION_CONFIG.bottomTabItems.filter((tab) =>
    tab.permittedRoles.includes(activeRole)
  );

  return (
    <nav
      id="mobile-bottom-tab-bar"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-[#202124] border-t border-[#DADCE0] dark:border-[#3C4043] px-2 pt-1.5 safe-area-pb"
      role="navigation"
      aria-label="Mobile Navigation Bar"
    >
      <div className="flex items-center justify-around gap-1">
        {tabs.map((tab) => {
          const active = isTabActive(tab.href);

          if (tab.isMenuTrigger) {
            return (
              <button
                key={tab.key}
                type="button"
                id="mobile-tab-menu-btn"
                onClick={toggleMobileDrawer}
                className="flex flex-col items-center justify-center py-1 min-w-[60px] cursor-pointer"
                aria-label="Toggle navigation drawer"
                aria-expanded={isMobileDrawerOpen}
              >
                <div
                  className={`relative w-14 h-7 rounded-full flex items-center justify-center transition-colors ${
                    active || isMobileDrawerOpen
                      ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/20 text-[#1967D2] dark:text-[#8AB4F8]"
                      : "text-[#5F6368] dark:text-[#9AA0A6]"
                  }`}
                >
                  <NavIcon name={isMobileDrawerOpen ? "X" : tab.icon} className="w-5 h-5" />
                  {unreadNotificationCount > 0 && !isMobileDrawerOpen && (
                    <span className="absolute top-1 right-3.5 w-2 h-2 rounded-full bg-[#D93025]" />
                  )}
                </div>
                <span
                  className={`text-[11px] mt-1 font-display ${
                    active || isMobileDrawerOpen
                      ? "text-[#1967D2] dark:text-[#8AB4F8] font-medium"
                      : "text-[#5F6368] dark:text-[#9AA0A6]"
                  }`}
                >
                  {isUrdu ? tab.label.ur : tab.label.en}
                </span>
              </button>
            );
          }

          return (
            <Link
              key={tab.key}
              href={`/${locale}${tab.href}`}
              id={`mobile-tab-${tab.key}`}
              className="flex flex-col items-center justify-center py-1 min-w-[60px]"
            >
              <div
                className={`w-14 h-7 rounded-full flex items-center justify-center transition-colors ${
                  active
                    ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/20 text-[#1967D2] dark:text-[#8AB4F8]"
                    : "text-[#5F6368] dark:text-[#9AA0A6]"
                }`}
              >
                <NavIcon name={tab.icon} className="w-5 h-5" />
              </div>
              <span
                className={`text-[11px] mt-1 font-display ${
                  active
                    ? "text-[#1967D2] dark:text-[#8AB4F8] font-medium"
                    : "text-[#5F6368] dark:text-[#9AA0A6]"
                }`}
              >
                {isUrdu ? tab.label.ur : tab.label.en}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
