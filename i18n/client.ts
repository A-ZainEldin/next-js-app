"use client";

import { createI18nClient } from "next-international/client";

// Create and export all hooks with proper typing
export const { 
  useI18n,
  I18nProviderClient,
  useChangeLocale,                   
  useCurrentLocale                   
} = createI18nClient({
    en: () => import('./messages/en.json'),
    ar: () => import('./messages/ar.json')
  });