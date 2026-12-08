import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { en, type Dict } from "./en";
import { ru } from "./ru";
import { uz } from "./uz";

export type Locale = "en" | "ru" | "uz";

export const LOCALES: Locale[] = ["en", "ru", "uz"];

const DICTS: Record<Locale, Dict> = { en, ru, uz };
const STORAGE_KEY = "skillway.locale";

type Ctx = { locale: Locale; setLocale: (l: Locale) => void; t: Dict };

const I18nContext = createContext<Ctx>({ locale: "en", setLocale: () => {}, t: en });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (stored && LOCALES.includes(stored)) {
      setLocaleState(stored);
      return;
    }
    const nav = window.navigator.language.slice(0, 2).toLowerCase();
    if (nav === "ru" || nav === "uz") setLocaleState(nav);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  }, []);

  const value = useMemo<Ctx>(() => ({ locale, setLocale, t: DICTS[locale] }), [locale, setLocale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}

export function useT() {
  return useContext(I18nContext).t;
}

export { DICTS };
export type { Dict };
