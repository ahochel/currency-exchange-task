import { useExchangeActor } from "@/hooks/useExchangeActor";

export default function TransactionSuccess() {
  const [, send] = useExchangeActor();

  return (
    <>
      <p>Zapłacono</p>
      <button type="button" onClick={() => send({ type: "CONFIRM_EXCHANGE" })}>
        Dalej
      </button>
    </>
  );
}
