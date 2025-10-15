import { useSelector } from "@xstate/react";
import { useContext } from "react";
import { ExchangeActorContext } from "@/context/ExchangeActorContext";
import type { ExchangeEvent, ExchangeState } from "@/machines/exchangeMachine";

export const useExchangeActor = (): [
  ExchangeState,
  (event: ExchangeEvent) => void,
] => {
  const actor = useContext(ExchangeActorContext);
  if (!actor)
    throw new Error("useExchange must be used within ExchangeProvider");

  const state = useSelector(actor, (snapshot) => snapshot);

  const send = actor.send.bind(actor);

  return [state, send];
};
