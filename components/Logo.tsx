import Image from "next/image";
import { useMemo } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import Logo_EN from "../public/logo_en.svg";
import Logo_PL from "../public/logo_pl.svg";

export default function Logo() {
  const { lang, t } = useTranslation("GENERAL");

  const logo = useMemo(() => (lang === "pl" ? Logo_PL : Logo_EN), [lang]);

  return <Image src={logo} height={50} alt={t("TITLE")} />;
}
