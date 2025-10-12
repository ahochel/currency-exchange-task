import { useExchangeActor } from "@/hooks/useExchangeActor";

export default function CurrencyExchangePage() {
  const [, send] = useExchangeActor();

  return (
    <>
      <button
        type="button"
        onClick={() => send({ type: "SET_AMOUNT", amount: 4 })}
      >
        Ustaw kwotę
      </button>
      <button type="button" onClick={() => send({ type: "CONFIRM_AMOUNT" })}>
        Dalej
      </button>
    </>
  );
}
