"use client";

import React, { useState } from "react";
import { useNavigation } from "./NavigationContext";
import { NavIcon } from "./NavIcon";

export function QuickCreateModal() {
  const { activeQuickAction, setActiveQuickAction, isUrdu, showToast } = useNavigation();

  const [customerName, setCustomerName] = useState("Haji Rafiq & Sons");
  const [skuName, setSkuName] = useState("65W GaN Fast Charger");
  const [quantity, setQuantity] = useState("50");
  const [paymentAmount, setPaymentAmount] = useState("25000");
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [sourceGodown, setSourceGodown] = useState("Central Receiving Godown A");
  const [destGodown, setDestGodown] = useState("Bansanwala Godown B");

  if (!activeQuickAction) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveQuickAction(null);
    if (activeQuickAction === "sales_order") {
      showToast(
        isUrdu
          ? `نیا آرڈر (${quantity}x ${skuName}) کامیابی سے بن گیا`
          : `Sales order created: ${quantity}x ${skuName} for ${customerName}`
      );
    } else if (activeQuickAction === "purchase_order") {
      showToast(
        isUrdu
          ? `نئی خریداری لاٹ (${quantity} یونٹس) درج کر لی گئی`
          : `Purchase order logged: ${quantity}x ${skuName} inward to ${sourceGodown}`
      );
    } else if (activeQuickAction === "khata_entry") {
      showToast(
        isUrdu
          ? `کھاتہ وصولی PKR ${Number(paymentAmount).toLocaleString()} درج ہو گئی`
          : `Khata receipt of PKR ${Number(paymentAmount).toLocaleString()} (${paymentMethod}) posted`
      );
    } else if (activeQuickAction === "stock_transfer") {
      showToast(
        isUrdu
          ? `${quantity} یونٹس ${sourceGodown} سے ${destGodown} منتقل ہو گئے`
          : `Transferred ${quantity} units from ${sourceGodown} to ${destGodown}`
      );
    } else if (activeQuickAction === "export_bill") {
      showToast(
        isUrdu ? "ایف بی آر CSV بل رپورٹ ڈاؤنلوڈ تیار ہے" : "FBR CSV tax journal exported successfully"
      );
    }
  };

  const getTitle = () => {
    switch (activeQuickAction) {
      case "sales_order":
        return { en: "Create Bulk Sales Order", ur: "نیا ہول سیل سیلز آرڈر بنائیں" };
      case "purchase_order":
        return { en: "New Purchase Order (Inward Lot)", ur: "نیا پرچیز آرڈر و لاٹ اندراج" };
      case "khata_entry":
        return { en: "Record Payment / Khata Entry", ur: "کھاتہ ادائیگی و وصولی اندراج" };
      case "stock_transfer":
        return { en: "Multi-Godown Stock Transfer", ur: "گودام در گودام مال کی منتقلی" };
      case "export_bill":
        return { en: "Export FBR CSV Tax Journal", ur: "ایف بی آر ٹیکس بل اور ڈیٹا ڈاؤنلوڈ" };
      default:
        return { en: "Quick Action", ur: "فوری ایکشن" };
    }
  };

  const title = getTitle();

  return (
    <div
      id="quick-action-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-[2px]"
      onClick={() => setActiveQuickAction(null)}
      role="dialog"
      aria-modal="true"
    >
      <div
        id="quick-action-modal-dialog"
        className="w-full max-w-lg bg-white dark:bg-[#202124] rounded-3xl border border-[#DADCE0] dark:border-[#3C4043] shadow-google-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E8EAED] dark:border-[#3C4043] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#E8F0FE] dark:bg-[#8AB4F8]/15 text-[#1967D2] dark:text-[#8AB4F8] flex items-center justify-center">
              <NavIcon name="FilePlus" className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-medium text-[#202124] dark:text-[#E8EAED]">
                {isUrdu ? title.ur : title.en}
              </h3>
              <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                Shah Alami Wholesale Hub (LHR-SA-01)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveQuickAction(null)}
            className="w-9 h-9 rounded-full text-[#5F6368] hover:bg-[#F1F3F4] dark:hover:bg-[#303134] flex items-center justify-center cursor-pointer"
            aria-label="Close modal"
          >
            <NavIcon name="X" className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {(activeQuickAction === "sales_order" || activeQuickAction === "purchase_order") && (
            <>
              <div>
                <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                  {activeQuickAction === "sales_order"
                    ? isUrdu
                      ? "گاہک کا نام / کھاتہ"
                      : "Customer / B2B Account"
                    : isUrdu
                    ? "سپلائر / وینڈر"
                    : "Vendor / Mill Supplier"}
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="g-input"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                    {isUrdu ? "پراڈکٹ / ایس کے یو" : "SKU Item"}
                  </label>
                  <input
                    type="text"
                    value={skuName}
                    onChange={(e) => setSkuName(e.target.value)}
                    className="g-input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                    {isUrdu ? "تعداد" : "Quantity (Units)"}
                  </label>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="g-input font-mono"
                    required
                  />
                </div>
              </div>
            </>
          )}

          {activeQuickAction === "khata_entry" && (
            <>
              <div>
                <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                  {isUrdu ? "گاہک کا کھاتہ" : "Customer Khata Ledger"}
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="g-input"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                    {isUrdu ? "رقم (روپے)" : "Amount (PKR)"}
                  </label>
                  <input
                    type="number"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    className="g-input font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                    {isUrdu ? "طریقہ کار" : "Payment Method"}
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="g-input cursor-pointer"
                  >
                    <option value="Cash">Cash (روکڑ)</option>
                    <option value="Bank Transfer">Bank Transfer (بینک)</option>
                    <option value="Cheque">Cross Cheque (چیک)</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {activeQuickAction === "stock_transfer" && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                    {isUrdu ? "منجانب گودام" : "From Warehouse"}
                  </label>
                  <input
                    type="text"
                    value={sourceGodown}
                    onChange={(e) => setSourceGodown(e.target.value)}
                    className="g-input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                    {isUrdu ? "بنام گودام" : "To Warehouse"}
                  </label>
                  <input
                    type="text"
                    value={destGodown}
                    onChange={(e) => setDestGodown(e.target.value)}
                    className="g-input"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-display font-medium text-[#3C4043] dark:text-[#BDC1C6] mb-1.5">
                  {isUrdu ? "تعداد یونٹس" : "Transfer Quantity"}
                </label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="g-input font-mono"
                  required
                />
              </div>
            </>
          )}

          {activeQuickAction === "export_bill" && (
            <div className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#292A2D] border border-[#E8EAED] dark:border-[#3C4043] text-sm text-[#5F6368] dark:text-[#9AA0A6] space-y-1">
              <p className="font-display font-medium text-[#202124] dark:text-[#E8EAED]">
                FBR Digital POS Journal Ready
              </p>
              <p className="text-xs">
                Includes 18 reconciled invoices, 18% GST breakdown, and NTN verification metadata in CSV format.
              </p>
            </div>
          )}

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setActiveQuickAction(null)}
              className="g-btn-neutral h-9 px-4 text-xs"
            >
              {isUrdu ? "منسوخ" : "Cancel"}
            </button>
            <button type="submit" className="g-btn-primary h-9 px-5 text-xs">
              {activeQuickAction === "export_bill"
                ? isUrdu
                  ? "ڈاؤنلوڈ کریں"
                  : "Export CSV"
                : isUrdu
                ? "محفوظ کریں"
                : "Save Record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
