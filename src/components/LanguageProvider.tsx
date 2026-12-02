"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";
import { AmbientBackground } from "@/components/AmbientBackground";
import { PageLoader } from "@/components/PageLoader";
import {
  TRANSLATIONS,
  type Language,
  type TranslationContent,
} from "@/lib/i18n/dictionary";

const STORAGE_KEY = "tourbazz-lang-v2";
const CHANGE_EVENT = "tourbazz-lang-change";

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(CHANGE_EVENT, handler);
  };
}

function getSnapshot(): Language {
  if (typeof window === "undefined") return "bn";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === "en" ? "en" : "bn";
}

function getServerSnapshot(): Language {
  return "bn";
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslationContent;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  function setLanguage(next: Language) {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, next);
      window.dispatchEvent(new Event(CHANGE_EVENT));
    }
  }

  function toggleLanguage() {
    setLanguage(language === "bn" ? "en" : "bn");
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: TRANSLATIONS[language],
      }}
    >
      <MotionConfig reducedMotion="user">
        <AmbientBackground />
        <PageLoader />
        {children}
      </MotionConfig>
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      language: "bn",
      setLanguage: () => {},
      toggleLanguage: () => {},
      t: TRANSLATIONS.bn,
    };
  }
  return ctx;
}
