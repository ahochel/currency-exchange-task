import { Button, Container, Typography } from "@mui/material";
import { useExchangeActor } from "@/hooks/useExchangeActor";

export default function TransactionSuccess() {
  const [, send] = useExchangeActor();

  return (
    <Container>
      <Typography variant="h4" color="success.main">
        ✅ Zapłacono pomyślnie!
      </Typography>
      <Button onClick={() => {}} sx={{ mt: 2 }}>
        Nowa transakcja
      </Button>
    </Container>
  );
}
