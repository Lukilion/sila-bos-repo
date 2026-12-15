"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useNavigation, ROLE_INFO } from "./NavigationContext";
import { NAVIGATION_CONFIG, UserRole } from "@/lib/navigation-config";
import { NavIcon } from "./NavIcon";

export function TopGlobalHeader() {
  const {
    activeRole,
    setActiveRole,
    locale,
    setLocale,
    isUrdu,
    theme,
    toggleTheme,
    isSidebarCollapsed,
    toggleSidebar,
    toggleMobileDrawer,
    setIsSearchModalOpen,
    isQuickCreateOpen,
    setIsQuickCreateOpen,
    isNotificationsOpen,
    setIsNotificationsOpen,
    isProfileMenuOpen,
    setIsProfileMenuOpen,
    notifications,
    unreadNotificationCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    approvals,
    pendingApprovalCount,
    handleApprove,
    handleDismissApproval,
    user,
    closeAllDropdowns,
    setActiveQuickAction,
  } = useNavigation();

  const [activeNotifTab, setActiveNotifTab] = useState<"notifs" | "approvals">("notifs");

  const quickCreateRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (isQuickCreateOpen && quickCreateRef.current && !quickCreateRef.current.contains(target)) {
        setIsQuickCreateOpen(false);
      }
      if (isNotificationsOpen && notifRef.current && !notifRef.current.contains(target)) {
        setIsNotificationsOpen(false);
      }
      if (isProfileMenuOpen && profileRef.current && !profileRef.current.contains(target)) {
        setIsProfileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [
    isQuickCreateOpen,
    isNotificationsOpen,
    isProfileMenuOpen,
    setIsQuickCreateOpen,
    setIsNotificationsOpen,
    setIsProfileMenuOpen,
  ]);

  return (
    <header
      id="top-google-header"
      className="sticky top-0 z-30 h-16 w-full bg-white dark:bg-[#202124] border-b border-[#DADCE0] dark:border-[#3C4043] px-3 sm:px-5 flex items-center justify-between gap-3 sm:gap-5 transition-colors"
      role="banner"
    >
      {/* Left: Drawer Toggle + Google-style Product Lockup */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
        {/* Mobile & Tablet Hamburger */}
        <button
          type="button"
          id="mobile-drawer-toggle-btn"
          onClick={toggleMobileDrawer}
          className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#5F6368] dark:text-[#BDC1C6] hover:bg-[#F1F3F4] dark:hover:bg-[#303134] transition-colors cursor-pointer"
          aria-label="Open navigation menu"
        >
          <NavIcon name="Menu" className="w-5 h-5" />
        </button>

        {/* Desktop Sidebar Toggle */}
        <button
          type="button"
          id="header-sidebar-collapse-btn"
          onClick={toggleSidebar}
          className="hidden lg:flex w-10 h-10 rounded-full items-center justify-center text-[#5F6368] dark:text-[#BDC1C6] hover:bg-[#F1F3F4] dark:hover:bg-[#303134] transition-colors cursor-pointer"
          aria-label={isSidebarCollapsed ? "Expand navigation" : "Collapse navigation"}
          title={isSidebarCollapsed ? "Expand navigation" : "Collapse navigation"}
        >
          <NavIcon name="Menu" className="w-5 h-5" />
        </button>

        {/* Brand Lockup (Google Cloud / Workspace Aesthetic) */}
        <Link
          href={`/${locale}/dashboard`}
          id="header-brand-logo"
          className="flex items-center gap-2.5 group focus:outline-none rounded-lg py-1 pr-2"
        >
          <div className="w-8 h-8 rounded-lg bg-[#1A73E8] flex items-center justify-center shadow-xs relative overflow-hidden">
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" aria-hidden="true">
              <path d="M4 7.5L12 3L20 7.5V16.5L12 21L4 16.5V7.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <path d="M12 12L20 7.5M12 12V21M12 12L4 7.5" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="flex items-baseline gap-1.5 leading-none">
            <span className="font-display text-[20px] font-medium tracking-[-0.02em] text-[#202124] dark:text-[#E8EAED]">
              {NAVIGATION_CONFIG.brand.name}
            </span>
            <span className="font-display text-[18px] font-normal text-[#5F6368] dark:text-[#9AA0A6]">
              BOS
            </span>
          </div>
          <span className="hidden xl:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 text-[#1967D2] dark:text-[#8AB4F8] ml-1">
            LHR-SA-01
          </span>
        </Link>
      </div>

      {/* Center: Iconic Google Pill Search Bar */}
      <div className="flex-1 min-w-0 max-w-2xl hidden sm:block">
        <button
          type="button"
          id="global-search-trigger"
          onClick={() => setIsSearchModalOpen(true)}
          className="w-full h-11 flex items-center justify-between px-4 rounded-full bg-[#F1F3F4] dark:bg-[#292A2D] hover:bg-[#E8EAED] dark:hover:bg-[#303134] text-[#5F6368] dark:text-[#9AA0A6] transition-all cursor-pointer group border border-transparent focus:bg-white dark:focus:bg-[#292A2D] focus:border-[#DADCE0] focus:shadow-google-sm"
          aria-label="Search SKU, orders, customers, and godowns"
        >
          <div className="flex items-center gap-3 min-w-0">
            <NavIcon name="Search" className="w-[18px] h-[18px] text-[#5F6368] dark:text-[#9AA0A6] shrink-0" />
            <span className="text-[14px] text-[#5F6368] dark:text-[#9AA0A6] truncate">
              {isUrdu
                ? "تلاش کریں (SKU، آرڈر نمبر، گاہک کھاتہ)..."
                : "Search SKUs, orders, customers, or godowns"}
            </span>
          </div>
          <kbd className="hidden lg:inline-flex items-center gap-0.5 px-2 py-0.5 text-[11px] font-mono text-[#5F6368] dark:text-[#9AA0A6] bg-white dark:bg-[#202124] border border-[#DADCE0] dark:border-[#3C4043] rounded-md shrink-0">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right Utility Cluster */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Mobile Search Icon */}
        <button
          type="button"
          id="mobile-search-btn"
          onClick={() => setIsSearchModalOpen(true)}
          className="sm:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#5F6368] dark:text-[#BDC1C6] hover:bg-[#F1F3F4] dark:hover:bg-[#303134] transition-colors cursor-pointer"
          aria-label="Search"
        >
          <NavIcon name="Search" className="w-5 h-5" />
        </button>

        {/* Quick Create Action Menu */}
        <div className="relative" ref={quickCreateRef}>
          <button
            type="button"
            id="quick-create-dropdown-btn"
            onClick={() => {
              closeAllDropdowns();
              setIsQuickCreateOpen(!isQuickCreateOpen);
            }}
            className="g-btn-primary h-9 px-3.5 sm:px-4 text-[13px]"
            aria-expanded={isQuickCreateOpen}
            aria-haspopup="true"
            aria-label="Quick create new record"
          >
            <NavIcon name="Plus" className="w-4 h-4" />
            <span className="hidden sm:inline">{isUrdu ? "نیا اندراج" : "Create"}</span>
            <NavIcon
              name="ChevronDown"
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                isQuickCreateOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isQuickCreateOpen && (
            <div
              id="quick-create-menu"
              className={`g-popover absolute ${
                isUrdu ? "left-0" : "right-0"
              } mt-2 w-80 z-50 p-2`}
            >
              <div className="px-3 py-2 flex items-center justify-between border-b border-[#E8EAED] dark:border-[#3C4043]">
                <span className="font-display text-xs font-medium text-[#5F6368] dark:text-[#9AA0A6]">
                  {isUrdu ? "فوری ایکشنز" : "Quick create"}
                </span>
                <span className="text-[11px] font-mono text-[#5F6368] dark:text-[#9AA0A6]">
                  Shortcuts
                </span>
              </div>
              <div className="py-1 flex flex-col">
                {NAVIGATION_CONFIG.quickCreateActions
                  .filter((action) => action.permittedRoles.includes(activeRole))
                  .map((action) => (
                    <button
                      key={action.id}
                      type="button"
                      onClick={() => {
                        setIsQuickCreateOpen(false);
                        setActiveQuickAction(action.actionKey);
                      }}
                      className="w-full flex items-start gap-3 px-3 py-2.5 rounded-xl text-start hover:bg-[#F1F3F4] dark:hover:bg-[#303134] transition-colors cursor-pointer"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 text-[#1967D2] dark:text-[#8AB4F8] flex items-center justify-center shrink-0 mt-0.5">
                        <NavIcon name={action.icon} className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-[13px] font-medium text-[#202124] dark:text-[#E8EAED]">
                            {isUrdu ? action.label.ur : action.label.en}
                          </span>
                          <kbd className="text-[10px] font-mono text-[#5F6368] dark:text-[#9AA0A6] bg-[#F1F3F4] dark:bg-[#303134] px-1.5 py-0.5 rounded">
                            {action.shortcut}
                          </kbd>
                        </div>
                        <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6] truncate mt-0.5">
                          {isUrdu ? action.description.ur : action.description.en}
                        </p>
                      </div>
                    </button>
                  ))}
              </div>
            </div>
          )}
        </div>

        {/* Language Segmented Pill */}
        <div
          className="hidden sm:flex items-center p-0.5 rounded-full bg-[#F1F3F4] dark:bg-[#292A2D] border border-[#DADCE0] dark:border-[#3C4043]"
          role="group"
          aria-label="Language switcher"
        >
          <button
            type="button"
            id="lang-toggle-en"
            onClick={() => {
              if (isUrdu) setLocale("en-US");
            }}
            className={`px-2.5 py-1 text-xs font-display font-medium rounded-full transition-colors cursor-pointer ${
              !isUrdu
                ? "bg-white dark:bg-[#3C4043] text-[#1A73E8] dark:text-[#8AB4F8] shadow-xs"
                : "text-[#5F6368] dark:text-[#9AA0A6] hover:text-[#202124] dark:hover:text-[#E8EAED]"
            }`}
          >
            EN
          </button>
          <button
            type="button"
            id="lang-toggle-ur"
            onClick={() => {
              if (!isUrdu) setLocale("ur-PK");
            }}
            className={`px-2.5 py-1 text-xs font-display font-medium rounded-full transition-colors cursor-pointer ${
              isUrdu
                ? "bg-white dark:bg-[#3C4043] text-[#1A73E8] dark:text-[#8AB4F8] shadow-xs"
                : "text-[#5F6368] dark:text-[#9AA0A6] hover:text-[#202124] dark:hover:text-[#E8EAED]"
            }`}
          >
            اردو
          </button>
        </div>

        {/* Notifications Bell */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            id="notifications-btn"
            onClick={() => {
              closeAllDropdowns();
              setIsNotificationsOpen(!isNotificationsOpen);
            }}
            className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              isNotificationsOpen
                ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 text-[#1967D2] dark:text-[#8AB4F8]"
                : "text-[#5F6368] dark:text-[#BDC1C6] hover:bg-[#F1F3F4] dark:hover:bg-[#303134]"
            }`}
            aria-label="Notifications and approvals"
            aria-expanded={isNotificationsOpen}
          >
            <NavIcon name="Bell" className="w-5 h-5" />
            {(unreadNotificationCount > 0 || pendingApprovalCount > 0) && (
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#D93025] ring-2 ring-white dark:ring-[#202124]" />
            )}
          </button>

          {isNotificationsOpen && (
            <div
              id="notifications-menu"
              className={`g-popover absolute ${
                isUrdu ? "left-0" : "right-0"
              } mt-2 w-80 sm:w-96 z-50 overflow-hidden`}
            >
              {/* Google Material Tabs Header */}
              <div className="flex items-center justify-between px-4 pt-3 border-b border-[#E8EAED] dark:border-[#3C4043]">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveNotifTab("notifs")}
                    className={`pb-2.5 text-[13px] font-display font-medium border-b-2 transition-colors cursor-pointer ${
                      activeNotifTab === "notifs"
                        ? "border-[#1A73E8] text-[#1A73E8] dark:border-[#8AB4F8] dark:text-[#8AB4F8]"
                        : "border-transparent text-[#5F6368] dark:text-[#9AA0A6] hover:text-[#202124]"
                    }`}
                  >
                    {isUrdu ? "اطلاعات" : "Alerts"} ({notifications.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveNotifTab("approvals")}
                    className={`pb-2.5 text-[13px] font-display font-medium border-b-2 transition-colors cursor-pointer ${
                      activeNotifTab === "approvals"
                        ? "border-[#1A73E8] text-[#1A73E8] dark:border-[#8AB4F8] dark:text-[#8AB4F8]"
                        : "border-transparent text-[#5F6368] dark:text-[#9AA0A6] hover:text-[#202124]"
                    }`}
                  >
                    {isUrdu ? "منظوریاں" : "Approvals"} ({approvals.length})
                  </button>
                </div>

                {activeNotifTab === "notifs" && unreadNotificationCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllNotificationsAsRead}
                    className="pb-2 text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8] hover:underline cursor-pointer"
                  >
                    {isUrdu ? "سب پڑھ لیں" : "Mark all read"}
                  </button>
                )}
              </div>

              {activeNotifTab === "notifs" ? (
                <div className="max-h-80 overflow-y-auto divide-y divide-[#E8EAED] dark:divide-[#3C4043]">
                  {notifications.length === 0 ? (
                    <div className="py-10 text-center text-sm text-[#5F6368] dark:text-[#9AA0A6]">
                      {isUrdu ? "کوئی نئی اطلاع نہیں" : "You're all caught up"}
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => markNotificationAsRead(notif.id)}
                        className={`px-4 py-3 cursor-pointer hover:bg-[#F8F9FA] dark:hover:bg-[#303134] transition-colors ${
                          !notif.read ? "bg-[#E8F0FE]/35 dark:bg-[#8AB4F8]/5" : ""
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            {!notif.read && (
                              <span className="w-2 h-2 rounded-full bg-[#1A73E8] shrink-0" />
                            )}
                            <span className="font-display text-[13px] font-medium text-[#202124] dark:text-[#E8EAED] truncate">
                              {isUrdu ? notif.title.ur : notif.title.en}
                            </span>
                          </div>
                          <span className="text-[11px] text-[#5F6368] dark:text-[#9AA0A6] shrink-0">
                            {notif.time}
                          </span>
                        </div>
                        <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6] mt-1 leading-relaxed">
                          {isUrdu ? notif.message.ur : notif.message.en}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              ) : (
                <div className="max-h-80 overflow-y-auto p-3 space-y-2.5">
                  {approvals.length === 0 ? (
                    <div className="py-8 text-center text-sm text-[#5F6368] dark:text-[#9AA0A6]">
                      {isUrdu ? "کوئی زیر التوا منظوری نہیں" : "No pending approvals"}
                    </div>
                  ) : (
                    approvals.map((appr) => (
                      <div
                        key={appr.id}
                        className="p-3 rounded-xl border border-[#DADCE0] dark:border-[#3C4043] bg-[#F8F9FA] dark:bg-[#292A2D] space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-display text-[13px] font-medium text-[#202124] dark:text-[#E8EAED]">
                              {isUrdu ? appr.title.ur : appr.title.en}
                            </h4>
                            <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6] mt-0.5">
                              {isUrdu ? appr.detail.ur : appr.detail.en}
                            </p>
                          </div>
                          {appr.amount && (
                            <span className="g-chip g-chip-blue font-mono shrink-0">
                              {appr.amount}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleDismissApproval(appr.id)}
                            className="px-3 py-1 rounded-full text-xs font-medium text-[#5F6368] dark:text-[#9AA0A6] hover:bg-[#E8EAED] dark:hover:bg-[#3C4043] transition-colors cursor-pointer"
                          >
                            {isUrdu ? "مسترد" : "Dismiss"}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleApprove(appr.id)}
                            className="px-3.5 py-1 rounded-full text-xs font-medium text-white bg-[#1A73E8] hover:bg-[#1765CC] transition-colors cursor-pointer"
                          >
                            {isUrdu ? "منظور کریں" : "Approve"}
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Theme Switcher */}
        <button
          type="button"
          id="theme-toggle-btn"
          onClick={toggleTheme}
          className="w-10 h-10 rounded-full flex items-center justify-center text-[#5F6368] dark:text-[#BDC1C6] hover:bg-[#F1F3F4] dark:hover:bg-[#303134] transition-colors cursor-pointer"
          aria-label="Toggle color theme"
          title={theme === "dark" ? "Switch to Light mode" : "Switch to Dark mode"}
        >
          <NavIcon name={theme === "dark" ? "Sun" : "Moon"} className="w-5 h-5" />
        </button>

        {/* Google Account Avatar & Switcher */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            id="user-profile-menu-btn"
            onClick={() => {
              closeAllDropdowns();
              setIsProfileMenuOpen(!isProfileMenuOpen);
            }}
            className="flex items-center gap-2 p-1 rounded-full hover:bg-[#F1F3F4] dark:hover:bg-[#303134] transition-colors cursor-pointer"
            aria-label="Account and workspace role menu"
            aria-expanded={isProfileMenuOpen}
          >
            <div className="w-8 h-8 rounded-full bg-[#1A73E8] text-white font-display font-medium text-xs flex items-center justify-center ring-2 ring-[#E8F0FE] dark:ring-[#3C4043]">
              {user.avatarText}
            </div>
          </button>

          {isProfileMenuOpen && (
            <div
              id="user-profile-menu"
              className={`absolute ${
                isUrdu ? "left-0" : "right-0"
              } mt-2 w-80 rounded-3xl bg-[#E9EEF6] dark:bg-[#28292C] border border-[#DADCE0] dark:border-[#3C4043] shadow-google-lg z-50 p-3 space-y-2.5`}
            >
              {/* Google Account Card */}
              <div className="bg-white dark:bg-[#202124] rounded-2xl p-4 flex flex-col items-center text-center gap-2">
                <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">{user.email}</p>
                <div className="w-14 h-14 rounded-full bg-[#1A73E8] text-white font-display text-lg font-medium flex items-center justify-center">
                  {user.avatarText}
                </div>
                <div>
                  <p className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
                    {user.name}
                  </p>
                  <span className={`g-chip mt-1 ${ROLE_INFO[activeRole].badgeColor}`}>
                    {isUrdu ? ROLE_INFO[activeRole].ur : ROLE_INFO[activeRole].en}
                  </span>
                </div>
                <Link
                  href={`/${locale}/settings`}
                  onClick={() => setIsProfileMenuOpen(false)}
                  className="mt-1 g-btn-outlined h-9 px-4 text-xs"
                >
                  {isUrdu ? "اکاؤنٹ اور سیٹنگز" : "Manage Sila BOS Settings"}
                </Link>
              </div>

              {/* Workspace Role Switcher */}
              <div className="bg-white dark:bg-[#202124] rounded-2xl p-2 space-y-0.5">
                <div className="px-3 py-1.5 text-[11px] font-display font-medium text-[#5F6368] dark:text-[#9AA0A6]">
                  {isUrdu ? "رول تبدیل کریں" : "Switch workspace role"}
                </div>
                {(["ADMIN", "WAREHOUSE_MANAGER", "SALES_REP", "SUDO"] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setActiveRole(r)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] transition-colors cursor-pointer ${
                      activeRole === r
                        ? "bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 text-[#1967D2] dark:text-[#8AB4F8] font-medium"
                        : "text-[#3C4043] dark:text-[#E8EAED] hover:bg-[#F1F3F4] dark:hover:bg-[#303134]"
                    }`}
                  >
                    <span>{isUrdu ? ROLE_INFO[r].ur : ROLE_INFO[r].en}</span>
                    {activeRole === r && <NavIcon name="Check" className="w-4 h-4" />}
                  </button>
                ))}
              </div>

              {/* Footer Actions */}
              <div className="flex items-center justify-between px-2 pt-0.5 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                <Link
                  href={`/${locale}/login`}
                  onClick={() => setIsProfileMenuOpen(false)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-white/70 dark:hover:bg-[#303134] transition-colors"
                >
                  <NavIcon name="LogIn" className="w-3.5 h-3.5" />
                  <span>{isUrdu ? "سائن ان پورٹل" : "Sign-in portal"}</span>
                </Link>
                <span className="font-mono text-[11px]">v2.4 M3</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
