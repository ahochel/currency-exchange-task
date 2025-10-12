import { useExchangeActor } from "@/hooks/useExchangeActor";

export default function ExchangeSummaryPage() {
  const [state, send] = useExchangeActor();

  return (
    <>
      <p>
        Para walutowa: {state.context.selectedPair?.from} /{" "}
        {state.context.selectedPair?.to}
      </p>
      <p>Wartość: {state.context.amount}</p>
      <button type="button" onClick={() => send({ type: "CONFIRM_EXCHANGE" })}>
        Dalej
      </button>
    </>
  );
}
