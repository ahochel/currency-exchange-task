import { useCallback, useContext } from "react";
import {
  LanguageContext,
  type LanguageContextValue,
  type Page,
  type PageKey,
} from "@/context/LanguageContext";

export function useTranslation(): LanguageContextValue;
export function useTranslation<P extends Page>(
  page: P,
): {
  t: (key: PageKey<P>) => string;
  lang: LanguageContextValue["lang"];
  setLang: LanguageContextValue["setLang"];
};
export function useTranslation<P extends Page>(page?: P) {
  const ctx = useContext(LanguageContext);
  if (!ctx)
    throw new Error("useTranslation must be used inside <LanguageProvider>");

  const t = useCallback(
    (key: PageKey<P>) => (page ? ctx.translate(page, key) : ctx.translate),
    [ctx.translate, page],
  );

  if (page) {
    return {
      t,
      lang: ctx.lang,
      setLang: ctx.setLang,
    };
  }

  return ctx;
}
