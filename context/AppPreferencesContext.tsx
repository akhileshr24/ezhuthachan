"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Theme = "light" | "dark";
export type Language = "en" | "ml";

interface AppPreferencesContextValue {
  theme: Theme;
  lang: Language;
  toggleTheme: () => void;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const AppPreferencesContext = createContext<AppPreferencesContextValue | null>(
  null
);

export function AppPreferencesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<Theme>("light");
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("ezhuthachan-theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
        document.documentElement.classList.toggle("dark", savedTheme === "dark");
      }
      const savedLang = localStorage.getItem("ezhuthachan-lang");
      if (savedLang === "en" || savedLang === "ml") {
        setLangState(savedLang);
        document.documentElement.lang = savedLang;
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === "light" ? "dark" : "light";
      document.documentElement.classList.toggle("dark", next === "dark");
      try {
        localStorage.setItem("ezhuthachan-theme", next);
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const setLang = (next: Language) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("ezhuthachan-lang", next);
    } catch {
      // Ignore
    }
  };

  const toggleLang = () => {
    setLang(lang === "en" ? "ml" : "en");
  };

  return (
    <AppPreferencesContext.Provider
      value={{ theme, lang, toggleTheme, setLang, toggleLang }}
    >
      {children}
    </AppPreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(AppPreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used within AppPreferencesProvider");
  }
  return ctx;
}
