import { Button, Container, Typography } from "@mui/material";
import { useExchangeActor } from "@/hooks/useExchangeActor";

export default function TransactionFailure() {
  const [, send] = useExchangeActor();

  return (
    <Container>
      <Typography variant="h4" color="error.main">
        ❌ Odrzucono płatność
      </Typography>
      <Button onClick={() => {}} sx={{ mt: 2 }}>
        Spróbuj ponownie
      </Button>
    </Container>
  );
}
