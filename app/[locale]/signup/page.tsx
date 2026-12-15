"use client";

import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { RefreshCw } from "lucide-react";

export default function SignUpRedirectPage() {
  const router = useRouter();
  const params = useParams();
  const locale = (params?.locale as string) || "en-US";

  useEffect(() => {
    router.replace(`/${locale}/login?mode=signup`);
  }, [locale, router]);

  return (
    <div className="bg-[#F0F4F9] dark:bg-[#1B1C1F] min-h-screen flex items-center justify-center py-8 px-4 font-sans text-[#202124] dark:text-[#E8EAED]">
      <div className="w-full max-w-md p-8 rounded-3xl g-card flex flex-col items-center justify-center gap-3 shadow-google-sm">
        <RefreshCw className="w-6 h-6 animate-spin text-[#1A73E8]" />
        <span className="font-display text-sm font-medium text-[#5F6368] dark:text-[#9AA0A6]">
          Redirecting to Workspace Registration...
        </span>
      </div>
    </div>
  );
}
