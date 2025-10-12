import { Button, styled, TextField, Typography } from "@mui/material";
import { useExchangeActor } from "@/hooks/useExchangeActor";

const Container = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: theme.spacing(4),
}));

export default function CurrencyExchangePage() {
  const [state, send] = useExchangeActor();

  return (
    <Container>
      <Typography variant="h5" gutterBottom>
        Podaj kwotę
      </Typography>
      <TextField
        label="Kwota"
        type="number"
        value={state.context.amount}
        onChange={(e) => send({ type: "SET_AMOUNT", amount: +e.target.value })}
        // error={!!error}
        // helperText={error}
        fullWidth
      />
      <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
        <Button variant="outlined">Wstecz</Button>
        <Button
          onClick={() => send({ type: "CONFIRM_AMOUNT" })}
          variant="contained"
        >
          Dalej
        </Button>
      </div>
    </Container>
  );
}
