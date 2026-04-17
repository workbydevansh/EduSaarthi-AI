"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { LanguageMode } from "@/types/language";
import { env } from "@/utils/env";

type LanguageContextValue = {
  languageMode: LanguageMode;
  setLanguageMode: (languageMode: LanguageMode) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const languageStorageKey = "edusaarthi-language-mode";

function sanitizeLanguageMode(value: string | null | undefined): LanguageMode {
  return value === "english" ? "english" : "hinglish";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [languageMode, setLanguageModeState] = useState<LanguageMode>(
    sanitizeLanguageMode(env.defaultLanguage),
  );

  useEffect(() => {
    const storedLanguageMode = window.localStorage.getItem(languageStorageKey);

    if (storedLanguageMode) {
      setLanguageModeState(sanitizeLanguageMode(storedLanguageMode));
    }
  }, []);

  function setLanguageMode(language: LanguageMode) {
    setLanguageModeState(language);
    window.localStorage.setItem(languageStorageKey, language);
  }

  const value = useMemo(
    () => ({
      languageMode,
      setLanguageMode,
    }),
    [languageMode],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguageMode() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguageMode must be used within LanguageProvider");
  }

  return context;
}

