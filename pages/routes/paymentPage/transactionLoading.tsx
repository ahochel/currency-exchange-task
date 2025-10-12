import { CircularProgress, Container, Typography } from "@mui/material";

export default function TransactionLoading() {
  return (
    <Container>
      <Typography variant="h5" gutterBottom>
        Płatność
      </Typography>
      <CircularProgress />
    </Container>
  );
}
