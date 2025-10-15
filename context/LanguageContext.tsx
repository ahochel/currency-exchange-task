import type React from "react";
import {
  createContext,
  type Dispatch,
  type SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import en from "../locales/en.json";
import pl from "../locales/pl.json";

const translations = { pl, en } as const;
export type Lang = keyof typeof translations; // "pl" | "en"

type TranslationType = typeof en;
export type Page = keyof TranslationType; // eg. "WELCOME_PAGE"
export type PageKey<P extends Page> = keyof TranslationType[P];

export interface LanguageContextValue {
  lang: Lang;
  setLang: Dispatch<SetStateAction<Lang>>;
  translate: <P extends Page>(page: P, key: PageKey<P>) => string;
}

export const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLang] = useState<Lang>("pl");

  // Detect browser language
  // TODO: Save user choice on change in local storage
  useEffect(() => {
    const browserLang = navigator.language?.slice(0, 2).toLowerCase();
    if (browserLang === "en" || browserLang === "pl") {
      setLang(browserLang as Lang);
    }
  }, []);

  const translate: LanguageContextValue["translate"] = useCallback(
    (page, key) => (translations[lang][page][key] as string) ?? key,
    [lang],
  );

  const value = useMemo(
    () => ({ lang, setLang, translate }),
    [lang, translate],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
