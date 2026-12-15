"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { logoutAction } from "@/actions/auth";
import { NavIcon } from "./NavIcon";
import { useNavigation } from "./NavigationContext";

interface DashboardLogoutButtonProps {
  locale: string;
  isUrdu?: boolean;
  variant?: "header" | "compact" | "pill";
  className?: string;
}

export function DashboardLogoutButton({
  locale,
  isUrdu = false,
  variant = "header",
  className = "",
}: DashboardLogoutButtonProps) {
  const router = useRouter();
  const { showToast } = useNavigation();
  const [isPending, setIsPending] = useState(false);

  const handleLogout = async () => {
    try {
      setIsPending(true);
      showToast(isUrdu ? "لاگ آؤٹ ہو رہا ہے..." : "Signing out...");
      await logoutAction(locale);
    } catch (err) {
      if (
        err &&
        typeof err === "object" &&
        "digest" in err &&
        typeof (err as { digest?: unknown }).digest === "string" &&
        (err as { digest: string }).digest.includes("NEXT_REDIRECT")
      ) {
        return;
      }
      router.push(`/${locale}/login`);
    } finally {
      setIsPending(false);
    }
  };

  if (variant === "compact") {
    return (
      <button
        type="button"
        id="dashboard-logout-compact-btn"
        onClick={handleLogout}
        disabled={isPending}
        className={`w-9 h-9 rounded-full border border-[#DADCE0] dark:border-[#3C4043] bg-white dark:bg-[#202124] text-[#C5221F] hover:bg-[#FCE8E6] flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50 ${className}`}
        title={isUrdu ? "سسٹم سے لاگ آؤٹ کریں" : "Sign out"}
        aria-label="Sign out"
      >
        <NavIcon name="LogOut" className="w-4 h-4" />
      </button>
    );
  }

  return (
    <button
      type="button"
      id={variant === "pill" ? "dashboard-logout-pill-btn" : "dashboard-header-logout-btn"}
      onClick={handleLogout}
      disabled={isPending}
      className={`h-9 px-4 rounded-full border border-[#DADCE0] dark:border-[#3C4043] bg-white dark:bg-[#202124] text-[#C5221F] hover:bg-[#FCE8E6] text-xs font-display font-medium inline-flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-50 ${className}`}
    >
      <NavIcon name="LogOut" className="w-4 h-4" />
      <span className="whitespace-nowrap">{isUrdu ? "لاگ آؤٹ" : "Sign out"}</span>
    </button>
  );
}
