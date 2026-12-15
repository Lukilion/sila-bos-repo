"use client";

import React from "react";
import { useNavigation } from "./NavigationContext";
import { NavIcon } from "./NavIcon";

export function NavigationToast() {
  const { toastMessage, isUrdu } = useNavigation();

  if (!toastMessage) return null;

  return (
    <div
      id="navigation-toast"
      className={`fixed bottom-20 md:bottom-6 ${
        isUrdu ? "left-4 sm:left-6" : "right-4 sm:right-6"
      } z-50 flex items-center gap-3 px-4 py-3 bg-[#303134] dark:bg-[#E8EAED] text-[#F8F9FA] dark:text-[#202124] rounded-lg shadow-google-md max-w-md`}
      role="status"
      aria-live="polite"
    >
      <NavIcon
        name="CheckCircle2"
        className="w-4 h-4 text-[#81C995] dark:text-[#137333] shrink-0"
      />
      <span className="text-[13px] font-sans font-normal leading-snug">{toastMessage}</span>
    </div>
  );
}
