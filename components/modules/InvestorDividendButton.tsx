"use client";

import React, { useState } from "react";
import { NavIcon } from "@/components/navigation/NavIcon";
import { useNavigation } from "@/components/navigation/NavigationContext";

export function InvestorDividendButton({ isUrdu }: { isUrdu: boolean }) {
  const { showToast } = useNavigation();
  const [executed, setExecuted] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        setExecuted(true);
        showToast(
          isUrdu
            ? "منافع کی تقسیم کا رن کامیابی سے مکمل ہو گیا"
            : "Dividend distribution run calculated and queued for partner disbursement."
        );
      }}
      className={executed ? "g-btn-tonal w-full" : "g-btn-primary w-full"}
    >
      <NavIcon name={executed ? "CheckCircle2" : "TrendingUp"} className="w-4 h-4" />
      <span>
        {executed
          ? isUrdu
            ? "منافع تقسیم مکمل"
            : "Dividend Run Queued"
          : isUrdu
          ? "منافع تقسیم کریں"
          : "Execute Dividend Run"}
      </span>
    </button>
  );
}
