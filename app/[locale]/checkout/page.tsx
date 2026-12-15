import React from "react";
import { generateFBRInvoicePayload } from "@/lib/fbr";
import { CheckoutView } from "@/components/modules/CheckoutView";

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const invoice = generateFBRInvoicePayload({
    invoiceNumber: "INV-849201",
    posId: "SHAH-ALAMI-POS-01",
    totalBill: 12500,
  });

  return <CheckoutView locale={locale} invoice={invoice} />;
}
