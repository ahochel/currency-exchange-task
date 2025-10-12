import styled from "@emotion/styled";
import { Button, Card, CardContent, Typography } from "@mui/material";
import { useExchangeActor } from "@/hooks/useExchangeActor";

const Container = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: theme.spacing(4),
}));

export default function ExchangeSummaryPage() {
  const [state, send] = useExchangeActor();

  return (
    <Container>
      <Card elevation={3} sx={{ maxWidth: 400 }}>
        <CardContent>
          <Typography variant="h6">Potwierdzenie</Typography>
          <Typography>
            Waluta: {state.context.selectedPair?.code}/
            {state.context.selectedPair?.name}
          </Typography>
          <Typography>Kwota: {state.context.amount}</Typography>
          <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
            <Button onClick={() => {}} variant="outlined">
              Wstecz
            </Button>
            <Button
              onClick={() => send({ type: "CONFIRM_EXCHANGE" })}
              variant="contained"
            >
              Potwierdzam
            </Button>
          </div>
        </CardContent>
      </Card>
    </Container>
  );
}
