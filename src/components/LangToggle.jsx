import React from "react";
import { motion } from "framer-motion";
import { LANGS, useLang } from "../i18n/LanguageContext";

/* EN | DE segmented switch with a sliding indicator. */
export default function LangToggle() {
  const { lang, setLang, t } = useLang();

  return (
    <div className="lang-toggle" role="group" aria-label={t("lang.label")}>
      {LANGS.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            className={`lang-toggle__btn ${active ? "is-active" : ""}`}
            onClick={() => setLang(code)}
            aria-pressed={active}
            lang={code}
            title={t("lang.switchTo", { name: t(`lang.${code}`) })}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                className="lang-toggle__pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            <span className="lang-toggle__label">{code.toUpperCase()}</span>
          </button>
        );
      })}
    </div>
  );
}
