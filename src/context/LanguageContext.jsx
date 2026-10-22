"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  useCallback,
  useEffect,
} from "react";
import { translations } from "@/data/translations";

const LanguageContext = createContext(null);

let langListeners = [];
function notifyLang() {
  langListeners.forEach((l) => l());
}

function subscribeLang(callback) {
  langListeners.push(callback);
  window.addEventListener("storage", callback);
  return () => {
    langListeners = langListeners.filter((l) => l !== callback);
    window.removeEventListener("storage", callback);
  };
}

function getLangSnapshot() {
  if (typeof window === "undefined") return "en";
  try {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang");
    if (queryLang === "ar" || queryLang === "en") return queryLang;

    const saved = localStorage.getItem("lumi_lang");
    return saved === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}

function getLangServerSnapshot() {
  return "en";
}

export function LanguageProvider({ children }) {
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getLangServerSnapshot
  );

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang]);

  const changeLanguage = useCallback((newLang) => {
    if (newLang !== "en" && newLang !== "ar") return;
    try {
      localStorage.setItem("lumi_lang", newLang);
      document.cookie = `NEXT_LOCALE=${newLang}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // ignore
    }
    const dir = newLang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = newLang;
    document.documentElement.dir = dir;
    notifyLang();
  }, []);

  const toggleLanguage = useCallback(() => {
    changeLanguage(lang === "en" ? "ar" : "en");
  }, [lang, changeLanguage]);

  const t = translations[lang] || translations.en;
  const isRTL = lang === "ar";
  const dir = isRTL ? "rtl" : "ltr";

  return (
    <LanguageContext.Provider
      value={{
        lang,
        dir,
        isRTL,
        t,
        setLanguage: changeLanguage,
        toggleLanguage,
        mounted: true,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
