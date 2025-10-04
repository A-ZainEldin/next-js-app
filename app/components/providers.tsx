"use client";

import { SessionProvider } from "next-auth/react";
import { I18nWrapper } from "./i18n-wrapper";
import { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <I18nWrapper>
        {children}
      </I18nWrapper>
    </SessionProvider>
  );
}