import styled from "@emotion/styled";
import { Card, CardContent, Typography } from "@mui/material";
import { useExchangeActor } from "@/hooks/useExchangeActor";
import { useTranslation } from "@/hooks/useTranslation";

const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: theme.shape.borderRadius * 2,
  cursor: "pointer",
  transition: "transform 0.2s ease, box-shadow 0.2s ease",
  "&:hover": {
    transform: "scale(1.02)",
    boxShadow: theme.shadows[6],
  },
}));

export default function CurrencyRatesPage() {
  const [state, send] = useExchangeActor();
  const { t } = useTranslation("CURRENCY_RATES_PAGE");

  return (
    <>
      <Typography variant="h6">{t("HEADER2")}</Typography>

      {state.context.currencies.map((currency, index) => (
        <StyledCard
          onClick={() => send({ type: "SELECT_PAIR", pair: currency })}
          elevation={3}
          // TODO: Add proper key
          // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
          key={index}
        >
          <CardContent>
            <Typography variant="h6">{currency.currency}</Typography>
            <Typography variant="body2">Kupno: {currency.buy}</Typography>
            <Typography variant="body2">Sprzedaż: {currency.sell}</Typography>
          </CardContent>
        </StyledCard>
      ))}

      <button
        type="button"
        onClick={() => send({ type: "SET_AMOUNT", amount: 4 })}
      >
        Ustaw kwotę
      </button>
      <button type="button" onClick={() => send({ type: "NEXT" })}>
        Dalej
      </button>
    </>
  );
}
