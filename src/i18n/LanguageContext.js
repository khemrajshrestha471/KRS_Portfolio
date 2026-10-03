import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { ui } from "./ui";

export const LANGS = ["en", "de"];
const STORAGE_KEY = "krs-lang";

const LanguageContext = createContext(null);

/* ?lang=de  >  saved choice  >  browser language  >  English */
function initialLang() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (LANGS.includes(fromUrl)) return fromUrl;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch (e) {
    // storage unavailable — fall through
  }
  return (navigator.language || "en").toLowerCase().startsWith("de") ? "de" : "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // ignore
    }
  }, [lang]);

  // Switch with a soft page-wide crossfade where the View Transitions API exists.
  const setLang = useCallback(
    (next) => {
      if (next === lang || !LANGS.includes(next)) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!document.startViewTransition || reduce) {
        setLangState(next);
        return;
      }
      const root = document.documentElement;
      root.classList.add("lang-switching");
      const vt = document.startViewTransition(() => flushSync(() => setLangState(next)));
      vt.finished.finally(() => root.classList.remove("lang-switching"));
    },
    [lang]
  );

  const value = useMemo(() => {
    /* UI string by key, with {placeholder} interpolation; falls back to English. */
    const t = (key, vars) => {
      let s = ui[lang]?.[key] ?? ui.en[key] ?? key;
      if (vars) Object.entries(vars).forEach(([k, v]) => (s = s.replaceAll(`{${k}}`, v)));
      return s;
    };
    /* Resolve a bilingual content value { en, de }; plain values pass through. */
    const L = (v) => (v && typeof v === "object" && !Array.isArray(v) && "en" in v ? v[lang] ?? v.en : v);
    const locale = lang === "de" ? "de-DE" : "en-US";
    return { lang, setLang, t, L, locale };
  }, [lang, setLang]);

  return createElement(LanguageContext.Provider, { value }, children);
}

export const useLang = () => useContext(LanguageContext);
