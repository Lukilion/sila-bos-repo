"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { NavigationProvider, useNavigation } from "./NavigationContext";
import { TopGlobalHeader } from "./TopGlobalHeader";
import { DesktopSidebar } from "./DesktopSidebar";
import { MobileBottomTabBar } from "./MobileBottomTabBar";
import { MobileDrawer } from "./MobileDrawer";
import { GlobalSearchModal } from "./GlobalSearchModal";
import { QuickCreateModal } from "./QuickCreateModal";
import { NavigationToast } from "./NavigationToast";

function ShellInner({ children }: { children: React.ReactNode }) {
  const { isUrdu } = useNavigation();
  const pathname = usePathname();

  const isAuthPage =
    pathname?.includes("/login") || pathname?.includes("/signup");

  if (isAuthPage) {
    return (
      <div
        id="enterprise-bos-auth-shell"
        className={`min-h-screen bg-[#F0F4F9] dark:bg-[#1B1C1F] text-[#202124] dark:text-[#E8EAED] ${
          isUrdu ? "font-nastaleeq" : "font-sans"
        }`}
      >
        {children}
        <NavigationToast />
      </div>
    );
  }

  return (
    <div
      id="enterprise-bos-shell"
      className={`min-h-screen flex flex-col bg-[#F8F9FA] dark:bg-[#1B1C1F] text-[#202124] dark:text-[#E8EAED] antialiased ${
        isUrdu ? "font-nastaleeq" : "font-sans"
      }`}
    >
      {/* Google Workspace Standard Top App Bar */}
      <TopGlobalHeader />

      {/* Main Layout: Navigation Drawer + Clean Centered Container */}
      <div className="flex-1 flex w-full relative min-h-[calc(100vh-64px)]">
        <DesktopSidebar />

        <main
          id="main-workspace-content"
          className="flex-1 min-w-0 overflow-y-auto pb-24 lg:pb-10 px-4 sm:px-6 lg:px-8 py-6 bg-[#F8F9FA] dark:bg-[#1B1C1F]"
        >
          <div className="max-w-[1280px] mx-auto w-full">{children}</div>
        </main>
      </div>

      {/* Mobile Navigation Bar & Slide-over Drawer */}
      <MobileBottomTabBar />
      <MobileDrawer />

      {/* Global Overlays */}
      <GlobalSearchModal />
      <QuickCreateModal />
      <NavigationToast />
    </div>
  );
}

export function EnterpriseShell({
  children,
  locale = "en-US",
}: {
  children: React.ReactNode;
  locale?: string;
}) {
  return (
    <NavigationProvider initialLocale={locale}>
      <ShellInner>{children}</ShellInner>
    </NavigationProvider>
  );
}
