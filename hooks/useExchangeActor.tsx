import { useActorRef, useSelector } from "@xstate/react";
import { createContext, useContext } from "react";
import type { ActorRef } from "xstate";
import {
  type ExchangeEvent,
  type ExchangeState,
  exchangeMachine,
} from "@/machines/exchangeMachine";

const ExchangeActorContext = createContext<ActorRef<
  ExchangeState,
  ExchangeEvent
> | null>(null);

export const ExchangeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const actor = useActorRef(exchangeMachine);

  return (
    <ExchangeActorContext.Provider value={actor}>
      {children}
    </ExchangeActorContext.Provider>
  );
};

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
