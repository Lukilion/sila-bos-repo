import type { Metadata } from "next";
import {
  Google_Sans,
  Roboto,
  Roboto_Mono,
  Noto_Nastaliq_Urdu,
} from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { EnterpriseShell } from "@/components/navigation/EnterpriseShell";
import "../globals.css";

const googleSans = Google_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const roboto = Roboto({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const robotoMono = Roboto_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const notoNastaleeq = Noto_Nastaliq_Urdu({
  variable: "--font-nastaleeq",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sila BOS — Wholesale Business Operating System",
  description:
    "Enterprise B2B Wholesale Operations, Multi-Godown Inventory, Khata Ledger, and FBR Digital Invoicing Platform.",
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();
  const direction = locale === "ur-PK" ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={direction} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
      </head>
      <body
        suppressHydrationWarning
        className={`${googleSans.variable} ${roboto.variable} ${robotoMono.variable} ${notoNastaleeq.variable} bg-[#F8F9FA] dark:bg-[#1B1C1F] text-[#202124] dark:text-[#E8EAED] antialiased min-h-screen font-sans`}
      >
        <NextIntlClientProvider messages={messages}>
          <EnterpriseShell locale={locale}>{children}</EnterpriseShell>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
