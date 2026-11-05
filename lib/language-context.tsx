"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore, ReactNode } from "react";
import { Language, t as translate } from "./translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = "language";
const DEFAULT_LANGUAGE: Language = "vi";
const SUPPORTED: Language[] = ["vi", "en", "ja"];

// Store nhỏ đồng bộ ngôn ngữ với localStorage (dùng cho useSyncExternalStore)
const listeners = new Set<() => void>();
// Dự phòng khi localStorage bị chặn (private mode, cookie bị tắt...)
let memoryLanguage: Language = DEFAULT_LANGUAGE;

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Đồng bộ khi đổi ngôn ngữ ở tab khác
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
    return saved && SUPPORTED.includes(saved) ? saved : memoryLanguage;
  } catch {
    return memoryLanguage;
  }
}

// Server và lần hydrate đầu luôn dùng ngôn ngữ mặc định để tránh hydration mismatch
function getServerSnapshot(): Language {
  return DEFAULT_LANGUAGE;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLanguage = useCallback((lang: Language) => {
    memoryLanguage = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // localStorage bị chặn: chỉ giữ ngôn ngữ trong bộ nhớ của tab hiện tại
    }
    listeners.forEach((listener) => listener());
  }, []);

  const t = useCallback((key: string) => translate(key, language), [language]);

  // Giữ thuộc tính lang của <html> khớp với ngôn ngữ đang chọn (SEO, trình đọc màn hình)
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
