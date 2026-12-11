import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  SUPPORTED_LOCALES,
  type LocaleCode,
  type RegionCode,
} from "../../../shared/types";
import {
  getSampleOverride,
  LOCALIZED_REGION_PROFILES,
  translateTerm,
  type LocalizedRegionProfile,
  type LocalizedSampleFields,
} from "./sampleContent";
import { UI_STRINGS, type UiDictionary } from "./uiStrings";

const STORAGE_KEY = "corphub_locale";

interface LocaleContextValue {
  locale: LocaleCode;
  setLocale: (next: LocaleCode) => void;
  t: UiDictionary;
  term: (value: string) => string;
  sampleOverride: (
    sampleKey?: string | null,
    customized?: boolean
  ) => LocalizedSampleFields | null;
  regionProfile: (region: RegionCode) => LocalizedRegionProfile;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readInitialLocale(): LocaleCode {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as LocaleCode | null;
    if (saved && SUPPORTED_LOCALES.some((l) => l.code === saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return "en";
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>(readInitialLocale);

  const setLocale = (next: LocaleCode) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    const meta = SUPPORTED_LOCALES.find((l) => l.code === locale);
    if (meta && typeof document !== "undefined") {
      document.documentElement.lang = meta.htmlLang;
    }
  }, [locale]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: UI_STRINGS[locale] ?? UI_STRINGS.en,
      term: (v: string) => translateTerm(locale, v),
      sampleOverride: (sampleKey, customized) =>
        getSampleOverride(locale, sampleKey, customized),
      regionProfile: (region) =>
        LOCALIZED_REGION_PROFILES[locale]?.[region] ??
        LOCALIZED_REGION_PROFILES.en[region],
    }),
    [locale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used inside LocaleProvider");
  }
  return ctx;
}
