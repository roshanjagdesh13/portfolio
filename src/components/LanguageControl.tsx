import { useEffect, useState, type ReactNode } from "react";
import {
  currentLanguage,
  getLocale,
  LocaleContext,
  useLocale,
} from "../locales";
import {
  languages,
  pageDescriptions,
  rtl,
  type Language,
} from "../data/languages";
export function LocaleProvider({ children }: { children: ReactNode }) {
  const [language] = useState(currentLanguage);
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = rtl(language) ? "rtl" : "ltr";
    if (
      !document.documentElement.dataset.project &&
      !location.pathname.includes("project")
    ) {
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute("content", pageDescriptions[language]);
    }
  }, [language]);
  return (
    <LocaleContext.Provider value={getLocale(language)}>
      {children}
    </LocaleContext.Provider>
  );
}
export function LanguageControl() {
  const { language, t } = useLocale();
  return (
    <select
      value={language}
      aria-label={t("language")}
      className="language"
      onChange={(event) => {
        const next = event.target.value as Language;
        try {
          localStorage.setItem("portfolio-language", next);
        } catch {
          /* Private storage may be unavailable. */
        }
        const url = new URL(location.href);
        if (import.meta.env.PROD && !url.pathname.includes("project")) {
          url.pathname = url.pathname.replace(
            /(?:index|lang-[a-z]+)\.html$/,
            "",
          );
          if (next !== "en") url.pathname += "lang-" + next + ".html";
        }
        url.searchParams.set("lang", next);
        location.assign(url);
      }}
    >
      {Object.entries(languages).map(([code, name]) => (
        <option key={code} value={code} lang={code}>
          {name}
        </option>
      ))}
    </select>
  );
}
