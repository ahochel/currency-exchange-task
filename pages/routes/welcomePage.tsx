import { useExchangeActor } from "@/hooks/useExchangeActor";

export default function WelcomePage() {
  const [, send] = useExchangeActor();

  return (
    <>
      <button
        type="button"
        onClick={() => send({ type: "SET_ACCEPTED_TERMS", value: true })}
      >
        Zaakceptuj regulamin
      </button>
      <button type="button" onClick={() => send({ type: "NEXT" })}>
        Dalej
      </button>
    </>
  );
}
