import { Button, ButtonGroup } from "@mui/material";
import { styled } from "@mui/material/styles";
import type React from "react";
import { useTranslation } from "@/hooks/useTranslation";

const Wrapper = styled("div")(({ theme }) => ({
  position: "fixed",
  top: theme.spacing(2),
  right: theme.spacing(2),
  zIndex: 10,
  display: "flex",
  justifyContent: "flex-end",
  alignItems: "center",
}));

const LangButton = styled(Button)(({ theme }) => ({
  textTransform: "uppercase",
  fontWeight: 500,
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  transition: "all 0.2s ease",
  "&:hover": {
    backgroundColor: theme.palette.action.hover,
    transform: "scale(1.05)",
  },
  "&.Mui-disabled": {
    opacity: 0.7,
    transform: "none",
  },
}));

const Flag = styled("span")({
  fontSize: "1.2rem",
  lineHeight: 1,
});

export const LanguageSwitcher: React.FC = () => {
  const { lang, setLang } = useTranslation();

  return (
    <Wrapper>
      <ButtonGroup variant="outlined" size="small">
        <LangButton
          onClick={() => setLang("pl")}
          disabled={lang === "pl"}
          color={lang === "pl" ? "primary" : "inherit"}
        >
          <Flag>🇵🇱</Flag> PL
        </LangButton>
        <LangButton
          onClick={() => setLang("en")}
          disabled={lang === "en"}
          color={lang === "en" ? "primary" : "inherit"}
        >
          <Flag>🇬🇧</Flag> EN
        </LangButton>
      </ButtonGroup>
    </Wrapper>
  );
};
