import { Button, Checkbox, FormControlLabel, Typography } from "@mui/material";
import { useExchangeActor } from "@/hooks/useExchangeActor";

export default function WelcomePage() {
  const [state, send] = useExchangeActor();

  return (
    <>
      <Typography variant="h5" gutterBottom>
        Regulamin
      </Typography>
      <Typography variant="body2" paragraph>
        Lorem ipsum dolor sit amet, regulamin akceptujesz żeby iść dalej...
      </Typography>

      <FormControlLabel
        control={
          <Checkbox
            checked={state.context.acceptedTerms}
            onChange={(e) =>
              send({
                type: "SET_ACCEPTED_TERMS",
                value: e.target.checked,
              })
            }
          />
        }
        label="Akceptuję regulamin"
      />

      <Button
        variant="contained"
        color="primary"
        fullWidth
        onClick={() => send({ type: "NEXT" })}
        style={{ marginTop: 16, transition: "all 0.2s ease" }}
      >
        Next
      </Button>
    </>
  );
}
