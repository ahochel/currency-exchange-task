import { useExchangeActor } from "@/hooks/useExchangeActor";

export default function CurrencyRatesPage() {
  const [, send] = useExchangeActor();

  return (
    <>
      <button
        type="button"
        onClick={() =>
          send({ type: "SELECT_PAIR", pair: { from: "PLN", to: "USD" } })
        }
      >
        Ustaw parę walutową
      </button>
      <button type="button" onClick={() => send({ type: "NEXT" })}>
        Dalej
      </button>
    </>
  );
}
