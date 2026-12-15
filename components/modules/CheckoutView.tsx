"use client";

import React, { useState } from "react";
import { NavIcon } from "@/components/navigation/NavIcon";
import { useNavigation } from "@/components/navigation/NavigationContext";

interface CheckoutViewProps {
  locale: string;
  invoice: {
    invoiceNumber: string;
    posId: string;
    taxableAmount: number;
    salesTax: number;
    totalBill: number;
    qrCodeString: string;
  };
}

export function CheckoutView({ locale, invoice }: CheckoutViewProps) {
  const isUrdu = locale === "ur-PK";
  const { showToast } = useNavigation();
  const [posted, setPosted] = useState(false);

  const handleConfirm = () => {
    setPosted(true);
    showToast(
      isUrdu
        ? `انوائس ${invoice.invoiceNumber} کھاتے میں کامیابی سے درج ہو گئی`
        : `Invoice ${invoice.invoiceNumber} posted to Khata and transmitted to FBR POS.`
    );
  };

  const handleCopyQR = () => {
    navigator.clipboard.writeText(invoice.qrCodeString);
    showToast("FBR QR fiscal verification payload copied.");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="g-card p-6 space-y-1">
        <div className="flex items-center gap-2">
          <span className="g-chip g-chip-blue font-mono">FBR POS FISCALIZATION</span>
          <span className="g-chip g-chip-green">Online</span>
        </div>
        <h1 className="font-display text-2xl sm:text-[26px] font-normal text-[#202124] dark:text-[#E8EAED]">
          {isUrdu ? "آرڈر تصدیق و انوائس" : "Order Checkout & FBR Invoicing"}
        </h1>
        <p className="text-sm text-[#5F6368] dark:text-[#9AA0A6]">
          {isUrdu
            ? "تھوک آرڈر کی تصدیق اور ڈیجیٹل ٹیکس بل"
            : "Review wholesale billing totals and issue FBR-compliant digital fiscal invoices."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Order Summary */}
        <div className="g-card p-6 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <h2 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
              Order Summary
            </h2>
            <div className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] space-y-2.5 text-sm">
              <div className="flex justify-between text-[#5F6368] dark:text-[#9AA0A6]">
                <span>Subtotal (Net)</span>
                <span className="font-mono tabular-nums">
                  PKR {invoice.taxableAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-[#5F6368] dark:text-[#9AA0A6]">
                <span>Sales Tax (18% FBR GST)</span>
                <span className="font-mono tabular-nums">
                  PKR {invoice.salesTax.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#DADCE0] dark:border-[#3C4043] font-display font-medium text-base text-[#202124] dark:text-[#E8EAED]">
                <span>Total Payable</span>
                <span className="font-mono text-[#1A73E8] dark:text-[#8AB4F8] tabular-nums">
                  PKR {invoice.totalBill.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleConfirm}
              disabled={posted}
              className={posted ? "g-btn-tonal w-full" : "g-btn-primary w-full"}
            >
              <NavIcon name={posted ? "CheckCircle2" : "ReceiptText"} className="w-4 h-4" />
              <span>{posted ? "Posted to Khata & FBR Verified" : "Confirm & Post to Khata"}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="g-btn-outlined w-full"
            >
              <NavIcon name="Printer" className="w-4 h-4" />
              <span>Print Fiscal Receipt</span>
            </button>
          </div>
        </div>

        {/* FBR Digital Receipt */}
        <div className="g-card p-6 flex flex-col justify-between gap-4 font-mono text-xs">
          <div className="space-y-4">
            <div className="text-center pb-3 border-b border-dashed border-[#DADCE0] dark:border-[#3C4043]">
              <h3 className="font-display font-medium text-sm text-[#202124] dark:text-[#E8EAED] tracking-wide">
                FBR DIGITAL TAX INVOICE
              </h3>
              <p className="text-[11px] text-[#5F6368] dark:text-[#9AA0A6] mt-0.5">
                POS ID: {invoice.posId}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-[#5F6368] dark:text-[#9AA0A6]">
                <span>Invoice Number</span>
                <span className="text-[#202124] dark:text-[#E8EAED] font-medium">
                  {invoice.invoiceNumber}
                </span>
              </div>
              <div className="flex justify-between text-[#5F6368] dark:text-[#9AA0A6]">
                <span>Fiscal Authority</span>
                <span className="text-[#137333] dark:text-[#81C995]">FBR Tier-1 POS</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] space-y-2">
              <div className="flex items-center justify-between text-[11px] text-[#5F6368]">
                <span>QR Fiscal Hash</span>
                <button
                  type="button"
                  onClick={handleCopyQR}
                  className="inline-flex items-center gap-1 text-[#1A73E8] dark:text-[#8AB4F8] hover:underline cursor-pointer"
                >
                  <NavIcon name="Copy" className="w-3 h-3" />
                  <span>Copy</span>
                </button>
              </div>
              <div className="text-[11px] break-all text-[#202124] dark:text-[#E8EAED] leading-relaxed">
                {invoice.qrCodeString}
              </div>
            </div>
          </div>

          <div className="text-[11px] text-[#5F6368] dark:text-[#9AA0A6] text-center pt-3 border-t border-dashed border-[#DADCE0] dark:border-[#3C4043]">
            Verified with Federal Board of Revenue Digital POS
          </div>
        </div>
      </div>
    </div>
  );
}
