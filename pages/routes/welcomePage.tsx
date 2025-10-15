import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Typography,
} from "@mui/material";
import { useExchangeActor } from "@/hooks/useExchangeActor";
import { useTranslation } from "@/hooks/useTranslation";

export default function WelcomePage() {
  const [state, send] = useExchangeActor();
  const { t } = useTranslation("WELCOME_PAGE");

  return (
    <>
      <Typography variant="h2" gutterBottom>
        {t("HEADER")}
      </Typography>
      <Typography variant="h3" gutterBottom>
        {t("HEADER_2")}
      </Typography>
      <Typography variant="body2" component={"p"} sx={{ mt: 2 }}>
        {t("TOS")}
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
        sx={{ mt: 2 }}
        label={t("CHECKBOX")}
      />

      <Box display="flex" justifyContent="flex-end">
        <Button
          variant="contained"
          color="primary"
          onClick={() => send({ type: "NEXT" })}
          style={{ marginTop: 16, transition: "all 0.2s ease" }}
        >
          {t("NEXT")}
        </Button>
      </Box>
    </>
  );
}
