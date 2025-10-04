"use client";

import { ReactNode, useState, useEffect } from "react";
import { I18nProviderClient } from "@/i18n/client";

export function I18nWrapper({ children }: { children: ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [locale, setLocale] = useState<"en" | "ar">("en");

  useEffect(() => {
    const savedLocale = localStorage.getItem("locale") as "en" | "ar" | null;
    if (savedLocale) {
      setLocale(savedLocale);
    }
    setIsReady(true);
  }, []);

  if (!isReady) {
    return <div>Loading translations...</div>;
  }

  return (
    <I18nProviderClient locale={locale}>
      {children}
    </I18nProviderClient>
  );
}